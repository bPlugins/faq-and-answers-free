/**
 * Removes the `.labelPro` rules from the emitted CSS.
 *
 * `.labelPro` is the "Pro" badge of the shared bpl-tools Pro controls
 * (BControlPro, RadioControlPro). This plugin uses neither, and ships no
 * Pro-locked controls, but bpl-tools/Components/style.scss is imported whole,
 * so its badge rules ended up in build/index.css. bpl-tools is shared with
 * other plugins, so it is not edited from here; this build drops the rules.
 *
 * The CSS is parsed with postcss, not matched with a regular expression. In a
 * rule with several selectors only the selectors that name labelPro are
 * removed; the rule itself goes only when none of its selectors is left, and
 * an @media block that ends up empty goes with it. Nothing else is touched.
 */
const postcss = require('postcss');

const PRO_LABEL = /\.([\w-]*)labelPro\b/;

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

						if (!source.includes('labelPro')) {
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
