import { askAiIcon, bentoIcon, faqFormIcon, faqIcon, imageFaqIcon, interactiveFaqIcon, nestedFaqIcon, tabbedFaqIcon, postFaqIcon, sidebarTabIcon } from './blockIcons';

const docsURL = 'https://bblockswp.com/docs/faq-and-answers';
const demoURL = 'https://bblockswp.com/demo/awesome-faq/';

/**
 * The block list on the dashboard.
 *
 * Only Awesome FAQ is part of this plugin, and its `name` must match the key
 * used in the afaq_disabled_blocks option. The entries marked `isPremium` are
 * blocks of the separate Awesome FAQ Pro plugin: the dashboard shows them with
 * a Pro badge and a link to the Pricing page. This plugin does not contain or
 * register them.
 */
export default [
	{
		name: 'faq-and-answers',
		title: 'Awesome FAQ',
		icon: faqIcon,
		demo: demoURL,
		docs: docsURL,
		required: true,
		status: 'published'
	},
	{
		name: 'post-faq',
		title: 'Post FAQ',
		icon: postFaqIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-post-faq/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'sidebar-tab-faq',
		title: 'Sidebar Post Tab',
		icon: sidebarTabIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-sidebar-post-tab/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'faq-form',
		title: 'FAQ Form',
		icon: faqFormIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-form-faq/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'nested-faq',
		title: 'Nested FAQ',
		icon: nestedFaqIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-nested-faq/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'bento-faq',
		title: 'Bento FAQ',
		icon: bentoIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-bento-faq/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'image-faq',
		title: 'Image FAQ',
		icon: imageFaqIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-image-faq/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'interactive-faq',
		title: 'Interactive FAQ',
		icon: interactiveFaqIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-interactive-faq/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'tabbed-faq',
		title: 'Tabbed FAQ',
		icon: tabbedFaqIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-tabbed-faq/',
		badge: 'New',
		status: 'published'
	},
	{
		name: 'ask-ai',
		title: 'Ask AI',
		icon: askAiIcon,
		isPremium: true,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-ask-ai/',
		badge: 'New',
		status: 'published'
	}
];
