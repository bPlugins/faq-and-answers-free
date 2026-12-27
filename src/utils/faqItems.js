const TEXTS = ['question', 'answer', 'image'];

const cleanItem = (item) => {
	if (!item || 'object' !== typeof item || Array.isArray(item)) {
		return {};
	}

	const wrong = TEXTS.filter((key) => undefined !== item[key] && 'string' !== typeof item[key]);

	// A number is shown as it always was; anything else has no text to show.
	return wrong.length
		? { ...item, ...Object.fromEntries(wrong.map((key) => [key, 'number' === typeof item[key] ? String(item[key]) : ''])) }
		: item;
};

/**
 * Block attributes whose FAQ items hold only text.
 *
 * The editor saves nothing else, but a hand-made or imported block can hold
 * anything, and one question that is an object stopped the whole block. An item
 * that is not an object becomes an empty one instead of being left out: the
 * settings panel finds the items by their position. AFAQ_Block::cleanFaqData()
 * does the same in PHP, where such an item is left out.
 *
 * @param {Object} attributes Block attributes.
 * @return {Object} The same object when every item is fine, else a cleaned copy.
 */
export const withTextItems = (attributes) => {
	const { faqData } = attributes;

	if (undefined === faqData) {
		return attributes;
	}

	if (!Array.isArray(faqData)) {
		return { ...attributes, faqData: [] };
	}

	const items = faqData.map(cleanItem);

	return items.every((item, index) => item === faqData[index]) ? attributes : { ...attributes, faqData: items };
};
