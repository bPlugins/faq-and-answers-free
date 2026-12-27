/**
 * Leaves SVGSanitizer.sanitizeFile() of the shared bpl-tools library out of
 * the build.
 *
 * It loads an SVG from an address with fetch() before cleaning it. This plugin
 * only cleans SVG text it already has (sanitizeSVG) and never calls it, but
 * webpack cannot drop a single method of a class, so four bundles carried a
 * request that is never made. Nothing in bpl-tools is edited.
 *
 * If a later bpl-tools writes the method differently, the build stops here
 * instead of quietly shipping it again.
 */
const METHOD = /\r?\n\tasync sanitizeFile\(file\) \{[\s\S]*?\r?\n\t\}(?=\r?\n)/;

module.exports = function dropSvgFileFetchLoader(source) {
	const result = source.replace(METHOD, '');

	if (result.includes('sanitizeFile')) {
		throw new Error(`drop-svg-file-fetch-loader: sanitizeFile() is still in ${this.resourcePath}; update the pattern.`);
	}

	return result;
};
