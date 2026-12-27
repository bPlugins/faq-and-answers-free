/**
 * Leaves the default texts of the shared Pricing page out of the build where
 * this plugin has its own.
 *
 * bpl-tools/Admin/Pricing/Base.js carries a description, four badges and a set
 * of questions for plugins that pass none. pricingInfo (src/Admin/utils/data.js)
 * passes all three, so the defaults are never shown, but they were still in
 * the bundle and in the translation template, with claims that are not true
 * for this plugin's lifetime licenses (prorated billing, downgrading). Nothing
 * in bpl-tools is edited.
 *
 * If a later bpl-tools writes one of them differently, the build stops here
 * instead of quietly shipping it again.
 */
const DEFAULTS = [
	[/(heroProp\?\.description) \?\? __\('[^'\n]*'\)/, '$1'],
	[/(const trustBadges = customTrustBadges \|\| )\[[\s\S]*?\r?\n\t\];/, '$1[];'],
	[/(const faqs = customFaqs \|\| )\[[\s\S]*?\r?\n\t\];/, '$1[];'],
];

module.exports = function dropPricingDefaultsLoader(source) {
	return DEFAULTS.reduce((code, [pattern, replacement]) => {
		if (!pattern.test(code)) {
			throw new Error(`drop-pricing-defaults-loader: ${pattern} not found in ${this.resourcePath}; update the pattern.`);
		}

		return code.replace(pattern, replacement);
	}, source);
};
