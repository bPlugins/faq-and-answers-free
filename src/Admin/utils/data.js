import { __ } from '@wordpress/i18n';

const slug = 'faq-and-answers';

/** This plugin's own wording on the shared Feature Comparison page. */
export const featureCompareInfo = {
	ctaBanner: {
		title: __('Get more with Awesome FAQ Pro', 'faq-and-answers'),
	},
};

const gutenbergTabIcon = (
	<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M11.83 3.67a1.67 1.67 0 1 1-3.34 0 1.67 1.67 0 0 1 3.34 0Z" fill="currentColor" />
		<path fillRule="evenodd" clipRule="evenodd" d="M10 2a8 8 0 1 0 0 16 8 8 0 0 0 0-16ZM3 10a7 7 0 1 1 14 0 7 7 0 0 1-14 0Z" fill="currentColor" />
	</svg>
);

const shortcodeTabIcon = (
	<svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
		<path d="M8 7L3 12L8 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		<path d="M16 7L21 12L16 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		<path d="M12 5L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);
export const elementorTabIcon = <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
	<rect x='3' y='3' width='18' height='18' rx='2' />
	<path d='M8 7v10' />
	<path d='M12 7h4' />
	<path d='M12 12h4' />
	<path d='M12 17h4' />
</svg>;

export const dashboardInfo = (info) => {
	const {
		version,
		adminUrl = '',
		logo = '',
		thumbnail = '',
		googleFonts = false,
		deleteDataOnUninstall = false,
		settingsNonce = '',
		nonce = '',
		action = ''
	} = info;

	const baseAdminUrl = adminUrl ? (adminUrl.endsWith('/') ? adminUrl : `${adminUrl}/`) : '';


	return {
		name: 'Awesome FAQ',
		displayName: `Awesome FAQ - Modern Accordion, Tabs, Responsive & Super Fast FAQ Builder.`,
		description:
			"Create a clean, professional Frequently Asked Questions (FAQ) section on your WordPress website or blog — easily and beautifully! With Awesome FAQ, you can add interactive question–answer sections anywhere on your site using Gutenberg blocks or shortcodes. Help your visitors find quick answers, reduce support requests, and improve overall user experience.",
		slug,
		version,
		displayOurPlugins: true,
		media: {
			// Shipped with the plugin (assets/images/promo-icon.svg); the URL comes from PHP.
			logo,
			banner: '',
			thumbnail,
		},
		pages: {
			org: `https://wordpress.org/plugins/${slug}/`,
			landing: `https://bplugins.com/products/${slug}/`,
			pricing: `https://bplugins.com/products/${slug}/pricing/`,
		},
		// Buy buttons link to the Freemius hosted checkout; no key or script needed.
		freemius: {
			product_id: 21319,
			plan_id: 35584,
		},
		// Settings page (see includes/class-afaq-options.php).
		googleFonts,
		deleteDataOnUninstall,
		// Admin/Settings posts this as `nonce` with its uninstall toggle.
		uninstallNonce: settingsNonce,
		settingsNonce,
		// Blocks page: the afaq_get_blocks action and its nonce (App -> useBlocksSettings).
		// Without these the request went out with no action and WordPress answered 400.
		nonce,
		action,
		startButton: {
			label: __('Start Now', 'faq-and-answers'),
			url: `${baseAdminUrl}post-new.php?post_type=faq_cpt`,
		},
	};
};


export const welcomeInfo = (adminUrl) => {
	const baseAdminUrl = adminUrl ? (adminUrl.endsWith('/') ? adminUrl : `${adminUrl}/`) : '';
	return {
		// Only features of this free plugin: the chips sit next to the "Free Plan" badge.
		keywords: [__('Accordion', 'faq-and-answers'), __('Tabs', 'faq-and-answers'), __('Multi-Column', 'faq-and-answers'), __('Gutenberg Block', 'faq-and-answers'), __('Shortcode', 'faq-and-answers'), __('FAQ Schema', 'faq-and-answers'), __('Template Library', 'faq-and-answers')],
		keywordsLabel: __('Features', 'faq-and-answers'),

		gettingStarted: {
			tabs: [
				{
					key: 'gutenberg',
					label: __('Gutenberg', 'faq-and-answers'),
					icon: gutenbergTabIcon,
					steps: [
						{
							num: 1,
							title: __('Add the FAQ Block', 'faq-and-answers'),
							body: __('Open the block editor. Click <strong>+</strong> or type <strong>/Awesome FAQ</strong>.', 'faq-and-answers'),
							link: { url: `${baseAdminUrl}post-new.php`, label: __('Open Editor', 'faq-and-answers') }
						},
						{
							num: 2,
							title: __('Add FAQs', 'faq-and-answers'),
							body: __('Add questions and answers directly inside the block settings, or start from a template in the Template Library.', 'faq-and-answers')
						},
						{
							num: 3,
							title: __('Style Accordions', 'faq-and-answers'),
							body: __('Adjust layouts, colors, custom icons, and typography under block settings in the sidebar.', 'faq-and-answers')
						},
						{
							num: 4,
							title: __('Publish', 'faq-and-answers'),
							body: __('Hit the <strong>Publish</strong> button when your FAQ section is ready.', 'faq-and-answers')
						}
					]
				},
				{
					key: 'shortcode',
					label: __('Shortcode', 'faq-and-answers'),
					icon: shortcodeTabIcon,
					steps: [
						{
							num: 1,
							title: __('Create a FAQ CPT', 'faq-and-answers'),
							body: __('Go to <strong>Awesome FAQ -> Add New</strong> to create and save a new FAQ post.', 'faq-and-answers'),
							link: { url: `${baseAdminUrl}post-new.php?post_type=faq_cpt`, label: __('Add FAQ CPT', 'faq-and-answers') }
						},
						{
							num: 2,
							title: __('Copy Shortcode', 'faq-and-answers'),
							body: __('Go to the <strong>Awesome FAQ</strong> list page and copy the generated shortcode e.g., <code>[faq id="123"]</code>.', 'faq-and-answers'),
							link: { url: `${baseAdminUrl}edit.php?post_type=faq_cpt`, label: __('View Shortcodes', 'faq-and-answers') }
						},
						{
							num: 3,
							title: __('Paste Shortcode', 'faq-and-answers'),
							body: __('Paste your copied shortcode into any page, post, or widget text area.', 'faq-and-answers')
						},
						{
							num: 4,
							title: __('Save Page', 'faq-and-answers'),
							body: __('Save or update the page to see the interactive accordion FAQ load on the frontend.', 'faq-and-answers')
						}
					]
				},
				{
					key: 'elementor',
					label: __('Elementor', 'faq-and-answers'),
					icon: elementorTabIcon,
					steps: [
						{
							num: 1,
							title: __('Copy Shortcode', 'faq-and-answers'),
							body: __('Create and configure your FAQ, then copy the shortcode <code>[faq id="123"]</code> from the list.', 'faq-and-answers')
						},
						{
							num: 2,
							title: __('Open Elementor', 'faq-and-answers'),
							body: __('Open any page or post with the Elementor Editor.', 'faq-and-answers')
						},
						{
							num: 3,
							title: __('Add Shortcode Widget', 'faq-and-answers'),
							body: __('Search for the <strong>Shortcode</strong> widget in the Elementor panel and drag it to your section.', 'faq-and-answers')
						},
						{
							num: 4,
							title: __('Paste and Save', 'faq-and-answers'),
							body: __('Paste your FAQ shortcode into the widget settings and save the page.', 'faq-and-answers')
						}
					]
				}
			]
		},

		changelogs: [
			{
				version: "2.5.11 – 2026-12-24",
				type: 'fix',
				list: [
					"<strong>Security:</strong> An FAQ answer saved as a list instead of text could run a script on the page (stored XSS, Contributor role and above). Such an answer is now left empty.",
					"<strong>Security:</strong> FAQ block markup typed into a Custom HTML block could run a script on the page (stored XSS, Contributor role and above). Only FAQs printed by the plugin itself are shown as they are; any other is cleaned first.",
					"<strong>Security:</strong> Online templates and their categories are sanitized as soon as they arrive from the template server, before they are cached or shown, and their Preview links open only demo.bplugins.com or templates.bplugins.com.",
					"<strong>Security:</strong> A color, size or icon of a block could change the look of the whole page or load a file from another site, on the page and in the editor (Contributor role and above). Such values are now ignored; colors and icons that are saved normally look the same.",
					"<strong>Improve:</strong> On the Demos page, the name of every demo of Awesome FAQ Pro ends with \"(Pro)\".",
					"<strong>Improve:</strong> Removed styles and translation strings the plugin no longer uses.",
					"<strong>Fix:</strong> The Getting Started steps no longer mention importing existing FAQ items, which this plugin does not offer; they point to the Template Library instead.",
					"<strong>Improve:</strong> Removed unused Pro styles, and the Upgrade links of the dashboard no longer show a padlock or a crown.",
					"<strong>Improve:</strong> The shortcode tooltip and the CSS animations of the dashboard and the editor have names of their own (afaq…), so they cannot clash with another plugin or theme.",
					"<strong>Improve:</strong> Updated the Immer library to version 11.2.26.",
					"<strong>Improve:</strong> The readme says when images of an online template stay on the bPlugins servers, and which code each older release was built from.",
					"<strong>Improve:</strong> Updated the icons of the icon picker to Font Awesome Free 7.3.1, Bootstrap Icons 1.13.2 and Lucide 1.96.0, and added 147 new ones. FAQs already saved keep the icons they have.",
					"<strong>Improve:</strong> The FAQ layouts have CSS classes of their own (afaq-…), so a theme or another plugin cannot restyle them by accident. The old classes (faq-item, faq-question…) are still there, so your own CSS keeps working.",
					"<strong>Fix:</strong> A Template Library search with &amp; or # in it finds the right templates.",
					"<strong>Fix:</strong> Two templates without a demo page no longer show a Live Preview link that led to a \"not found\" page.",
					"<strong>Fix:</strong> FAQ posts are no longer offered in Appearance &gt; Menus, where their links led to a \"not found\" page.",
					"<strong>Fix:</strong> With Google Fonts on, the default font no longer sends a request that Google rejects.",
					"<strong>Fix:</strong> The Pricing page no longer mentions prorated billing or downgrading; every plan is a lifetime license.",
					"<strong>Improve:</strong> Removed code that was never used, an invalid piece of CSS and two editor console warnings.",
					"<strong>Fix:</strong> An FAQ opened right after the page loads, or closed and quickly opened again, no longer stays empty.",
					"<strong>Fix:</strong> The block works in Appearance > Widgets, where it showed an error.",
					"<strong>Fix:</strong> One FAQ block with unreadable data no longer stops the other FAQs on the page.",
					"<strong>Fix:</strong> The Our Plugins page opens on WordPress 6.5.",
					"<strong>Fix:</strong> A Template Library search with more than one word finds templates, and a failed import says so.",
					"<strong>Improve:</strong> Questions can be opened with the keyboard and are read as buttons by screen readers.",
					"<strong>Improve:</strong> The dashboard uses the shared bpl-tools pages, and the Welcome page no longer lists the features of Awesome FAQ Pro.",
					"<strong>Improve:</strong> Updated the shared bpl-tools components to version 3.1.2."
				]
			},
			{
				version: "2.5.10 – 2026-12-19",
				type: 'fix',
				list: [
					"<strong>Fix:</strong> In the block settings, the FAQ items of Theme One are named by their question instead of all showing \"General\".",
					"<strong>Fix:</strong> The Blocks page no longer shows \"Activate All\" and \"Deactivate All\" while there is no block to switch; the buttons changed nothing.",
					"<strong>Fix:</strong> The dashboard menu, the Welcome page labels and the Getting Started tabs can be translated.",
					"<strong>Fix:</strong> The shortcode's \"Copy To Clipboard\" tooltip is set as plain text.",
					"<strong>Improve:</strong> The FAQ Schema setting says that a page gets one FAQ schema: when several FAQ blocks on a page have it on, only the first one is used.",
					"<strong>Improve:</strong> The Awesome FAQ Pro feature list describes the FAQ Image Block as a separate block, since Theme Four of this plugin already shows images next to answers.",
					"<strong>Improve:</strong> The readme names the Lucide version the icon picker uses.",
					"<strong>Improve:</strong> The \"Our Plugins\" page of the dashboard lists all bPlugins plugins.",
					"<strong>Improve:</strong> Updated the shared bpl-tools components to version 3.1.1."
				]
			},
			{
				version: "2.5.9 – 2026-12-17",
				type: 'fix',
				list: [
					"<strong>Security:</strong> An answer or an old FAQ's custom field that contained HTML written as entities could run a script on the page (stored XSS, Author role and above). Answers now reach the page exactly as they were saved.",
					"<strong>Fix:</strong> A template imported from the Template Library is sanitized on the server before it is inserted: its HTML and block settings are filtered, while its text, layout and SVG icons stay the same.",
					"<strong>Fix:</strong> Template Library favorites and the Blocks page settings are sanitized before they are read.",
					"<strong>Fix:</strong> Importing template images no longer loads a WordPress admin file itself.",
					"<strong>Fix:</strong> The \"Get more with Awesome FAQ Pro\" card lists only what Awesome FAQ Pro adds; FAQ Schema is part of this free plugin.",
					"<strong>Fix:</strong> The Template Library and its 30 templates are listed as part of this free plugin; the Welcome, Pricing and Feature Comparison pages show the 70+ templates of Awesome FAQ Pro as more templates, not as the library itself.",
					"<strong>Fix:</strong> The plugin's CSS animations have their own names (afaq…), so they can no longer clash with a theme's or another plugin's animation of the same name. An unused \"slideIn\" animation was removed.",
					"<strong>Fix:</strong> No PHP notice is logged when build/block.json is missing (an incomplete upload); the block is simply not registered until the file is back.",
					"<strong>Fix:</strong> An online template without a thumbnail on the bPlugins template hosts shows a placeholder in the Template Library instead of a live preview, so browsing the library never loads images from any other host.",
					"<strong>Fix:</strong> The Awesome FAQ block is always available. A site where an older version had saved it as switched off showed it as On on the Blocks page while every FAQ block was unsupported.",
					"<strong>Fix:</strong> FAQ posts no longer appear in the site's search results, where their links led to a \"not found\" page. FAQs shown with the block or the shortcode are not affected.",
					"<strong>Fix:</strong> The Feature Comparison and Pricing pages show the full feature names, and the names can be translated.",
					"<strong>Fix:</strong> The dashboard changelog matches this readme (2.5.3 date and 2.4.0 entries).",
					"<strong>Fix:</strong> The FAQ list says \"No FAQs found.\" when it is empty, instead of a message about a shortcode, and the \"Add New\" label no longer ends with a space.",
					"<strong>Fix:</strong> The Troubleshooting template no longer says Google FAQ rich results can appear after a few weeks; it says Google stopped showing them in May 2026, as this readme does. FAQs already inserted from the template are not changed.",
					"<strong>Fix:</strong> The readme no longer says FAQs can be given categories; categories are part of Awesome FAQ Pro.",
					"<strong>Fix:</strong> When the images of an online template are imported, the request names only the plugin and its version, no longer the site address.",
					"<strong>Fix:</strong> The Connect screen of the Template Library lists exactly what is sent. It no longer mentions usage tracking, which this plugin does not have.",
					"<strong>Improve:</strong> Removed category settings that none of the seven themes of this plugin used or showed. Saved FAQs are not changed.",
					"<strong>Update:</strong> React Router 7.18.8 and Immer 11.2.15.",
				]
			},
			{
				version: "2.5.8 – 2026-12-13",
				type: 'fix',
				list: [
					"<strong>Fix:</strong> The Pricing and Feature Comparison pages show plan data that ships with the plugin; they no longer request anything from api.bplugins.com.",
					"<strong>Fix:</strong> The \"Our Plugins\" page only links to WordPress's own plugin screens; it no longer installs or activates plugins itself.",
					"<strong>Fix:</strong> The FAQ list and the FAQ editor show the shortcode as [faq id=…] again, the same as Awesome FAQ Pro and versions before 2.5.7. [afaq id=…], shown by 2.5.7, keeps working.",
					"<strong>Fix:</strong> The Docs and Demo links of the Awesome FAQ block on the Blocks page open working pages again.",
					"<strong>Fix:</strong> The \"Upgrade to Pro\" link in the block settings opens the right page when WordPress is installed in a subdirectory, and for Editors and Authors.",
					"<strong>Fix:</strong> The Feature Comparison, Pricing and Welcome pages list multi-column layouts, colour/icon/typography controls and FAQ Schema as free features, and no longer show Pro features as free.",
					"<strong>Fix:</strong> The Template Library accepts only its own categories, page sizes and page numbers, keyword searches are no longer cached, and a saved Favorites list keeps at most 500 templates per type, so requests cannot fill the database.",
					"<strong>Fix:</strong> The editor, the FAQ list and the dashboard no longer stop with a PHP error when a file in build/ is missing or only partly written.",
					"<strong>Fix:</strong> Images imported with a template are checked by their real file type, not only by their file name, before they are added to the Media Library.",
					"<strong>Fix:</strong> Template Library thumbnails of online templates are shown only from bPlugins' own template hosts.",
					"<strong>Fix:</strong> When the plugin is deleted, Awesome FAQ Pro is looked for in the plugins folder WordPress reports, so a moved wp-content folder is handled.",
					"<strong>Fix:</strong> When the plugin is deleted with \"Delete plugin data\" on, the FAQs and settings are kept while Awesome FAQ Pro is installed, also when Pro is switched off, because Pro uses the same FAQs.",
					"<strong>Improve:</strong> The block settings card and the Feature Comparison page name Awesome FAQ Pro in plain words, without a \"PRO\" or \"Pro only\" label.",
					"<strong>Improve:</strong> The Demos page lists the demos of Awesome FAQ Pro under their own heading, after the demos of this plugin.",
					"<strong>Improve:</strong> Updated the shared bpl-tools components to version 2.3.0.",
					"<strong>Update:</strong> React Router 7.18.7 and Immer 10.2.0, the newest releases of the versions the plugin uses. React Router again uses its own cookie 1.x library in the build.",
					"<strong>Improve:</strong> In the block editor, the shared spacing classes (.mt10, .gap0 …) apply only inside this plugin's own settings panels, and the shortcode box uses afaq-prefixed classes, so they cannot restyle other plugins' elements.",
					"<strong>Improve:</strong> Removed leftover names and a dependency the plugin did not use; the release scripts also run on Windows."
				]
			},
			{
				version: "2.5.7 – 2026-12-09",
				type: 'fix',
				list: [
					"<strong>Fix:</strong> Every feature included in this plugin now works without a license.",
					"<strong>Fix:</strong> The FAQ post type is no longer locked to a single block - add headings, images, columns and other core blocks around the FAQ.",
					"<strong>Fix:</strong> FAQ schema now includes every question instead of the first four.",
					"<strong>Fix:</strong> The Column setting (Layout Design panel) is now available in this plugin; it was shown as a Premium setting.",
					"<strong>Fix:</strong> The templates included with the plugin are always available in the Template Library. Online templates from templates.bplugins.com load only after an administrator connects them; sites that had switched on online templates stay connected.",
					"<strong>Fix:</strong> Google Fonts are off by default. Turn them on with the \"Load Google Fonts\" switch in Settings.",
					"<strong>Fix:</strong> FAQs made with the old FAQ editor are filtered for safe HTML before they are shown.",
					"<strong>New:</strong> Settings option to delete all FAQs and plugin settings when the plugin is deleted (off by default).",
					"<strong>Improve:</strong> Sample images and template thumbnails are bundled with the plugin instead of loaded from a remote site.",
					"<strong>Improve:</strong> Favorite templates are saved for each user.",
					"<strong>Improve:</strong> Removed the usage-tracking opt-in SDK. The plugin no longer shows an opt-in screen or redirects after activation, and sends no usage data.",
					"<strong>Improve:</strong> Removed the Black Friday deal page, the promo banner and the All Product FAQs preview menu item.",
					"<strong>Improve:</strong> The block's editor styles apply only to the FAQ block; other blocks in the editor are no longer changed.",
					"<strong>Improve:</strong> The \"Get more with Awesome FAQ Pro\" card in the block settings can be hidden.",
					"<strong>Improve:</strong> The block settings, the dashboard's how-to steps and the icon picker can now be translated, and the dashboard uses the WordPress admin font instead of Google Fonts."
				]
			},
			{
				version: "2.5.5 – 2026-11-25",
				type: 'New',
				list: [
					"<strong>Note:</strong> Items marked (Pro) are part of Awesome FAQ Pro, a separate plugin; they are not included in this plugin.",
					"<strong>New:</strong> Global Product FAQs (Pro) - write a product FAQ once under Awesome FAQ › All Product FAQs and show it on all WooCommerce products, a category, a tag or selected products.",
					"<strong>New:</strong> Tabbed FAQ block (Pro) - FAQs grouped under tabs, one panel per topic, with one to five columns and three designs.",
					"<strong>New:</strong> Interactive FAQ block (Pro) - fourteen interactive FAQ section patterns, available from the block toolbar, the Pattern switch and the Template Library.",
					"<strong>New:</strong> Ask AI block themes (Pro) - Classic, Spotlight and Nebula designs, plus new Ask AI templates in the Template Library.",
					"<strong>New:</strong> Video Tutorial link in the Ask AI dashboard sidebar (Pro).",
					"<strong>New:</strong> All Product FAQs menu item on the free version, with a preview of the Pro feature.",
					"<strong>Improve:</strong> More ready-made templates and patterns in the Template Library."
				]
			},
			{
				version: "2.5.4 – 2026-11-17",
				type: 'New',
				list: [
					"<strong>New:</strong> Discount Promo Banner in Dashboard.",
					"<strong>Update:</strong> SDK.",
				]
			},
			{
				version: "2.5.3 – 2026-10-12",
				type: 'New',
				list: [
					"<strong>New:</strong> Duplicate action on the Awesome FAQ list - copy any FAQ, with its design, settings and terms, into a new draft in one click.",
					"<strong>Improve:</strong> Template Library cards now show a real preview of each template's design instead of a generic wireframe.",
					"<strong>Improve:</strong> Template Library thumbnails converted to WebP for faster loading."
			]
			},
			{
				version: "2.5.2 – 2026-09-26",
				type: 'fix',
				list: [
					"<strong>Note:</strong> Items marked (Pro) are part of Awesome FAQ Pro, a separate plugin; they are not included in this plugin.",
					"<strong>Fix:</strong> javascript line length and improve plugin performance.",
					"<strong>Fix:</strong> Fixed AI function is invoked indirectly (Pro)"
				]
			},
			{
				version: "2.5.1 – 2026-09-22",
				type: 'fix',
				list: [
					"<strong>Fix:</strong> Shortcode attributes issue",
					"<strong>Fix:</strong> javascript line length"
				]
			},
			{
				version: "2.5.0 – 2026-09-20",
				type: 'new',
				list: [
					"<strong>Note:</strong> Items marked (Pro) are part of Awesome FAQ Pro, a separate plugin; they are not included in this plugin.",
					"<strong>New:</strong> FAQ Form Block (Pro) - Allow visitors to submit questions directly from the front end with custom form fields and submission management.",
					"<strong>New:</strong> FAQ Sidebar Tab Block (Pro) - Vertical sidebar navigation with tabbed FAQ categories and smooth seamless switching.",
					"<strong>New:</strong> FAQ Post (Pro) - Display FAQs from WordPress posts or custom post types.",
					"<strong>New:</strong> FAQ Image Block (Pro) - Display FAQs with images and media.",
					"<strong>New:</strong> Template Library with ready-made FAQ pages."
				]
			},
			{
				version: "2.4.0 – 2026-08-19",
				type: 'new',
				list: [
					"<strong>Note:</strong> Items marked (Pro) are part of Awesome FAQ Pro, a separate plugin; they are not included in this plugin.",
					"<strong>New:</strong> Ask AI Block (Pro) - Interactive AI answer assistant that answers visitor questions instantly using your FAQ content, complete with source citations and user feedback.",
					"<strong>New:</strong> Bento FAQ Block (Pro) - Modern asymmetric bento grid layout for FAQ cards with interactive focused modal previews, custom card sizing, and scroll animations.",
					"<strong>New:</strong> Nested FAQ Block (Pro) - Multi-level accordion structure allowing sub-questions and multi-tier Q&A hierarchy with separate parent/child design controls.",
					"<strong>New:</strong> Ask AI Dashboard (Pro) - Centralized admin dashboard for managing AI provider settings, custom system prompts, real-time query logs, token usage, and visitor feedback analytics.",
					"<strong>Improve:</strong> Advanced IP rate limiting, abuse protection, and custom fallback support link options for Ask AI interactions (Pro)."
				]
			},
			{
				version: "2.3.0 – 2026-06-21",
				type: 'new',
				list: [
					"<strong>Note:</strong> Items marked (Pro) are part of Awesome FAQ Pro, a separate plugin; they are not included in this plugin.",
					"<strong>New:</strong> WooCommerce Product FAQ Integration (Pro) with flexible placement (Product Tab vs. Below Summary)",
					"<strong>New:</strong> AI-Powered WooCommerce FAQ Builder (Pro, using OpenAI, Anthropic, or native WordPress 7.0 Connectors API).",
					"<strong>New:</strong> WooCommerce Settings Panel (Pro) for global AI provider selection, API key configuration, and default display options.",
					"<strong>New:</strong> AI-Powered Gutenberg FAQ Builder (Pro) allowing users to generate Q&A content and dynamically customize layout designs, colors, and backgrounds using custom prompts.",
					"<strong>Improve:</strong> Auto-retries and exponential backoffs for AI client requests to ensure stable connections (Pro).",
				]
			},
			{
				version: "2.2.0 – 2026-04-25",
				type: 'new',
				list: [
					"<strong>Note:</strong> Items marked (Pro) are part of Awesome FAQ Pro, a separate plugin; they are not included in this plugin.",
					"<strong>New:</strong> AI-powered answer generation for FAQs (Pro).",
					"<strong>New:</strong> Analytics dashboard to track user interactions and popular questions (Pro).",
					"<strong>New:</strong> Advanced Classic Editor Support (Pro).",
					"<strong>New:</strong> One premium theme (Pro)."
				]
			},
			{
				version: "2.1.0 – 2026-04-04",
				type: 'new',
				list: [
					"<strong>New:</strong> Add new two theme."
				],
			},
			{
				version: "2.0.5 – 2026-03-03",
				type: 'new',
				list: [
					"<strong>New:</strong> Add New Dashboard"
				],
			},
			{
				version: "2.0.4 – 2026-01-18",
				type: 'update',
				list: [
					"<strong>New:</strong> Add FAQ Schema (JSON-LD)"
				],
			},
			{
				version: "2.0.3 – 2025-12-23",
				type: 'new',
				list: [
					"<strong>New:</strong> Add new template."
				],
			},
			{
				version: "2.0.2 – 2025-12-03",
				type: 'improve',
				list: [
					"<strong>Improvement:</strong> Reduced PHP code."
				],
			},
			{
				version: "2.0.1 – 2025-12-01",
				type: 'fix',
				list: [
					"<strong>Fix:</strong> Add new template & smooth open/close animations. Performance & bug fixes."
				],
			},
			{
				version: "2.0.0 – 2025-11-24",
				type: 'update',
				list: [
					"<strong>Update:</strong> Updated with new a lot of features and major updates of the plugin."
				],
			},
			{
				version: "1.1.2 – 2024-12-12",
				type: 'fix',
				list: [
					"<strong>Fix:</strong> Security Issue"
				],
			},
			{
				version: "1.1",
				type: 'fix',
				list: [
					"<strong>Fix:</strong> Fix issue and make compatible with WordPress 5.5 Version",
					"<strong>Fix:</strong> Fix other php warning",
					"<strong>New:</strong> Add Shortcode on Add New FAQ page"
				],
			},
			{
				version: "1.0",
				type: 'new',
				list: [
					"<strong>New:</strong> Initial Release"
				],
			},
		],
		changelogsLimit: 6,
		changelogsReadMoreLabel: __('View More Changelogs', 'faq-and-answers'),
	};
};

const listIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<line x1="8" y1="6" x2="21" y2="6"></line>
		<line x1="8" y1="12" x2="21" y2="12"></line>
		<line x1="8" y1="18" x2="21" y2="18"></line>
		<line x1="3" y1="6" x2="3.01" y2="6"></line>
		<line x1="3" y1="12" x2="3.01" y2="12"></line>
		<line x1="3" y1="18" x2="3.01" y2="18"></line>
	</svg>
);

const bubbleIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
	</svg>
);

const accordionIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
		<line x1="9" y1="9" x2="15" y2="9"></line>
		<line x1="9" y1="13" x2="15" y2="13"></line>
		<line x1="9" y1="17" x2="15" y2="17"></line>
	</svg>
);

const accordionListIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d="M4 6h16M4 12h16M4 18h16" />
	</svg>
);

const helpIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<circle cx="12" cy="12" r="10"></circle>
		<path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path>
		<line x1="12" y1="17" x2="12.01" y2="17"></line>
	</svg>
);

const gridIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="7" height="7"></rect>
		<rect x="14" y="3" width="7" height="7"></rect>
		<rect x="14" y="14" width="7" height="7"></rect>
		<rect x="3" y="14" width="7" height="7"></rect>
	</svg>
);

const columnsIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
		<line x1="12" y1="3" x2="12" y2="21"></line>
	</svg>
);

const folderIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
	</svg>
);

const searchIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<circle cx="11" cy="11" r="8"></circle>
		<line x1="21" y1="21" x2="16.65" y2="16.65"></line>
	</svg>
);

const layoutIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
		<line x1="3" y1="9" x2="21" y2="9"></line>
		<line x1="9" y1="21" x2="9" y2="9"></line>
	</svg>
);

const splitIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
		<line x1="9" y1="3" x2="9" y2="21"></line>
	</svg>
);

const checklistIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
		<polyline points="9 11 12 14 22 4"></polyline>
		<path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
	</svg>
);

/**
 * Demos page. The first seven are the themes this plugin contains (themeOptions
 * in src/utils/options.js). The ones marked `pro: true` show themes and blocks
 * of the separate Awesome FAQ Pro plugin; the Demos page lists them under their
 * own heading, so none of them reads as part of this plugin.
 */
export const demoInfo = {
	allInOneLabel: __('See All Demos', 'faq-and-answers'),
	allInOneLink: 'https://demo.bplugins.com/demo/all-demos-in-one-place/',
	demos: [
		{
			icon: listIcon,
			title: __('Default', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-default/',
		},
		{
			icon: bubbleIcon,
			title: __('Theme One', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-one/',
		},
		{
			icon: accordionIcon,
			title: __('Theme Two', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-two/',
		},
		{
			icon: accordionListIcon,
			title: __('Theme Three', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-three/',
		},
		{
			icon: helpIcon,
			title: __('Theme Four', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-four/',
		},
		{
			icon: gridIcon,
			title: __('Multi-Column Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-multi-column-theme/',
		},
		{
			icon: columnsIcon,
			title: __('Vertical Tabs Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-vertical/',
		},
		{
			icon: folderIcon,
			title: __('Category wise Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-five/',
			pro: true,
		},
		{
			icon: searchIcon,
			title: __('Minimalist Search Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-six/',
			pro: true,
		},
		{
			icon: layoutIcon,
			title: __('Hero Category & Search Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-seven/',
			pro: true,
		},
		{
			icon: splitIcon,
			title: __('Side-by-Side Preview Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-side-by-side-preview-theme/',
			pro: true,
		},
		{
			icon: checklistIcon,
			title: __('Badge List Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-badge-list-theme/',
			pro: true,
		},
		{
			icon: columnsIcon,
			title: __('WooCommerce FAQ Tabs Theme', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/product/pro-gaming-microphone/',
			pro: true,
		},
		{
			icon: accordionIcon,
			title: __('WooCommerce FAQ Tabs Open Style', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/product/wireless-gaming-headset-with-premium-rgb-audio-design/',
			pro: true,
		},
		{
			icon: accordionIcon,
			title: __('Nested FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-nested-faq/',
			pro: true,
		},
		{
			icon: layoutIcon,
			title: __('Bento FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-bento-faq/',
			pro: true,
		},
		{
			icon: checklistIcon,
			title: __('Ask AI FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-ask-ai/',
			pro: true,
		},
		{
			icon: splitIcon,
			title: __('Sidebar FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-sidebar-post-tab/',
			pro: true,
		},
		{
			icon: checklistIcon,
			title: __('Post FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-post-faq/',
			pro: true,
		},
		{
			icon: checklistIcon,
			title: __('FAQ Form', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-form-faq/',
			pro: true,
		},
		{
			icon: checklistIcon,
			title: __('Sidebar Post Tab- Two', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-sidebar-post-tab-two/',
			pro: true,
		},
		{
			icon: checklistIcon,
			title: __('Image FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-image-faq/',
			pro: true,
		},
		{
			icon: gridIcon,
			title: __('Image FAQ - Two', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-image-faq-two/',
			pro: true,
		},
		{
			icon: gridIcon,
			title: __('Interactive FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-interactive-faq/',
			pro: true,
		},
		{
			icon: gridIcon,
			title: __('Tabbed FAQ', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-tabbed-faq/',
			pro: true,
		},
		{
			icon: gridIcon,
			title: __('Tabbed FAQ One', 'faq-and-answers'),
			url: 'https://demo.bplugins.com/demo/faq-and-answers-tabbed-faq-one/',
			pro: true,
		}
	]
};

export const pricingInfo = {
	pluginId: 21319,
	planId: 35584,
	licenses: [
		1,
		3,
		null
	],
	button: {
		label: __('Buy Now ➜', 'faq-and-answers')
	},
	featured: {
		selected: 3, // choose from licenses item
	},
	// The shared pricing page's own texts speak of downgrading and prorated
	// billing; every plan here is a lifetime license with one payment.
	hero: {
		description: __('Same powerful features on every plan — just choose how many sites you need. One payment, lifetime license.', 'faq-and-answers')
	},
	faqs: [
		{
			q: __('Can I upgrade my plan later?', 'faq-and-answers'),
			a: __('Yes. You can move to a license for more sites at any time from your account.', 'faq-and-answers')
		},
		{
			q: __('Will I receive updates if I purchase a lifetime license?', 'faq-and-answers'),
			a: __('Yes. A lifetime license includes lifetime updates and never expires, so there are no renewal fees.', 'faq-and-answers')
		},
		{
			q: __('Do you offer refunds?', 'faq-and-answers'),
			a: __('Yes. Every plan has a 14-day money-back guarantee.', 'faq-and-answers')
		}
	]
};
/**
 * Features of this free plugin. Pro lists them too, so the Feature Comparison
 * shows them as included in both plans. Multi-column (Column setting), the
 * colour/icon/typography panels and FAQ Schema are free, so they belong here.
 */
const freeFeatures = [
	{ title: __('7 FAQ Themes', 'faq-and-answers') },
	{ title: __('Fully Responsive FAQ Layouts', 'faq-and-answers') },
	{ title: __('Two-Column & Horizontal FAQs', 'faq-and-answers') },
	{ title: __('Multi-Column FAQ Layouts', 'faq-and-answers') },
	{ title: __('Color, Icon & Typography Controls', 'faq-and-answers') },
	{ title: __('FAQ Schema for Search Engines', 'faq-and-answers') },
	{ title: __('FAQ Template Library with 30 Templates', 'faq-and-answers') },
	{ title: __('Gutenberg Block Support', 'faq-and-answers') },
	{ title: __('ShortCode to use FAQ Anywhere', 'faq-and-answers') },
	{ title: __('Smooth FAQ Animations', 'faq-and-answers') },
	{ title: __('Fast & Lightweight Performance', 'faq-and-answers') },
];

/**
 * Plan data for the Pricing and Feature Comparison pages, bundled so the
 * dashboard requests nothing from api.bplugins.com. A copy of
 * https://api.bplugins.com/wp-json/bpl/v1/products/21319 (12 Dec 2026) with only
 * what the pages read. Refresh it when the plans or prices change; the checkout
 * always shows the real price.
 */
export const productInfo = {
	id: '21319',
	plans: [
		{
			id: '35583',
			name: 'free',
			title: 'Free',
			description: null,
			features: freeFeatures,
		},
		{
			id: '35584',
			name: 'pro',
			title: 'Pro',
			description: null,
			pricing: [
				{ licenses: 1, lifetime: 29 },
				{ licenses: 3, lifetime: 69 },
				{ licenses: null, lifetime: 199 },
			],
			features: [
				...freeFeatures,
				{ title: __('70+ More Premium FAQ Templates', 'faq-and-answers') },
				{ title: __('FAQ Categories & Filters', 'faq-and-answers') },
				{ title: __('Built-In FAQ Search', 'faq-and-answers') },
				{ title: __('Extra Layouts & Animations', 'faq-and-answers') },
				{ title: __('FAQ Analytics & User Interaction Tracking Dashboard', 'faq-and-answers') },
				{ title: __('WooCommerce Product FAQ Integration', 'faq-and-answers') },
				{ title: __('AI-Powered WooCommerce FAQ Generator', 'faq-and-answers') },
				{ title: __('AI Generate FAQ Builder – Generate Q&A and Designs for Support', 'faq-and-answers') },
				{ title: __('Bento FAQ – Modern bento layouts with interactive FAQ.', 'faq-and-answers') },
				{ title: __('Nested FAQ – Multi-level FAQ structure with parent-child questions', 'faq-and-answers') },
				{ title: __('Ask AI – AI answers from FAQ content with citations and visitor feedback', 'faq-and-answers') },
				{ title: __('Ask AI Dashboard – Manage AI settings, prompts, token usage and visitor feedback', 'faq-and-answers') },
			],
		},
	],
};

/**
 * The Settings page (bpl-tools Admin/Settings). Its Danger Zone toggle saves
 * through this action; see AFAQ_Options::saveUninstallOption().
 */
export const settingsInfo = {
	ajaxAction: 'afaq_save_uninstall_option',
	cleanupItems: [
		__('All FAQs (the Awesome FAQ post type) and their revisions', 'faq-and-answers'),
		__('Plugin settings: Google Fonts, Template Library connection and disabled blocks', 'faq-and-answers'),
		__('Favorite templates and cached template lists', 'faq-and-answers'),
	]
};
