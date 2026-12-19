/**
 * Gives the shared bpl-tools @keyframes this plugin ships their own names.
 *
 * @keyframes names are global: when two stylesheets on a page define the same
 * name, the one that loads last wins for both. Two bpl-tools stylesheets that
 * this plugin loads in every block editor use plain names:
 *
 *   build/icon-library.css      @keyframes open     (icon picker modal)
 *   build/template-library.css  @keyframes slideUp  (Template Library modal)
 *
 * A theme or another plugin with its own "open" or "slideUp" animation could
 * take these over, or be taken over by them. bpl-tools is shared with other
 * plugins and is not edited from here, so this build renames them in the
 * emitted CSS instead, the same way scope-editor-css-plugin.js rewrites
 * selectors.
 *
 * A name is renamed only in a stylesheet that defines it, and there both the
 * @keyframes rule and every animation / animation-name that uses it change
 * together, so each modal animates exactly as before. A stylesheet that only
 * uses a name it does not define is left alone.
 */
const postcss = require('postcss');

const RENAME = {
	open: 'afaqIconLibraryOpen',
	slideUp: 'afaqTemplatesSlideUp',
};

const isKeyframes = (atRule) => /^(-[a-z]+-)?keyframes$/i.test(atRule.name);
const isAnimation = (decl) => /^(-[a-z]+-)?animation(-name)?$/i.test(decl.prop);

// Replaces whole names only: "open" in "open 0.3s ease-in", not in "opened".
const renameIn = (value, from, to) => value
	.split(',')
	.map((part) => part.replace(new RegExp(`(^|\\s)${from}(?=\\s|$)`, 'g'), `$1${to}`))
	.join(',');

const prefixKeyframes = (css) => {
	if (!Object.keys(RENAME).some((name) => new RegExp(`keyframes\\s+${name}\\b`).test(css))) {
		return { css, changed: 0 };
	}

	const root = postcss.parse(css);
	const defined = new Set();

	root.walkAtRules((atRule) => {
		if (isKeyframes(atRule) && RENAME[atRule.params.trim()]) {
			defined.add(atRule.params.trim());
		}
	});

	let changed = 0;

	root.walkAtRules((atRule) => {
		if (isKeyframes(atRule) && defined.has(atRule.params.trim())) {
			atRule.params = RENAME[atRule.params.trim()];
			changed++;
		}
	});

	root.walkDecls((decl) => {
		if (!isAnimation(decl)) {
			return;
		}

		let value = decl.value;

		for (const name of defined) {
			value = renameIn(value, name, RENAME[name]);
		}

		if (value !== decl.value) {
			decl.value = value;
			changed++;
		}
	});

	return { css: changed ? root.toString() : css, changed };
};

class PrefixKeyframesPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('PrefixKeyframesPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: 'PrefixKeyframesPlugin',
					// After CSS is extracted and minimized, so nothing adds it back.
					stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1,
				},
				(assets) => {
					for (const name of Object.keys(assets)) {
						if (!name.endsWith('.css')) {
							continue;
						}

						const { css, changed } = prefixKeyframes(assets[name].source().toString());

						if (changed) {
							compilation.updateAsset(name, new sources.RawSource(css));
						}
					}
				}
			);
		});
	}
}

module.exports = PrefixKeyframesPlugin;
module.exports.prefixKeyframes = prefixKeyframes;
