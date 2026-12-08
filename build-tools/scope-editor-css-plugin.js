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
 *   toolbars this block uses. :where() keeps its specificity what it was.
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
};

const scopeEditorCss = (css) => {
	if (!Object.keys(REWRITE).some((s) => css.includes(s.split('[')[0]))) {
		return { css, changed: 0 };
	}

	const root = postcss.parse(css);
	let changed = 0;

	root.walkRules((rule) => {
		if (!rule.selectors.some((s) => norm(s) in REWRITE)) {
			return;
		}

		const next = [];

		for (const selector of rule.selectors) {
			const key = norm(selector);

			if (!(key in REWRITE)) {
				next.push(selector);
				continue;
			}

			changed++;

			if (null !== REWRITE[key] && !next.includes(REWRITE[key])) {
				next.push(REWRITE[key]);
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
