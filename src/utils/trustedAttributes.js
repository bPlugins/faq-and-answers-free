/**
 * What the front end may do with a block wrapper it finds on the page.
 *
 * Anyone who can write a post can type a <div> with the block's class and a
 * data-attributes value into a Custom HTML block; render.php never sees it.
 * render.php therefore puts an empty <script class="afaq-trusted"> inside the
 * wrapper it prints. WordPress removes script tags from the content of users
 * without unfiltered_html, so they cannot add that mark themselves.
 *
 * A wrapper without the mark is not always a forged one: a page cached before
 * 2.5.11, or a theme that passes the block through wp_kses_post(), has none
 * either. Its FAQs are still shown, but with every value cleaned first.
 */

const ALLOWED_TAGS = new Set([
	'a', 'abbr', 'address', 'article', 'aside', 'audio', 'b', 'bdi', 'bdo', 'big', 'blockquote', 'br',
	'caption', 'cite', 'code', 'col', 'colgroup', 'dd', 'del', 'details', 'dfn', 'div', 'dl', 'dt', 'em',
	'figcaption', 'figure', 'font', 'footer', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'header', 'hr', 'i', 'img',
	'ins', 'kbd', 'li', 'mark', 'ol', 'p', 'pre', 'q', 's', 'samp', 'section', 'small', 'span', 'strike',
	'strong', 'sub', 'summary', 'sup', 'table', 'tbody', 'td', 'tfoot', 'th', 'thead', 'time', 'tr', 'tt',
	'u', 'ul', 'var', 'video', 'wbr',
]);

const ALLOWED_ATTRIBUTES = new Set([
	'align', 'alt', 'border', 'cellpadding', 'cellspacing', 'cite', 'class', 'color', 'colspan', 'controls',
	'datetime', 'dir', 'face', 'headers', 'height', 'href', 'hreflang', 'id', 'lang', 'loading', 'loop',
	'muted', 'open', 'poster', 'preload', 'rel', 'reversed', 'role', 'rowspan', 'scope', 'size', 'sizes',
	'span', 'src', 'srcset', 'start', 'style', 'target', 'title', 'type', 'valign', 'value', 'width',
]);

const URL_ATTRIBUTES = new Set(['cite', 'href', 'poster', 'src']);

const isSafeURL = (value) => {
	// Browsers ignore these characters inside a scheme ("java\nscript:").
	// eslint-disable-next-line no-control-regex
	const scheme = value.replace(/[\u0000-\u0020\u007F-\u009F]/g, '').match(/^([^/?#:]*):/);

	return !scheme || /^(?:https?|mailto|tel)$/i.test(scheme[1]);
};

const isSafeAttribute = ({ name, value }) => {
	if (URL_ATTRIBUTES.has(name)) {
		return isSafeURL(value);
	}

	if ('style' === name) {
		return !/(?:url|src|image|image-set|cross-fade|element)\s*\(|\\|\/\*|expression|position/i.test(value);
	}

	return ALLOWED_ATTRIBUTES.has(name) || /^(?:aria|data)-[a-z0-9_-]+$/.test(name);
};

/**
 * Keep the markup WordPress allows in post content; drop everything else.
 *
 * Parsed in an inert document, so nothing in it runs or loads meanwhile.
 *
 * @param {*} html The answer.
 * @return {string} Clean HTML; '' when the answer is not a string.
 */
export const cleanAnswer = (html) => {
	if ('string' !== typeof html) {
		return '';
	}

	const { body } = new DOMParser().parseFromString(html, 'text/html');

	const cleanChildren = (parent) => {
		[...parent.childNodes].forEach((node) => {
			if (3 === node.nodeType) {
				return;
			}

			if (1 !== node.nodeType || !ALLOWED_TAGS.has(node.localName)) {
				node.remove();

				return;
			}

			[...node.attributes].forEach((attr) => {
				if (!isSafeAttribute(attr)) {
					node.removeAttribute(attr.name);
				}
			});

			cleanChildren(node);
		});
	};

	cleanChildren(body);

	return body.innerHTML;
};

// The same characters AFAQ_Block::cleanCssValue() removes in PHP.
const cleanDesign = (value) => {
	if ('string' === typeof value) {
		return value.replace(/[<>{};\\]|\/\*|\*\//g, '');
	}

	if (Array.isArray(value)) {
		return value.map(cleanDesign);
	}

	if (value && 'object' === typeof value) {
		return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, cleanDesign(inner)]));
	}

	return value;
};

/**
 * Whether render.php printed this wrapper.
 *
 * @param {HTMLElement} blockEl The block wrapper.
 * @return {boolean} True when its own mark is a direct child.
 */
export const isServerRendered = (blockEl) => [...blockEl.children].some(
	(child) => 'SCRIPT' === child.tagName && child.classList.contains('afaq-trusted')
);

/**
 * Clean the attributes of a wrapper that carries no mark.
 *
 * @param {Object} attributes Block attributes.
 * @return {Object} A cleaned copy.
 */
export const cleanAttributes = (attributes) => ({
	...attributes,
	Styles: cleanDesign(attributes.Styles),
	column: cleanDesign(attributes.column),
	faqData: (Array.isArray(attributes.faqData) ? attributes.faqData : [])
		.filter((item) => item && 'object' === typeof item)
		.map((item) => ({ ...item, answer: cleanAnswer(item.answer) })),
});
