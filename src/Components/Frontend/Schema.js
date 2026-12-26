export function renderFaqSchema(attributes) {
	if (!attributes?.enableFaqSchema || !Array.isArray(attributes.faqData)) {
		return;
	}

	// Every question with an answer goes into the schema — no cap. A question or
	// answer that is not text (a hand-made or imported block) is left out: an
	// error here would stop every FAQ block after this one.
	const isText = (value) => !!value && ['string', 'number'].includes(typeof value);

	const items = attributes.faqData
		.filter(faq => isText(faq?.question) && isText(faq?.answer))
		.map(faq => ({
			"@type": "Question",
			"name": String(faq.question).replace(/(<([^>]+)>)/gi, ""),
			"acceptedAnswer": {
				"@type": "Answer",
				"text": String(faq.answer)
			}
		}));

	if (!items.length) return;

	const schema = {
		"@context": "https://schema.org",
		"@type": "FAQPage",
		"mainEntity": items
	};

	// Prevent duplicate schema
	if (document.querySelector('script[data-faq-schema]')) return;

	const script = document.createElement('script');
	script.type = 'application/ld+json';
	script.dataset.faqSchema = 'true';
	script.textContent = JSON.stringify(schema);

	document.head.appendChild(script);
}
