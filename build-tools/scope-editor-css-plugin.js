/**
 * Keeps the block's editor stylesheet to this plugin's own block and panels.
 *
 * build/index.css is the block's editorStyle, so WordPress loads it in every
 * block editor, whether or not the post has an FAQ block in it. A few rules in
 * the shared bpl-tools stylesheet (bpl-tools/Components/style.scss, imported by
 * src/Components/Backend/Settings/Style/Style.js) are written for the whole
 * editor:
 *
 *   .edit-post-visual-editor .editor-styles-wrapper { max-width: inherit !important }
 *   .block-editor-block-list__block[data-align=full],
 *   .wp-block[data-align=full] { max-width: 100% !important }
 *   .components-button.has-icon .dashicon { margin: 0 }
 *   svg.bPlBlockIcon { fill: #146ef5 !important }
 *
 * Loaded from here they would change every post's canvas, every full-width
 * block and every icon button of the editor. bpl-tools is shared with other
 * plugins and is not edited from here, so this build rewrites those selectors
 * in the emitted CSS instead:
 *
 * - the canvas width rule is dropped (the block editor sets the canvas width
 *   itself, and this block does not depend on it);
 * - the full-width rule is kept for the FAQ block only;
 * - the icon-button rule is kept inside the bpl-tools panels, popovers and
 *   toolbars this block uses. :where() keeps its specificity what it was;
 * - the svg.bPlBlockIcon colours are dropped: no icon of this plugin has that
 *   class, so here they could only recolour another plugin's block icons;
 * - the spacing utility classes (.mt10, .mb5, .gap0 … — margin/gap with
 *   !important) are kept inside those same panels and popovers too. As
 *   global classes they would also restyle any other plugin's element that
 *   happens to use a class named .mt10 anywhere in the editor. Every element
 *   of this block that uses them is in a bpl-tools panel or popover (the
 *   block settings sit in .bPlTabPanel, every dropdown in
 *   .bPlDropdownPopover), so the block's settings look exactly as before.
 *
 * The FAQ block itself looks and behaves exactly as before.
 *
 * The CSS is parsed with postcss. In a rule with several selectors only the
 * matching selectors change; a rule left with none is removed, and an @media
 * block that ends up empty goes with it.
 */
const postcss = require('postcss');

const BLOCK = '.wp-block-faa-faq-and-answers';
const PANELS = ':where(.bPlPanelBody,.bPlDropdownPopover,.bPlToolbar,.bPlTabPanel,.bPlCustomPopoverWrapper,.bPlInspectorInfo)';

// Selectors compared with quotes and spaces normalised, so the minified
// [data-align=full] and the source's [data-align='full'] both match.
const norm = (selector) => selector.replace(/["']/g, '').replace(/\s+/g, ' ').trim();

const REWRITE = {
	'.edit-post-visual-editor .editor-styles-wrapper': null,
	'.block-editor-block-list__block[data-align=full]': `${BLOCK}[data-align=full]`,
	'.wp-block[data-align=full]': `${BLOCK}[data-align=full]`,
	'.components-button.has-icon .dashicon': `${PANELS} .components-button.has-icon .dashicon`,
	'svg.bPlBlockIcon': null,
	'.block-editor-autocompleters__block.is-selected svg.bPlBlockIcon': null,
	'.block-editor-list-view-leaf.is-selected svg.bPlBlockIcon': null,
};

// The generated spacing utilities: .gap0, .mt10, .mb5, .ml-10 …
const UTILITY = /^\.(gap|mt|mb|ml|mr)-?\d+$/;

// What a selector becomes: undefined = unchanged, null = removed.
const rewrite = (selector) => {
	const key = norm(selector);

	if (key in REWRITE) {
		return REWRITE[key];
	}

	return UTILITY.test(key) ? `${PANELS} ${key}` : undefined;
};

const scopeEditorCss = (css) => {
	if (!Object.keys(REWRITE).some((s) => css.includes(s.split('[')[0])) && !/\.(gap|mt|mb|ml|mr)-?\d+[{,]/.test(css.replace(/\s+/g, ''))) {
		return { css, changed: 0 };
	}

	const root = postcss.parse(css);
	let changed = 0;

	root.walkRules((rule) => {
		if (!rule.selectors.some((s) => undefined !== rewrite(s))) {
			return;
		}

		const next = [];

		for (const selector of rule.selectors) {
			const target = rewrite(selector);

			if (undefined === target) {
				next.push(selector);
				continue;
			}

			changed++;

			if (null !== target && !next.includes(target)) {
				next.push(target);
			}
		}

		if (next.length) {
			rule.selectors = next;
		} else {
			const parent = rule.parent;
			rule.remove();

			if (parent && 'atrule' === parent.type && 0 === parent.nodes.length) {
				parent.remove();
			}
		}
	});

	return { css: changed ? root.toString() : css, changed };
};

class ScopeEditorCssPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('ScopeEditorCssPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: 'ScopeEditorCssPlugin',
					// After CSS is extracted and minimized, so nothing adds it back.
					stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1,
				},
				(assets) => {
					for (const name of Object.keys(assets)) {
						if (!name.endsWith('.css')) {
							continue;
						}

						const { css, changed } = scopeEditorCss(assets[name].source().toString());

						if (changed) {
							compilation.updateAsset(name, new sources.RawSource(css));
						}
					}
				}
			);
		});
	}
}

module.exports = ScopeEditorCssPlugin;
module.exports.scopeEditorCss = scopeEditorCss;
