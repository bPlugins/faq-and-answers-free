import { __ } from '@wordpress/i18n';

const slug = 'faq-and-answers';

const dashboardThumbnail = (
	<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 600' width='100%' height='100%' preserveAspectRatio='none' style={{ display: 'block', width: '100%', height: '100%' }} aria-hidden='true'>
		<defs>
			<linearGradient id='tBg' x1='0%' y1='0%' x2='100%' y2='100%'>
				<stop offset='0%' stopColor='#0B1340' />
				<stop offset='100%' stopColor='#1A0840' />
			</linearGradient>
			<linearGradient id='tAccent' x1='0%' y1='0%' x2='100%' y2='0%'>
				<stop offset='0%' stopColor='#4F8EF7' />
				<stop offset='100%' stopColor='#9C6CE8' />
			</linearGradient>
			<linearGradient id='tOpenRow' x1='0%' y1='0%' x2='100%' y2='0%'>
				<stop offset='0%' stopColor='#4F8EF7' stopOpacity='0.18' />
				<stop offset='100%' stopColor='#9C6CE8' stopOpacity='0.06' />
			</linearGradient>
			<linearGradient id='tBar1' x1='0%' y1='0%' x2='0%' y2='100%'>
				<stop offset='0%' stopColor='#4F8EF7' />
				<stop offset='100%' stopColor='#4F8EF7' stopOpacity='0.5' />
			</linearGradient>
		</defs>

		{/* ── Background ── */}
		<rect width='900' height='600' fill='url(#tBg)' />
		<circle cx='130' cy='130' r='220' fill='rgba(79,142,247,0.04)' />
		<circle cx='800' cy='500' r='260' fill='rgba(156,108,232,0.05)' />

		{/* ══════════════════════════════════
		    LEFT PANEL – branding + features
		    ══════════════════════════════════ */}

		{/* Plugin badge (mini) */}
		<rect x='52' y='52' width='44' height='28' rx='7' fill='white' opacity='0.92' />
		<path d='M62 80 L57 91 L72 80 Z' fill='white' opacity='0.92' />
		<text x='74' y='71' textAnchor='middle' fontFamily='Arial,sans-serif' fontWeight='900' fontSize='13' fill='#1e1b4b'>FAQ</text>

		{/* Title */}
		<text x='52' y='140' fontFamily='Arial,sans-serif' fontWeight='800' fontSize='40' fill='white'>Awesome FAQ</text>
		<text x='52' y='170' fontFamily='Arial,sans-serif' fontSize='15' fill='rgba(255,255,255,0.55)'>Modern · Responsive · Super Fast</text>
		<rect x='52' y='182' width='210' height='3' rx='2' fill='url(#tAccent)' />

		{/* Feature pills – row 1 */}
		<rect x='52' y='206' width='138' height='30' rx='15' fill='rgba(79,142,247,0.18)' stroke='#4F8EF7' strokeWidth='1' />
		<text x='121' y='225' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#7AADFF'>⚡ AI Powered</text>

		<rect x='200' y='206' width='148' height='30' rx='15' fill='rgba(156,108,232,0.18)' stroke='#9C6CE8' strokeWidth='1' />
		<text x='274' y='225' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#BEA0FF'>🛒 WooCommerce</text>

		{/* Feature pills – row 2 */}
		<rect x='52' y='248' width='126' height='30' rx='15' fill='rgba(0,188,212,0.18)' stroke='#00BCD4' strokeWidth='1' />
		<text x='115' y='267' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#4DD6E8'>📊 Analytics</text>

		<rect x='190' y='248' width='130' height='30' rx='15' fill='rgba(233,30,140,0.18)' stroke='#E91E8C' strokeWidth='1' />
		<text x='255' y='267' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#FF6EC7'>🔍 SEO Schema</text>

		{/* Feature pills – row 3 */}
		<rect x='52' y='290' width='118' height='30' rx='15' fill='rgba(76,175,80,0.18)' stroke='#4CAF50' strokeWidth='1' />
		<text x='111' y='309' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#7CDA80'>14 Themes</text>

		<rect x='182' y='290' width='140' height='30' rx='15' fill='rgba(255,152,0,0.18)' stroke='#FF9800' strokeWidth='1' />
		<text x='252' y='309' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#FFB74D'>Classic Editor</text>

		{/* Stats row */}
		<text x='52' y='378' fontFamily='Arial,sans-serif' fontWeight='800' fontSize='30' fill='white'>12+</text>
		<text x='52' y='398' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.5)'>Beautiful Themes</text>

		<line x1='148' y1='360' x2='148' y2='405' stroke='rgba(255,255,255,0.12)' strokeWidth='1' />

		<text x='162' y='378' fontFamily='Arial,sans-serif' fontWeight='800' fontSize='30' fill='white'>3</text>
		<text x='162' y='398' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.5)'>AI Providers</text>

		<line x1='230' y1='360' x2='230' y2='405' stroke='rgba(255,255,255,0.12)' strokeWidth='1' />

		<text x='244' y='378' fontFamily='Arial,sans-serif' fontWeight='800' fontSize='30' fill='white'>100%</text>
		<text x='244' y='398' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.5)'>Responsive</text>

		{/* Block + Shortcode tags */}
		<rect x='52' y='422' width='118' height='26' rx='7' fill='rgba(255,255,255,0.08)' />
		<text x='111' y='439' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='11' fontWeight='600' fill='rgba(255,255,255,0.75)'>Gutenberg Block</text>

		<rect x='180' y='422' width='90' height='26' rx='7' fill='rgba(255,255,255,0.08)' />
		<text x='225' y='439' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='11' fontWeight='600' fill='rgba(255,255,255,0.75)'>Shortcode</text>

		{/* Mini bar chart – analytics preview */}
		<text x='52' y='484' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.4)'>Analytics Dashboard</text>
		<rect x='52' y='494' width='16' height='42' rx='3' fill='url(#tBar1)' opacity='0.7' />
		<rect x='74' y='506' width='16' height='30' rx='3' fill='url(#tBar1)' opacity='0.55' />
		<rect x='96' y='498' width='16' height='38' rx='3' fill='url(#tBar1)' opacity='0.7' />
		<rect x='118' y='502' width='16' height='34' rx='3' fill='url(#tBar1)' opacity='0.6' />
		<rect x='140' y='490' width='16' height='46' rx='3' fill='url(#tBar1)' opacity='0.9' />
		<rect x='162' y='500' width='16' height='36' rx='3' fill='url(#tBar1)' opacity='0.65' />
		<line x1='52' y1='537' x2='350' y2='537' stroke='rgba(255,255,255,0.08)' strokeWidth='1' />

		{/* Vertical separator */}
		<line x1='390' y1='40' x2='390' y2='560' stroke='rgba(255,255,255,0.07)' strokeWidth='1' />

		{/* ══════════════════════════════════
		    RIGHT PANEL – FAQ UI mockup
		    ══════════════════════════════════ */}

		{/* Browser window card */}
		<rect x='418' y='40' width='448' height='520' rx='14' fill='rgba(255,255,255,0.04)' stroke='rgba(255,255,255,0.09)' strokeWidth='1' />

		{/* Browser top bar */}
		<rect x='418' y='40' width='448' height='42' rx='14' fill='rgba(255,255,255,0.07)' />
		<rect x='418' y='68' width='448' height='14' fill='rgba(255,255,255,0.07)' />
		<circle cx='444' cy='61' r='5.5' fill='#F44336' opacity='0.85' />
		<circle cx='462' cy='61' r='5.5' fill='#FF9800' opacity='0.85' />
		<circle cx='480' cy='61' r='5.5' fill='#4CAF50' opacity='0.85' />
		<rect x='500' y='52' width='240' height='18' rx='9' fill='rgba(255,255,255,0.08)' />
		<text x='620' y='65' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.35)'>yoursite.com/faq</text>

		{/* ── FAQ item 1 – OPEN ── */}
		<rect x='434' y='102' width='416' height='86' rx='10' fill='url(#tOpenRow)' stroke='rgba(79,142,247,0.3)' strokeWidth='1' />
		<rect x='434' y='102' width='4' height='86' rx='2' fill='url(#tAccent)' />
		<text x='452' y='124' fontFamily='Arial,sans-serif' fontWeight='700' fontSize='13' fill='white'>How do I add a FAQ block in Gutenberg?</text>
		{/* chevron down */}
		<path d='M824 118 L834 118 L829 128 Z' fill='#4F8EF7' />
		<rect x='452' y='134' width='290' height='7' rx='3' fill='rgba(255,255,255,0.28)' />
		<rect x='452' y='147' width='220' height='7' rx='3' fill='rgba(255,255,255,0.18)' />
		<rect x='452' y='160' width='160' height='7' rx='3' fill='rgba(255,255,255,0.12)' />

		{/* ── FAQ item 2 – closed, AI badge ── */}
		<rect x='434' y='200' width='416' height='44' rx='10' fill='rgba(255,255,255,0.03)' stroke='rgba(255,255,255,0.08)' strokeWidth='1' />
		<text x='452' y='226' fontFamily='Arial,sans-serif' fontWeight='600' fontSize='13' fill='rgba(255,255,255,0.72)'>Can I use AI to generate FAQs automatically?</text>
		<path d='M830 215 L830 229 L840 222 Z' fill='rgba(255,255,255,0.35)' />
		<rect x='728' y='214' width='56' height='18' rx='9' fill='rgba(79,142,247,0.28)' />
		<text x='756' y='226' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='10' fontWeight='700' fill='#7AADFF'>⚡ AI</text>

		{/* ── FAQ item 3 – closed, WC badge ── */}
		<rect x='434' y='256' width='416' height='44' rx='10' fill='rgba(255,255,255,0.03)' stroke='rgba(255,255,255,0.08)' strokeWidth='1' />
		<text x='452' y='282' fontFamily='Arial,sans-serif' fontWeight='600' fontSize='13' fill='rgba(255,255,255,0.72)'>Does it work with WooCommerce products?</text>
		<path d='M830 271 L830 285 L840 278 Z' fill='rgba(255,255,255,0.35)' />
		<rect x='710' y='270' width='76' height='18' rx='9' fill='rgba(156,108,232,0.28)' />
		<text x='748' y='282' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='10' fontWeight='700' fill='#BEA0FF'>WooCommerce</text>

		{/* ── FAQ item 4 – closed, Schema badge ── */}
		<rect x='434' y='312' width='416' height='44' rx='10' fill='rgba(255,255,255,0.03)' stroke='rgba(255,255,255,0.08)' strokeWidth='1' />
		<text x='452' y='338' fontFamily='Arial,sans-serif' fontWeight='600' fontSize='13' fill='rgba(255,255,255,0.72)'>Is JSON-LD FAQ Schema included for SEO?</text>
		<path d='M830 327 L830 341 L840 334 Z' fill='rgba(255,255,255,0.35)' />
		<rect x='722' y='326' width='64' height='18' rx='9' fill='rgba(233,30,140,0.28)' />
		<text x='754' y='338' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='10' fontWeight='700' fill='#FF6EC7'>Schema</text>

		{/* ── Theme swatches strip ── */}
		<text x='434' y='380' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.4)'>12 Beautiful Themes</text>
		<rect x='434' y='390' width='64' height='36' rx='7' fill='#4F8EF7' />
		<rect x='434' y='394' width='64' height='7' rx='3' fill='rgba(255,255,255,0.45)' />
		<rect x='434' y='406' width='46' height='6' rx='3' fill='rgba(255,255,255,0.25)' />
		<rect x='506' y='390' width='64' height='36' rx='7' fill='#E91E8C' />
		<rect x='506' y='394' width='64' height='7' rx='3' fill='rgba(255,255,255,0.45)' />
		<rect x='506' y='406' width='46' height='6' rx='3' fill='rgba(255,255,255,0.25)' />
		<rect x='578' y='390' width='64' height='36' rx='7' fill='#00BCD4' />
		<rect x='578' y='394' width='64' height='7' rx='3' fill='rgba(255,255,255,0.45)' />
		<rect x='578' y='406' width='46' height='6' rx='3' fill='rgba(255,255,255,0.25)' />
		<rect x='650' y='390' width='64' height='36' rx='7' fill='#4CAF50' />
		<rect x='650' y='394' width='64' height='7' rx='3' fill='rgba(255,255,255,0.45)' />
		<rect x='650' y='406' width='46' height='6' rx='3' fill='rgba(255,255,255,0.25)' />
		<rect x='722' y='390' width='64' height='36' rx='7' fill='#FF9800' />
		<rect x='722' y='394' width='64' height='7' rx='3' fill='rgba(255,255,255,0.45)' />
		<rect x='722' y='406' width='46' height='6' rx='3' fill='rgba(255,255,255,0.25)' />
		<rect x='794' y='390' width='56' height='36' rx='7' fill='#9C6CE8' />
		<rect x='794' y='394' width='56' height='7' rx='3' fill='rgba(255,255,255,0.45)' />
		<rect x='794' y='406' width='40' height='6' rx='3' fill='rgba(255,255,255,0.25)' />

		{/* ── AI provider row ── */}
		<rect x='434' y='442' width='200' height='44' rx='9' fill='rgba(79,142,247,0.12)' stroke='rgba(79,142,247,0.3)' strokeWidth='1' />
		<text x='534' y='461' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#7AADFF'>⚡ AI-Powered FAQs</text>
		<text x='534' y='477' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='10' fill='rgba(122,173,255,0.65)'>OpenAI · Anthropic · Groq</text>

		<rect x='646' y='442' width='218' height='44' rx='9' fill='rgba(0,188,212,0.12)' stroke='rgba(0,188,212,0.3)' strokeWidth='1' />
		<text x='755' y='461' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='12' fontWeight='700' fill='#4DD6E8'>📊 Analytics Tracking</text>
		<text x='755' y='477' textAnchor='middle' fontFamily='Arial,sans-serif' fontSize='10' fill='rgba(77,214,232,0.65)'>User interactions · Popular Q&amp;A</text>

		{/* ── Bottom info bar ── */}
		<rect x='434' y='500' width='416' height='44' rx='9' fill='rgba(255,255,255,0.04)' stroke='rgba(255,255,255,0.07)' strokeWidth='1' />
		<text x='490' y='524' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.5)'>✅ Gutenberg Block</text>
		<text x='618' y='524' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.5)'>✅ Shortcode</text>
		<text x='718' y='524' fontFamily='Arial,sans-serif' fontSize='11' fill='rgba(255,255,255,0.5)'>✅ Classic Editor</text>
	</svg>
);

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
		googleFonts = false,
		deleteDataOnUninstall = false,
		settingsNonce = ''
	} = info;

	const baseAdminUrl = adminUrl ? (adminUrl.endsWith('/') ? adminUrl : `${adminUrl}/`) : '/wp-admin/';


	return {
		name: 'Awesome FAQ',
		displayName: `Awesome FAQ - Modern Accordion, Tabs,Responsive & Super Fast FAQ Builder.`,
		description:
			"Create a clean, professional Frequently Asked Questions (FAQ) section on your WordPress website or blog — easily and beautifully! With FAQ and Answer , you can add interactive question–answer sections anywhere on your site using Gutenberg blocks or shortcodes. Help your visitors find quick answers, reduce support requests, and improve overall user experience.",
		slug,
		version,
		displayOurPlugins: true,
		media: {
			// Shipped with the plugin (assets/images/promo-icon.svg); the URL comes from PHP.
			logo,
			banner: '',
			thumbnail: dashboardThumbnail,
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
		startButton: {
			label: "Start Now",
			url: `${baseAdminUrl}post-new.php?post_type=faq_cpt`,
		},
	};
};


export const welcomeInfo = (adminUrl) => {
	const baseAdminUrl = adminUrl ? (adminUrl.endsWith('/') ? adminUrl : `${adminUrl}/`) : '/wp-admin/';
	return {
		keywords: ['Accordion', 'Tabs', 'Gutenberg Block', 'Shortcode', 'AI Generator', 'WooCommerce FAQ'],
		keywordsLabel: 'Features',

		gettingStarted: {
			tabs: [
				{
					key: 'gutenberg',
					label: 'Gutenberg',
					icon: gutenbergTabIcon,
					steps: [
						{
							num: 1,
							title: 'Add the FAQ Block',
							body: 'Open the block editor. Click <strong>+</strong> or type <strong>/Awesome FAQ</strong>.',
							link: { url: `${baseAdminUrl}post-new.php`, label: 'Open Editor' }
						},
						{
							num: 2,
							title: 'Add FAQs',
							body: 'Add questions and answers directly inside the block settings or import existing items.'
						},
						{
							num: 3,
							title: 'Style Accordions',
							body: 'Adjust layouts, colors, custom icons, and typography under block settings in the sidebar.'
						},
						{
							num: 4,
							title: 'Publish',
							body: 'Hit the <strong>Publish</strong> button when your FAQ section is ready.'
						}
					]
				},
				{
					key: 'shortcode',
					label: 'Shortcode',
					icon: shortcodeTabIcon,
					steps: [
						{
							num: 1,
							title: 'Create a FAQ CPT',
							body: 'Go to <strong>Awesome FAQ -> Add New</strong> to create and save a new FAQ post.',
							link: { url: `${baseAdminUrl}post-new.php?post_type=faq_cpt`, label: 'Add FAQ CPT' }
						},
						{
							num: 2,
							title: 'Copy Shortcode',
							body: 'Go to the <strong>Awesome FAQ</strong> list page and copy the generated shortcode e.g., <code>[faq id="123"]</code>.',
							link: { url: `${baseAdminUrl}edit.php?post_type=faq_cpt`, label: 'View Shortcodes' }
						},
						{
							num: 3,
							title: 'Paste Shortcode',
							body: 'Paste your copied shortcode into any page, post, or widget text area.'
						},
						{
							num: 4,
							title: 'Save Page',
							body: 'Save or update the page to see the interactive accordion FAQ load on the frontend.'
						}
					]
				},
				{
					key: 'elementor',
					label: 'Elementor',
					icon: elementorTabIcon,
					steps: [
						{
							num: 1,
							title: 'Copy Shortcode',
							body: 'Create and configure your social share, then copy the shortcode <code>[faq id="123"]</code> from the list.'
						},
						{
							num: 2,
							title: 'Open Elementor',
							body: 'Open any page or post with the Elementor Editor.'
						},
						{
							num: 3,
							title: 'Add Shortcode Widget',
							body: 'Search for the <strong>Shortcode</strong> widget in the Elementor panel and drag it to your section.'
						},
						{
							num: 4,
							title: 'Paste and Save',
							body: 'Paste your timeline shortcode into the widget settings and save the page.'
						}
					]
				}
			]
		},

		changelogs: [
			{
				version: "2.5.5 – 2026-11-25",
				type: 'New',
				list: [
					"<strong>New:</strong> Global Product FAQs (Pro) - write a product FAQ once under Awesome FAQ › All Product FAQs and show it on all WooCommerce products, a category, a tag or selected products.",
					"<strong>New:</strong> Tabbed FAQ block (Pro) - FAQs grouped under tabs, one panel per topic, with one to five columns, three designs and FAQPage schema.",
					"<strong>New:</strong> Interactive FAQ block (Pro) - fourteen interactive FAQ section patterns, available from the block toolbar, the Pattern switch and the Template Library.",
					"<strong>New:</strong> Ask AI block themes (Pro) - Classic, Spotlight and Nebula designs, plus new Ask AI templates in the Template Library.",
					"<strong>New:</strong> Video Tutorial link in the Ask AI dashboard sidebar.",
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
				version: "2.5.3 – 2026-10-11",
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
					"<strong>Fix:</strong> javascript line length and improve plugin performance.",
					"<strong>Fix:</strong> Fixed AI function is invoked indirectly"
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
					"<strong>New:</strong> FAQ Form Block - Allow visitors to submit questions directly from the front end with custom form fields and submission management.",
					"<strong>New:</strong> FAQ Sidebar Tab Block - Vertical sidebar navigation with tabbed FAQ categories and smooth seamless switching.",
					"<strong>New:</strong> FAQ Post - Display FAQs from WordPress posts or custom post types.",
					"<strong>New:</strong> FAQ Image Block - Display FAQs with images and media.",
					"<strong>New:</strong> Add fifteen Ready Pages Template library"
				]
			},
			{
				version: "2.4.0 – 2026-08-19",
				type: 'new',
				list: [
					"<strong>New:</strong> Bento Grid Style - A modern, unique layout for displaying FAQs.",
					"<strong>New:</strong> Multi-Column Grid Layout - Display multiple FAQs side-by-side.",
					"<strong>New:</strong> Two Column Layout - Arrange FAQs in two columns for better readability.",
					"<strong>New:</strong> AI Block Builder - AI-powered FAQ generation directly within Gutenberg with instant layout previews.",
					"<strong>Fix:</strong> Resolved the issue where blocks were not appearing in the Block Editor.",
					"<strong>Improve:</strong> Optimized block rendering for faster load times."
				]
			},
			{
				version: "2.3.0 – 2026-06-21",
				type: 'new',
				list: [
					"<strong>New:</strong> WooCommerce Product FAQ Integration with flexible placement (Product Tab vs. Below Summary)",
					"<strong>New:</strong> AI-Powered WooCommerce FAQ Builder (using OpenAI, Anthropic, or native WordPress 7.0 Connectors API).",
					"<strong>New:</strong> WooCommerce Settings Panel for global AI provider selection, API key configuration, and default display options.",
					"<strong>New:</strong> AI-Powered Gutenberg FAQ Builder allowing users to generate Q&A content and dynamically customize layout designs, colors, and backgrounds using custom prompts.",
					"<strong>Improve:</strong> Auto-retries and exponential backoffs for AI client requests to ensure stable connections.",
				]
			},
			{
				version: "2.2.0 – 2026-04-25",
				type: 'new',
				list: [
					"<strong>New:</strong> AI-powered answer generation for FAQs.",
					"<strong>New:</strong> Analytics dashboard to track user interactions and popular questions.",
					"<strong>New:</strong> Advanced Classic Editor Support.",
					"<strong>New:</strong> Add One Premium Theme."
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
					"<strong>New:</strong> Add FAQ Schema (JSON-LD)",
					"<strong>Improvement:</strong> Fully compatible with Google Rich Results (FAQ rich snippet)."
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
		changelogsReadMoreLabel: 'View More Changelogs',

		proFeatures: [
			__('Advanced FAQ Categories , Search & Filtering.', 'faq-and-answers'),
			__('100+ Ready Pages Template library', 'faq-and-answers'),
			__('FAQ Schema Rich Results – Improve SEO & Search Visibility.', 'faq-and-answers'),
			__('Analytics dashboard to track user interactions and popular questions.', 'faq-and-answers'),
			__('Advanced Classic Editor Support for Answers.', 'faq-and-answers'),
			__('WooCommerce Product FAQ Integration.', 'faq-and-answers'),
			__('AI-Powered WooCommerce Product FAQ Builder.', 'faq-and-answers'),
			__('Ask AI Block & Ask AI Dashboard.', 'faq-and-answers'),
			__('FAQ Form Block - Allow visitors to submit questions directly from the front end with custom form fields and submission management.', 'faq-and-answers'),
			__('FAQ Image Block - Display FAQs with images and media.', 'faq-and-answers'),
			__('FAQ Sidebar Tab Block - Vertical sidebar navigation with tabbed FAQ categories and smooth seamless switching.', 'faq-and-answers'),
			__('FAQ Post - Display FAQs from WordPress posts or custom post types.', 'faq-and-answers'),
			__('Nested FAQ Block & Advanced Settings Panel.', 'faq-and-answers'),
			__('AI-Powered Gutenberg FAQ Builder (generate Q&A content and dynamically customize layout designs, colors, and backgrounds using custom prompts).', 'faq-and-answers'),
			__('Global Product FAQs - Write a product FAQ once and show it on all WooCommerce products, a category, a tag or selected products.', 'faq-and-answers'),
			__('Tabbed FAQ Block - FAQs grouped under tabs with one to five columns, three designs and FAQPage schema.', 'faq-and-answers'),
			__('Interactive FAQ Block - Fourteen interactive FAQ section patterns.', 'faq-and-answers'),
			__('Ask AI Themes - Classic, Spotlight and Nebula designs for the Ask AI block.', 'faq-and-answers'),

		],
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

export const demoInfo = {
	allInOneLabel: 'See All Demos',
	allInOneLink: 'https://demo.bplugins.com/demo/all-demos-in-one-place/',
	demos: [
		{
			icon: listIcon,
			title: 'Default',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-default/',
		},
		{
			icon: bubbleIcon,
			title: 'Theme One',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-one/',
		},
		{
			icon: accordionIcon,
			title: 'Theme Two',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-two/',
		},
		{
			icon: accordionListIcon,
			title: 'Theme Three',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-three/',
		},
		{
			icon: helpIcon,
			title: 'Theme Four',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-four/',
		},
		{
			icon: gridIcon,
			title: 'Multi-Column Theme',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-multi-column-theme/',
		},
		{
			icon: columnsIcon,
			title: 'Vertical Tabs Theme',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-vertical/',
		},
		{
			icon: folderIcon,
			title: 'Category wise Theme',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-five/',
		},
		{
			icon: searchIcon,
			title: 'Minimalist Search Theme',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-six/',
		},
		{
			icon: layoutIcon,
			title: 'Hero Category & Search Theme',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-theme-seven/',
		},
		{
			icon: splitIcon,
			title: 'Side-by-Side Preview Theme',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-side-by-side-preview-theme/',
		},
		{
			icon: checklistIcon,
			title: 'Badge List Theme',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-badge-list-theme/',
		},
		{
			icon: columnsIcon,
			title: 'WooCommerce FAQ Tabs Theme ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/product/pro-gaming-microphone/',
		},
		{
			icon: accordionIcon,
			title: 'WooCommerce FAQ Tabs Open Style',
			type: 'iframe',
			url: 'https://demo.bplugins.com/product/wireless-gaming-headset-with-premium-rgb-audio-design/',
		},
		{
			icon: accordionIcon,
			title: 'Nested FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-nested-faq/',
		},
		{
			icon: layoutIcon,
			title: 'Bento FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-bento-faq/',
		},
		{
			icon: checklistIcon,
			title: 'Ask AI FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-ask-ai/',
		},
		{
			icon: splitIcon,
			title: 'Sidebar FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-sidebar-post-tab/',
		},
		{
			icon: checklistIcon,
			title: 'Post FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-post-faq/',
		},
		{
			icon: checklistIcon,
			title: 'FAQ Form',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-form-faq/',
		},
		{
			icon: checklistIcon,
			title: 'Sidebar Post Tab- Two',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-sidebar-post-tab-two/',
		},
		{
			icon: checklistIcon,
			title: 'Image FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-image-faq/',
		},
		{
			icon: gridIcon,
			title: 'Image FAQ - Two',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-image-faq-two/',
		},
		{
			icon: gridIcon,
			title: 'Interactive FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-interactive-faq/',
		},
		{
			icon: gridIcon,
			title: 'Tabbed FAQ',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-tabbed-faq/',
		},
		{
			icon: gridIcon,
			title: 'Tabbed FAQ One',
			type: 'iframe',
			url: 'https://demo.bplugins.com/demo/faq-and-answers-tabbed-faq-one/',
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
		label: 'Buy Now ➜'
	},
	featured: {
		selected: 3, // choose from licenses item
	}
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
