export function renderFaqSchema(attributes) {
	if (!attributes?.enableFaqSchema || !attributes?.faqData?.length) {
		return;
	}

	// Every question with an answer goes into the schema — no cap.
	const items = attributes.faqData
		.filter(faq => faq.question && faq.answer)
		.map(faq => ({
			"@type": "Question",
			"name": faq.question.replace(/(<([^>]+)>)/gi, ""),
			"acceptedAnswer": {
				"@type": "Answer",
				"text": faq.answer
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
