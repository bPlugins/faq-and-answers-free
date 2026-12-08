/**
 * Old Unsplash sample-image URLs, keyed by Unsplash photo ID, each mapped to
 * the bundled drawing that replaces it.
 *
 * Earlier versions of the block used these Unsplash photos as sample images.
 * The plugin no longer ships or loads any Unsplash photo: the bundled samples
 * in assets/images/samples are drawings made for this plugin (see Credits in
 * readme.txt). A block saved with one of the old URLs shows the matching
 * drawing instead (a different picture in the same place), so nothing is
 * requested from Unsplash. Kept in step with AFAQ_Block::LEGACY_SAMPLE_IMAGES.
 */
const LEGACY_SAMPLE_IMAGES = {
	'photo-1507525428034-b723cf961d3e': 'faq-sample-1.webp',
	'photo-1501785888041-af3ef285b470': 'faq-sample-2.webp',
	'photo-1500534623283-312aade485b7': 'faq-sample-3.webp',
	'photo-1506744038136-46273834b3fb': 'faq-sample-4.webp',
};

const LEGACY_URL = /^https:\/\/images\.unsplash\.com\/(photo-[0-9a-f]+-[0-9a-f]+)$/;
const SAMPLE_FILE = /^faq-sample-\d+\.webp$/;

/**
 * A FAQ item's image as a URL the browser can load.
 *
 * The default items name a bundled sample by file name only. On the front end
 * render.php has already turned those into full URLs; in the editor the folder
 * comes from `window.afaqBlock`, printed with the editor script.
 *
 * @param {string} src Image value from the block attributes.
 * @return {string} Loadable URL, or the value unchanged.
 */
export const sampleImage = (src) => {
	if (!src || 'string' !== typeof src) {
		return src;
	}

	const legacy = src.match(LEGACY_URL);
	const file = legacy ? LEGACY_SAMPLE_IMAGES[legacy[1]] : (SAMPLE_FILE.test(src) ? src : null);
	const base = window.afaqBlock?.samplesUrl;

	return file && base ? `${base}${file}` : src;
};
