import { sanitizeCSSValue } from '../../../bpl-tools/utils/common';

/**
 * Cleaning of the saved design values and icons, before Style.js and the
 * themes print them. Used on the front end and in the editor alike; the saved
 * block is never changed.
 */

/**
 * One CSS value that cannot leave its declaration or load a file.
 *
 * @param {string} value Saved value.
 * @return {string} The value, or '' when it would load something: the
 *                  declaration is then ignored and the default look stays.
 */
const cleanValue = (value) => /src\s*\(/i.test(value) ? '' : sanitizeCSSValue(value);

// No design value needs a quote, and one without its pair would swallow the
// rules after it. Taken out before the check above, not after it: a quote must
// not be able to hide the name of a function.
const cleanDesignValue = (value) => cleanValue(value.replace(/['"]/g, ''));

/**
 * Clean every text in a group of design values (Styles, column).
 *
 * Numbers stay numbers. The address of a background image is allowed to be
 * one: getBackgroundCSS() puts it in a quoted url() itself, so only the
 * characters AFAQ_Block::cleanCssValue() removes in PHP are removed here.
 *
 * @param {*}      value Design value or group of values.
 * @param {string} key   Its name.
 * @return {*} A cleaned copy.
 */
export const cleanStyles = (value, key = '') => {
	if ('string' === typeof value) {
		return 'url' === key ? value.replace(/[<>{};\\]|\/\*|\*\//g, '') : cleanDesignValue(value);
	}

	if (Array.isArray(value)) {
		return value.map((item) => cleanStyles(item));
	}

	if (value && 'object' === typeof value) {
		return Object.fromEntries(Object.entries(value).map(([name, item]) => [name, cleanStyles(item, name)]));
	}

	return value;
};

// What an icon's CSS may set: how its shapes are painted, not where it sits on the page.
const ICON_PROPERTY = /^(?:fill|stroke|stop|color|opacity|clip-rule|paint-order|vector-effect|display|visibility|font|text-anchor|letter-spacing|transform|width$|height$|vertical-align$|overflow$|isolation$|mix-blend-mode$|enable-background$)/;

const cleanDeclarations = (css) => css.split(';').reduce((list, declaration) => {
	const colon = declaration.indexOf(':');
	const name = declaration.slice(0, colon).trim().toLowerCase();
	const raw = declaration.slice(colon + 1).replace(/!\s*important/i, '').trim();

	// Letters and hyphens only: isolateIcon() also uses the name as an
	// attribute, and setAttribute() stops with an error on any other.
	if (0 < colon && ICON_PROPERTY.test(name) && /^[a-z-]+$/.test(name)) {
		// A gradient or clip path of the icon itself: url(#id).
		const value = /^url\(\s*['"]?#[\w-]+['"]?\s*\)$/.test(raw) ? raw : cleanValue(raw);

		if (value) {
			list.push([name, value]);
		}
	}

	return list;
}, []);

const toCSS = (declarations) => declarations.map(([name, value]) => `${name}:${value}`).join(';');

// A comment, a processing instruction or a CDATA section.
const HIDDEN_MARKUP = /<[!?]/;

export const hasHiddenMarkup = (svg) => HIDDEN_MARKUP.test(svg);

/**
 * Take comments and processing instructions out of an icon.
 *
 * sanitizeSVG() reads the icon as XML and checks its elements only. The page
 * reads the result as HTML, where a comment can end earlier than in XML: a tag
 * hidden in it would become a real one. CDATA is turned into plain text, so
 * nothing the icon shows is lost. Any other icon is returned as it is.
 *
 * @param {string} svg SVG that went through sanitizeSVG().
 * @return {string} The same SVG without hidden markup.
 */
export const dropHiddenMarkup = (svg) => {
	if (!hasHiddenMarkup(svg)) {
		return svg;
	}

	const doc = new DOMParser().parseFromString(svg, 'image/svg+xml');

	const clean = (parent) => {
		[...parent.childNodes].forEach((node) => {
			if (Node.ELEMENT_NODE === node.nodeType) {
				clean(node);
			} else if (Node.CDATA_SECTION_NODE === node.nodeType) {
				node.replaceWith(doc.createTextNode(node.data));
			} else if (Node.TEXT_NODE !== node.nodeType) {
				node.remove();
			}
		});
	};

	clean(doc.documentElement);

	return new XMLSerializer().serializeToString(doc.documentElement);
};

// A CSS function that loads a file, or a backslash: CSS reads "u\72 l(" as "url(".
const LOADS_FILE = /\\|(?:url|src|image|image-set|cross-fade|element|paint)\(/i;

// A gradient, mask or clip path of the icon itself.
const OWN_REFERENCE = /url\(\s*(['"]?)#[\w:.-]+\1\s*\)/gi;

/**
 * Take out the attributes of an icon that would load a file.
 *
 * Browsers read fill, stroke, mask, clip-path and the like as CSS.
 * sanitizeSVG() only looks for a plain "url(" in them, so an escaped one and
 * image-set() came through. The style attribute is left to isolateIcon(). An
 * icon without such an attribute is returned exactly as it is.
 *
 * @param {string} svg SVG that went through sanitizeSVG().
 * @return {string} The same SVG, loading nothing from outside.
 */
export const dropRemoteAttributes = (svg) => {
	if (!svg) {
		return svg;
	}

	const root = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
	let changed = false;

	[root, ...root.querySelectorAll('*')].forEach((el) => {
		[...el.attributes].forEach(({ name, value }) => {
			if ('style' !== name.toLowerCase() && LOADS_FILE.test(value.replace(OWN_REFERENCE, ''))) {
				el.removeAttribute(name);
				changed = true;
			}
		});
	});

	return changed ? new XMLSerializer().serializeToString(root) : svg;
};

/**
 * Take the <style> out of an icon but keep the icon's colours.
 *
 * A <style> inside an SVG applies to the whole page, not to the icon. Drawing
 * programs use it for the colours of the shapes (.cls-1{fill:#f00}), so its
 * rules are first written onto the shapes they match.
 *
 * @param {string} svg SVG that went through sanitizeSVG().
 * @return {string} The same SVG without a <style>.
 */
export const isolateIcon = (svg) => {
	if (!/<style|\sstyle\s*=/i.test(svg)) {
		return svg;
	}

	const root = new DOMParser().parseFromString(svg, 'image/svg+xml').documentElement;
	const sheets = [...root.querySelectorAll('*')].filter((el) => 'style' === el.localName.toLowerCase());

	const css = sheets.map((sheet) => sheet.textContent).join('\n').replace(/\/\*[\s\S]*?\*\//g, '');

	sheets.forEach((sheet) => sheet.remove());

	const fromRules = new Map();

	// Plain rules only; @media, @keyframes and the like are left out.
	css.replace(/@[^{};]*(?:;|\{(?:[^{}]*\{[^{}]*\})*[^{}]*\})/g, '').replace(/([^{}]+)\{([^{}]*)\}/g, (rule, selector, body) => {
		const declarations = cleanDeclarations(body);

		try {
			[root, ...root.querySelectorAll('*')].filter((el) => el.matches(selector.trim())).forEach((el) => {
				fromRules.set(el, [...(fromRules.get(el) || []), ...declarations]);
			});
		} catch {
			// Not a selector the browser knows.
		}

		return '';
	});

	[root, ...root.querySelectorAll('*')].forEach((el) => {
		const own = cleanDeclarations(el.getAttribute('style') || '');
		const rules = fromRules.get(el) || [];

		// The block's own icon CSS is stronger than a rule for the whole
		// icon was, so on the <svg> a rule only becomes an attribute.
		if (el === root) {
			rules.forEach(([name, value]) => el.setAttribute(name, value));
		}

		const style = toCSS(el === root ? own : [...rules, ...own]);

		if (style) {
			el.setAttribute('style', style);
		} else {
			el.removeAttribute('style');
		}
	});

	return new XMLSerializer().serializeToString(root);
};
