/**
 * Removes the `.labelPro` rules from the emitted CSS.
 *
 * `.labelPro` is the "Pro" badge of the shared bpl-tools Pro controls
 * (BControlPro, RadioControlPro). This plugin uses neither, and ships no
 * Pro-locked controls. Up to bpl-tools 2.0.0 the badge rules sat in
 * bpl-tools/Components/style.scss, which is imported whole, so they ended up
 * in build/index.css. Since 2.0.1 they live in BControlPro.scss and are not
 * bundled here, so this is a safety net: if they come back with a later
 * bpl-tools, this build still drops them. bpl-tools is shared with other
 * plugins, so it is not edited from here.
 *
 *
 * The same goes for the shared Template Library stylesheet
 * (bpl-tools/TemplateLibrary/style.scss), which this plugin imports for the
 * look of its own library (src/template-library/Library/). That stylesheet
 * also styles the premium plugin's Free/Pro filter (.sidebarAccess, .is-pro),
 * its Pro badge (.templateProBadge) and its "Get Pro" button (.isPro). The
 * plugin's library renders none of them, so those rules are dropped too.
 *
 * And for two parts of bpl-tools this plugin has no markup for: the video
 * popup of the shared dashboard (.bPlVideoModal…) and the "now editing" frame
 * (.bPlNowEditing).
 *
 * And for the upsell looks of shared components this plugin never shows: the
 * premium notice (.bPlNotice.premium), the sale line of the inspector
 * (.bPlInspectorInfo .onSale) and the library's pricing button
 * (.templateImportBtn.toPricing).
 *
 * The CSS is parsed with postcss, not matched with a regular expression. In a
 * rule with several selectors only the selectors that name one of these
 * classes are removed; the rule itself goes only when none of its selectors is
 * left, and an @media block that ends up empty goes with it. Nothing else is
 * touched.
 */
const postcss = require('postcss');

// A class selector naming one of the classes above, as a whole class name
// (.isPro matches, .isProduct does not).
const PRO_LABEL = /\.(?:[\w-]*labelPro|templateProBadge|isPro|is-pro|sidebarAccess|bPlNowEditing|bPlVideoModal[\w-]*|premium|onSale|toPricing)(?![\w-])/;

const stripProLabel = (css) => {
	const root = postcss.parse(css);
	let removed = 0;

	root.walkRules((rule) => {
		if (!PRO_LABEL.test(rule.selector)) {
			return;
		}

		const kept = rule.selectors.filter((selector) => !PRO_LABEL.test(selector));
		removed += rule.selectors.length - kept.length;

		if (kept.length) {
			rule.selectors = kept;
		} else {
			const parent = rule.parent;
			rule.remove();

			if (parent && 'atrule' === parent.type && 0 === parent.nodes.length) {
				parent.remove();
			}
		}
	});

	return { css: removed ? root.toString() : css, removed };
};

class StripProLabelCssPlugin {
	apply(compiler) {
		const { Compilation, sources } = compiler.webpack;

		compiler.hooks.thisCompilation.tap('StripProLabelCssPlugin', (compilation) => {
			compilation.hooks.processAssets.tap(
				{
					name: 'StripProLabelCssPlugin',
					// After CSS is extracted and minimized, so nothing adds it back.
					stage: Compilation.PROCESS_ASSETS_STAGE_OPTIMIZE_SIZE + 1,
				},
				(assets) => {
					for (const name of Object.keys(assets)) {
						if (!name.endsWith('.css')) {
							continue;
						}

						const source = assets[name].source().toString();

						if (!PRO_LABEL.test(source)) {
							continue;
						}

						const { css, removed } = stripProLabel(source);

						if (removed) {
							compilation.updateAsset(name, new sources.RawSource(css));
						}
					}
				}
			);
		});
	}
}

module.exports = StripProLabelCssPlugin;
module.exports.stripProLabel = stripProLabel;
