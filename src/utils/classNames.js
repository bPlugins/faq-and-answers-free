/**
 * The class names of the FAQ layouts.
 *
 * Every class has an afaq- name, and the plugin's own CSS (style.scss,
 * skins.scss, Style.js) uses only that one, so a theme or another plugin with
 * a class such as "content", "icon" or "active" cannot collide with it.
 *
 * The name on the left is what the plugin printed up to 2.5.10. It is still
 * printed next to the new one because site owners style their FAQs with it
 * (Additional CSS, child themes); removing it would change those sites.
 */
export const CLASS_NAMES = {
	'faq-main-wrapper': 'afaq-main-wrapper',
	'faq-container-style': 'afaq-container-style',
	'faq-container': 'afaq-container',
	'faq-item': 'afaq-item',
	'faq-question': 'afaq-question',
	'faq-question-title': 'afaq-question-title',
	'faq-answer': 'afaq-answer',
	'faq-answer-para': 'afaq-answer-para',
	'faq-icon': 'afaq-icon',
	icon: 'afaq-icon-svg',
	content: 'afaq-panel',
	'faq-content': 'afaq-panel-content',
	'content-wrapper': 'afaq-content-wrapper',
	'content-Container': 'afaq-content-container',
	'faq-grid': 'afaq-grid',
	'faq-card': 'afaq-card',
	'faq-number': 'afaq-number',
	timeline: 'afaq-timeline',
	'timeline-wrapper': 'afaq-timeline-wrapper',
	'timeline-item': 'afaq-timeline-item',
	'timeline-icon': 'afaq-timeline-icon',
	'timeline-card': 'afaq-timeline-card',
	'timeline-header': 'afaq-timeline-header',
	'timeline-heading': 'afaq-timeline-heading',
	'timeline-content': 'afaq-timeline-content',
	themeTenWrapper: 'afaq-theme-one',
	themeTwoWrapper: 'afaq-theme-nine',
	ThemeSixWrapper: 'afaq-theme-two',
	themeSevenWrapper: 'afaq-theme-default',
	themeEightWrapper: 'afaq-theme-four',
	ThemeNineWrapper: 'afaq-theme-three',
	ThemeTwelverapper: 'afaq-theme-thirteen',
	themeFourSection: 'afaq-theme-four-section',
	active: 'afaq-active',
	show: 'afaq-show',
};

/**
 * Both names of each class, the old ones first.
 *
 * @param {...(string|false)} names Names from the left column; false is skipped.
 * @return {string} A className value.
 */
export const cls = (...names) => {
	const used = names.filter(Boolean);

	return [...used, ...used.map((name) => CLASS_NAMES[name])].join(' ');
};
