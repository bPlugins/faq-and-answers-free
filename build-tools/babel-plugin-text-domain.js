/**
 * Babel plugin: every translation call in this plugin's bundles uses one text
 * domain.
 *
 * The bundles also contain the shared bpl-tools components, which are used by
 * several bPlugins plugins. Many of their __() calls give no text domain, or a
 * domain of another plugin. WordPress.org requires the plugin's own slug, so
 * this plugin sets it at build time instead of changing the shared library.
 *
 * Handled: __, _x, _n and _nx imported from @wordpress/i18n, taken from
 * wp.i18n, or called as wp.i18n.__(). A missing domain is added; a different
 * one is replaced. Functions that only happen to be named __ are left alone.
 */

// Function name => position of the text domain argument.
const DOMAIN_INDEX = { __: 1, _x: 2, _n: 3, _nx: 4 };

module.exports = function textDomainPlugin({ types: t }, options = {}) {
	const domain = options.domain;

	if (!domain) {
		throw new Error('babel-plugin-text-domain: the "domain" option is required.');
	}

	const isWpI18n = (node) =>
		t.isMemberExpression(node) &&
		t.isIdentifier(node.object, { name: 'wp' }) &&
		t.isIdentifier(node.property, { name: 'i18n' });

	// Is this identifier one of the @wordpress/i18n functions?
	const isI18nBinding = (path, name) => {
		const binding = path.scope.getBinding(name);

		if (!binding) {
			return false;
		}

		const bp = binding.path;

		// import { __ } from '@wordpress/i18n'
		if (bp.isImportSpecifier()) {
			return bp.parent.source.value === '@wordpress/i18n';
		}

		// const { __ } = wp.i18n;
		if (bp.isVariableDeclarator() && t.isObjectPattern(bp.node.id)) {
			return isWpI18n(bp.node.init);
		}

		return false;
	};

	// Is this object the i18n namespace (import * as i18n / wp.i18n)?
	const isI18nNamespace = (path, node) => {
		if (isWpI18n(node)) {
			return true;
		}

		if (!t.isIdentifier(node)) {
			return false;
		}

		const binding = path.scope.getBinding(node.name);

		return Boolean(
			binding &&
				binding.path.isImportNamespaceSpecifier() &&
				binding.path.parent.source.value === '@wordpress/i18n'
		);
	};

	return {
		name: 'text-domain',
		visitor: {
			CallExpression(path) {
				const { callee } = path.node;
				let name = null;

				if (t.isIdentifier(callee) && DOMAIN_INDEX[callee.name] !== undefined) {
					if (isI18nBinding(path, callee.name)) {
						name = callee.name;
					}
				} else if (
					t.isMemberExpression(callee) &&
					!callee.computed &&
					t.isIdentifier(callee.property) &&
					DOMAIN_INDEX[callee.property.name] !== undefined &&
					isI18nNamespace(path, callee.object)
				) {
					name = callee.property.name;
				}

				if (!name) {
					return;
				}

				const index = DOMAIN_INDEX[name];
				const args = path.node.arguments;

				// Not enough arguments for a domain to belong anywhere: leave it.
				if (args.length < index) {
					return;
				}

				if (args.length === index) {
					args.push(t.stringLiteral(domain));
					return;
				}

				const current = args[index];

				if (!t.isStringLiteral(current) || current.value !== domain) {
					args[index] = t.stringLiteral(domain);
				}
			},
		},
	};
};
