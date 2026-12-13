import { __ } from '@wordpress/i18n';
import { askAiIcon, bentoIcon, faqFormIcon, faqIcon, imageFaqIcon, interactiveFaqIcon, nestedFaqIcon, tabbedFaqIcon, postFaqIcon, sidebarTabIcon } from './blockIcons';

// bblockswp.com/docs/faq-and-answers and bblockswp.com/demo/awesome-faq/ are
// gone (404). The plugin's WordPress.org page holds its installation steps and
// FAQ; the demo is the default theme on demo.bplugins.com (see readme.txt,
// External services), like every other demo link on the dashboard.
const docsURL = 'https://wordpress.org/plugins/faq-and-answers/#installation';
const demoURL = 'https://demo.bplugins.com/demo/faq-and-answers-default/';

/**
 * The blocks on the dashboard.
 *
 * `default` (freeBlocks) holds the blocks this plugin contains and registers;
 * they get the on/off switches. The `name` must match the key used in the
 * afaq_disabled_blocks option.
 *
 * `proBlocks` lists the blocks of the separate Awesome FAQ Pro plugin. This
 * plugin does not contain or register them, and nothing in it is locked: the
 * Blocks page shows them as information only, with a demo link and a link to
 * the Pricing page, and no switch, lock or badge (Component/ProBlocks.js).
 */
const freeBlocks = [
	{
		name: 'faq-and-answers',
		title: 'Awesome FAQ',
		icon: faqIcon,
		demo: demoURL,
		docs: docsURL,
		required: true,
		status: 'published'
	}
];

export default freeBlocks;

export const proBlocks = [
	{
		name: 'post-faq',
		title: __('Post FAQ', 'faq-and-answers'),
		icon: postFaqIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-post-faq/'
	},
	{
		name: 'sidebar-tab-faq',
		title: __('Sidebar Post Tab', 'faq-and-answers'),
		icon: sidebarTabIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-sidebar-post-tab/'
	},
	{
		name: 'faq-form',
		title: __('FAQ Form', 'faq-and-answers'),
		icon: faqFormIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-form-faq/'
	},
	{
		name: 'nested-faq',
		title: __('Nested FAQ', 'faq-and-answers'),
		icon: nestedFaqIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-nested-faq/'
	},
	{
		name: 'bento-faq',
		title: __('Bento FAQ', 'faq-and-answers'),
		icon: bentoIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-bento-faq/'
	},
	{
		name: 'image-faq',
		title: __('Image FAQ', 'faq-and-answers'),
		icon: imageFaqIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-image-faq/'
	},
	{
		name: 'interactive-faq',
		title: __('Interactive FAQ', 'faq-and-answers'),
		icon: interactiveFaqIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-interactive-faq/'
	},
	{
		name: 'tabbed-faq',
		title: __('Tabbed FAQ', 'faq-and-answers'),
		icon: tabbedFaqIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-tabbed-faq/'
	},
	{
		name: 'ask-ai',
		title: __('Ask AI', 'faq-and-answers'),
		icon: askAiIcon,
		demo: 'https://demo.bplugins.com/demo/faq-and-answers-ask-ai/'
	}
];
