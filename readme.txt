=== Awesome FAQ – answer questions before customers ask ===
Contributors: bplugins, abuhayat, prosanta10
Tags: faq block, accordion, faq schema, responsive faq, block
Tested up to: 7.1
Stable tag: 2.5.7
Requires PHP: 7.4
Requires at least: 6.5
Donate link: https://www.buymeacoffee.com/abuhayat
License: GPLv3 or later
License URI: https://www.gnu.org/licenses/gpl-3.0.html

Build responsive FAQ sections with accordion themes, FAQ Patterns, Gutenberg block and shortcode support – no coding needed.
 
== Description ==   

**Answer your visitors' questions before they hit the contact form – FAQ sections with built-in FAQ schema, no code required.**

[**Awesome FAQ**](https://bplugins.com/products/faq-and-answers/) | [**Pricing**](https://bplugins.com/products/faq-and-answers/pricing/) | [**Support**](https://bplugins.com/support/) | [**Live Demos**](https://demo.bplugins.com/demo/all-demos-in-one-place/)

**Awesome FAQ** makes it easy to create responsive FAQ sections using Gutenberg blocks and shortcodes. Choose from ready-made themes, organize questions and answers, and display helpful information across your website without writing code.

Whether you run a business website, blog, WooCommerce store, SaaS product, agency, or documentation site, Awesome FAQ helps you build organized FAQ sections that make information easier to find.


### Free Features
Get started with the essential tools for creating WordPress FAQ sections.

- **7 FAQ Themes:** Accordion designs included in the free plugin.
- **Responsive:** Adapts to phone, tablet and desktop screens.
- **Multi-Column & Vertical Tabs:** Layout choices beyond the standard accordion.
- **Gutenberg Block Support:** Add and customize FAQs visually in the block editor.
- **Shortcode Support:** Place FAQ sections in any page, post, or widget.
- **FAQ Schema:** Adds schema.org FAQPage markup (JSON-LD) for your questions and answers. It can be turned off in each block.
- **Animations:** Open/close transitions.
- **No Coding Needed:** Everything is set up visually, and the plugin shows no ads on your site.

### Awesome FAQ Pro – Advanced FAQ Builder

[**Awesome FAQ Pro**](https://bplugins.com/products/faq-and-answers/pricing/) is a separate plugin that adds:

- **More blocks:** Ask AI, Bento FAQ, Nested FAQ, FAQ Form, Image FAQ, Post FAQ, Sidebar Tab FAQ, Tabbed FAQ and Interactive FAQ.
- **100+ ready-made templates:** accordion, grid and interactive layouts.
- **Category filters, live search and multi-column grids.**
- **AI FAQ builder:** draft FAQs in the block editor or for WooCommerce products with OpenAI, Anthropic or the WordPress 7.0 Connectors API.
- **WooCommerce product FAQs:** in a product tab or below the product summary.
- **Analytics and Ask AI dashboard:** views, clicks, questions asked and visitor feedback.


## Happy User of Awesome FAQ? ##

- Join our [Facebook Community Group](https://www.facebook.com/share/g/18kgVFabgK/)
- Learn from our tutorials on [YouTube Channel](https://www.youtube.com/@bplugins)
- Or rate [Awesome FAQ](https://wordpress.org/support/plugin/faq-and-answers/reviews/#new-post) on WordPress


### How to Use Awesome FAQ – Quick Start

**Using the Gutenberg Block:**

1. Open a page or post in the block editor.
2. Click the **Add Block** (+) button and search for **Awesome FAQ**.
3. Add the block, then choose a theme and set colors, icons, typography, and toggle options.
4. Add your questions and answers.
5. Publish – your FAQ section is live!

**Using a Shortcode:**

1. Go to **Awesome FAQ → Add New FAQ** in the dashboard.
2. Enter your questions and answers, assign categories if needed, and click **Publish**.
3. Copy the generated shortcode and paste it into any post, page, or widget.


Love the plugin? Want new features? Need support? **[Send your feedback](https://bplugins.com/support/ "Send feedback")**

== Installation ==

**From your WordPress dashboard (recommended):**

1. Go to **Plugins → Add New**.
2. Search for **"Awesome FAQ"**.
3. Click **Install Now**, then **Activate**.
4. Add the **Awesome FAQ** block to any page, or create FAQs under **Awesome FAQ → Add New FAQ**.

**Manual installation:**

1. Download the Awesome FAQ plugin (`faq-and-answers.zip` file).
2. In your admin area, go to **Plugins → Add New** and click **Upload Plugin**.
3. Choose the ZIP file, click **Install Now**, then **Activate**.
4. Alternatively, upload the plugin folder to the `/wp-content/plugins/` directory and activate it through the **Plugins** menu.

== Frequently Asked Questions ==

= I don't know coding. Can I use the plugin? =
Yes. You don't need any coding knowledge to use the plugin – everything is configured visually.

= Does the plugin contain any ads? =
No. The plugin shows no ads on your site. Its admin dashboard has links to the separate Awesome FAQ Pro plugin.

= How many FAQ areas can I create? =
There is no limit – you can create unlimited questions, answers, and FAQ sections.

= Will the FAQ schema show my FAQs as rich results in Google? =
No. Google stopped showing FAQ rich results in Search in May 2026. The plugin still adds schema.org FAQPage markup, which describes your questions and answers to search engines and other tools that read structured data. You can turn it off in the block's FAQ Schema Settings.

= Can I add FAQs to WooCommerce product pages? =
Yes, with the Pro version you can show FAQ sections on product pages, either in a dedicated product tab or below the product summary, and even auto-generate the FAQs with AI.

= Can I track how visitors use my FAQs? =
Yes, with Awesome FAQ Pro. Its analytics dashboard shows which questions get the most views, clicks, and engagement so you can improve your content. The free plugin does not collect any visitor data.

= Does Awesome FAQ support AI-generated questions and answers? =
Yes, with Awesome FAQ Pro. Its AI builder works with OpenAI, Anthropic or the WordPress 7.0 Connectors API.

= Where do I report security bugs found in this plugin? =
Please report security bugs found in the source code of the Awesome FAQ plugin through the Patchstack Vulnerability Disclosure Program. The Patchstack team will assist you with verification, CVE assignment, and notify the developers of this plugin.


== Source Code ==

The JavaScript and CSS files in the /build folder are compiled. Their human-readable source code and the whole build setup (`src`, `package.json`, `webpack.config.js`, `babel.config.js` and the build scripts in `build-tools`) are not included in this package; they are publicly available here:

* Plugin source: https://github.com/bPlugins/faq-and-answers-free
* **Shared components that `src` imports:** [github.com/bPlugins/bpl-tools](https://github.com/bPlugins/bpl-tools), version [2.0.1](https://github.com/bPlugins/bpl-tools/tree/v2.0.1)

To build the plugin yourself:

1. Clone both repositories into the same folder (for example wp-content/plugins), so that the folders `faq-and-answers-free` and `bpl-tools` sit side by side, and check out the bpl-tools version named above (`git -C bpl-tools checkout v2.0.1`).
2. In the `faq-and-answers-free` folder, run `npm install`.
3. Run `npm run build`. The compiled files are written to /build.

== External services ==

This plugin can connect to the services below. Each one is contacted only after the action described for it, and none of them is contacted when the plugin is simply installed and active.

= bPlugins Template Library (templates.bplugins.com, forum.bplugins.com, csb.bplugins.com) =
Adds online FAQ layouts to the "FAQ Template Library" in the block editor. The templates included with the plugin are always available and load from your own site. The online templates are off by default: nothing is requested from the server until an administrator clicks **Connect online templates** at the bottom of the library's sidebar and confirms with **Connect**. Other users see that an administrator can connect them. An administrator can disconnect again from the same place.

* **When:** Only after an administrator connected it, and only when someone opens the Template Library, browses or searches it, or imports a template.
* **Data sent:** The plugin slug and version, the template type, category, search keywords, and page number. Your site URL is not sent. Thumbnails of the templates that ship with the plugin load from your own site. Thumbnails of online templates load in your browser, without a referrer, from the image addresses the template server lists, so the server that hosts each image receives the viewer's IP address and browser details. When a template is imported, the images it uses are downloaded by your site into your Media Library, only from templates.bplugins.com, forum.bplugins.com or csb.bplugins.com (where the template images are published); image addresses on any other host are left as they are and never downloaded.
* **Terms of service:** https://bplugins.com/terms-of-service/
* **Privacy policy:** https://bplugins.com/privacy-policy/

= Google Fonts (fonts.googleapis.com and fonts.gstatic.com) =
Off by default. Fonts load from Google only after an administrator turns on **Load Google Fonts** in **Awesome FAQ > Demo & Help > Settings**, and only for an FAQ block that has a font chosen in its Typography settings. While it is off, nothing is requested from Google.

* **When:** Only while Load Google Fonts is on, when a page that shows such a block is opened, in the editor and on your site.
* **Data sent:** The browser of the person viewing the page requests the font from Google, which receives the font name, their IP address, and their browser details.
* **Terms of service:** https://developers.google.com/fonts/terms
* **Privacy policy:** https://policies.google.com/privacy

= bPlugins product API (api.bplugins.com) =
Loads the current plans and prices of Awesome FAQ Pro for the plugin's own **Pricing** and **Feature Comparison** pages.

* **When:** Only when an administrator opens one of those pages.
* **Data sent:** The product ID. Your browser makes the request, so the server also receives your IP address and your site's address as the origin.
* **Terms of service:** https://bplugins.com/terms-of-service/
* **Privacy policy:** https://bplugins.com/privacy-policy/

= Freemius checkout (checkout.freemius.com) =
Processes the purchase when you buy Awesome FAQ Pro. The buy buttons on the **Pricing** and **Feature Comparison** pages open the checkout in a new browser tab. The plugin loads no Freemius script for this.

* **When:** Only when you click a buy button.
* **Data sent:** The plan, number of sites, and billing cycle you chose, and what you type into the checkout, which goes directly to Freemius. Freemius also receives your IP address and browser details.
* **Terms of service:** https://freemius.com/terms/
* **Privacy policy:** https://freemius.com/privacy/

= WordPress.org Plugin Directory API (api.wordpress.org) =
Lists other free bPlugins plugins on the plugin dashboard's **Our Plugins** page, with their names, descriptions, icons and ratings from WordPress.org.

* **When:** Only when an administrator opens the Our Plugins page.
* **Data sent:** A query for plugins by the author "bplugins". Your browser makes the request, so WordPress.org also receives your IP address and browser details.
* **Terms of service:** https://wordpress.org/about/
* **Privacy policy:** https://wordpress.org/about/privacy/

= bPlugins demo site (demo.bplugins.com) =
The plugin dashboard's Blocks and Demos pages link to live demos of the FAQ themes, and the **Live Preview** link of each template in the editor's FAQ Template Library opens that template's demo page (demo.bplugins.com/demo/faq-and-answers-…). Nothing from the demo site is loaded or embedded in your dashboard or editor; it is only linked.

* **When:** Only when a user clicks a demo or a template's Live Preview link, which opens it on the demo site in a new tab.
* **Data sent:** The page request, so the demo site receives that user's IP address and browser details.
* **Terms of service:** https://bplugins.com/terms-of-service/
* **Privacy policy:** https://bplugins.com/privacy-policy/

== Credits ==

The sample images in assets/images/samples (faq-sample-1.webp to faq-sample-4.webp and story-1.webp to story-4.webp) were drawn for this plugin by bPlugins and are released under the plugin's license (GPLv3 or later). They are generated by build-tools/generate-sample-images.js in the plugin's source repository (see Source Code).

The block editor's icon picker includes three icon sets, bundled in build/bpl-icons-fontawesome.js, build/bpl-icons-bootstrap.js and build/bpl-icons-lucid.js. They load only when the icon picker is opened.

* **Font Awesome Free 6** (solid, regular and brand icons) by Fonticons, Inc. – https://fontawesome.com – icons licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The icons are used as SVG, unchanged. No Font Awesome Pro icons are included.
* **Bootstrap Icons 1.11** by The Bootstrap Authors – https://icons.getbootstrap.com – licensed under the [MIT License](https://github.com/twbs/icons/blob/main/LICENSE).
* **Lucide** (a selection of 260 icons) by Lucide Contributors – https://lucide.dev – licensed under the [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE); icons derived from Feather are © Cole Bemis under the MIT License.

The compiled JavaScript in /build also includes these libraries:

* **React Router** © React Training LLC, Remix Software Inc. and Shopify Inc. – https://reactrouter.com – [MIT License](https://github.com/remix-run/react-router/blob/main/LICENSE.md).
* **Immer** © Michel Weststrate – https://immerjs.github.io/immer/ – [MIT License](https://github.com/immerjs/immer/blob/main/LICENSE).
* **dnd kit** © Claudéric Demers – https://dndkit.com – [MIT License](https://github.com/clauderic/dnd-kit/blob/master/LICENSE).

== Screenshots ==

1. FAQ Admin Dashboard
2. Add New FAQ (ShortCode)
3. Default FAQ
4. Theme 2
5. Theme 3
6. Theme 4
7. Theme 5
8. Theme 6
9. Theme 7
10. Gutenberg Block Support
11. Gutenberg Block Settings

== Changelog == 

= 2.5.7 - 2026-12-08 =
* Fix: Every feature included in this plugin now works without a license.
* Fix: The FAQ post type is no longer locked to a single block - add headings, images, columns and other core blocks around the FAQ.
* Fix: FAQ schema now includes every question instead of the first four.
* Fix: The Column setting (Layout Design panel) is now available in this plugin; it was shown as a Premium setting.
* Fix: The templates included with the plugin are always available in the Template Library.
* Fix: FAQs made with the old FAQ editor are filtered for safe HTML before they are shown.
* Improve: Favorite templates are saved for each user.
* Fix: Google Fonts are off by default. A new Settings page (Awesome FAQ > Demo & Help > Settings) has a "Load Google Fonts" switch; while it is off, a chosen font is applied without loading anything from Google.
* New: Settings page option to delete all FAQs and plugin settings when the plugin is deleted (off by default).
* Improve: Updated the shared bpl-tools components to version 2.0.1. The plugin ships one translation template (languages/faq-and-answers.pot); translations come from translate.wordpress.org.
* Fix: Sample images are bundled with the plugin instead of loaded from a remote site.
* Improve: Documented external services and the public source code in this readme; added the minimum PHP version to the plugin header.
* Improve: The plugin dashboard no longer loads fonts from Google Fonts; it uses the WordPress admin font.
* Improve: No stylesheet is printed on other admin pages for the plugin's menu items.
* Improve: Removed the bundled usage-tracking opt-in SDK. The plugin no longer shows an opt-in screen or redirects after activation, and sends no usage data.
* Fix: The plugin's text uses its own text domain (faq-and-answers), and the block settings, the dashboard's how-to steps and the icon picker can now be translated.
* Improve: The block's editor styles apply only to the FAQ block; other blocks in the editor are no longer changed.
* Improve: The "Get more with Awesome FAQ Pro" card in the block settings can be hidden.
* Improve: Removed the Black Friday deal page, the promo banner and the All Product FAQs preview menu item.


= 2.5.6 - 2026-12-02 =
* New: Black Friday deal page (free version) - a "Black Friday" item under the Awesome FAQ menu with live sale prices, a countdown and one-click checkout with the coupon applied.
* Improve: The Black Friday promo banner and the Plugins page link now open the deal page and stay live until December 7, 2026.
* Improve: The deal page, banner and link hide themselves automatically on Pro sites and after the sale ends.

= 2.5.5 - 2026-11-25 =
* New: Global Product FAQs (Pro) - write a product FAQ once under Awesome FAQ › All Product FAQs and show it on all WooCommerce products, a category, a tag or selected products.
* New: Tabbed FAQ block (Pro) - FAQs grouped under tabs, one panel per topic, with one to five columns, three designs and FAQPage schema.
* New: Interactive FAQ block (Pro) - fourteen interactive FAQ section patterns, available from the block toolbar, the Pattern switch and the Template Library.
* New: Ask AI block themes (Pro) - Classic, Spotlight and Nebula designs, plus new Ask AI templates in the Template Library.
* New: Video Tutorial link in the Ask AI dashboard sidebar.
* New: All Product FAQs menu item on the free version, with a preview of the Pro feature.
* Improve: More ready-made templates and patterns in the Template Library.

= 2.5.4 - 2026-11-17  =
* Added: Discount Promo Banner in Dashboard.
* Update SDK

= 2.5.3 - 2026-10-12 =
* New: Duplicate action on the Awesome FAQ list - copy any FAQ, with its design, settings and terms, into a new draft in one click.
* Improve: Template Library cards now show a real preview of each template's design instead of a generic wireframe.
* Improve: Template Library thumbnails converted to WebP for faster loading.

= 2.5.2 - 2026-09-26  =
* Fix: javascript line length and improve plugin performance.
* Fix: Fixed AI function is invoked indirectly

= 2.5.1 - 2026-09-22  =
* Fix: Shortcode attributes issue
* Fix: javascript line length

= 2.5.0 - 2026-09-20  =
* New: Add 50+ Ready Pages Template library 
* New: Image FAQ - Image based question answer display 
* New: FAQ Form Block - Allow visitors to submit questions directly from the front end with custom form fields and submission management.
* New: FAQ Sidebar Tab Block - Vertical sidebar navigation with tabbed FAQ categories and smooth seamless switching.
* New: FAQ Post - Display FAQs from WordPress posts or custom post types.

= 2.4.0 - 2026-08-19  =
* New: Ask AI Block - Interactive AI answer assistant that answers visitor questions instantly using your FAQ content, complete with source citations and user feedback.
* New: Bento FAQ Block - Modern asymmetric bento grid layout for FAQ cards with interactive focused modal previews, custom card sizing, and scroll animations.
* New: Nested FAQ Block - Multi-level accordion structure allowing sub-questions and multi-tier Q&A hierarchy with separate parent/child design controls.
* New: Ask AI Dashboard - Centralized admin dashboard for managing AI provider settings, custom system prompts, real-time query logs, token usage, and visitor feedback analytics.
* Improve: Advanced IP rate limiting, abuse protection, and custom fallback support link options for Ask AI interactions.


= 2.3.0 - 2026-06-21 = 
* New: WooCommerce Product FAQ Integration with flexible placement (Product Tab vs. Below Summary).
* New: AI-Powered WooCommerce Product FAQ Generator supporting OpenAI (GPT-4o), Anthropic (Claude Sonnet), and native WordPress 7.0 Connectors.
* New: WooCommerce Settings Panel for global AI provider selection, API key configuration, and default display options.
* New: AI-Powered Gutenberg FAQ Builder allowing users to generate Q&A content and dynamically customize layout designs, colors, and backgrounds using custom prompts.
* Improve: Auto-retries and exponential backoffs for AI client requests to ensure stable connections. 

 
= 2.2.0 - 2026-04-25 =
* New: AI-powered answer generation for FAQs.
* New: Analytics dashboard to track user interactions and popular questions.
* New: Advanced Classic Editor Support and New One Premium Theme.

= 2.1.0 - 2026-04-04 = 
* Add new two theme.

= 2.0.5 - 2026-03-03 =
* Add new Dashboard.

= 2.0.4 - 2026-01-18 =
* Add FAQ Schema (JSON-LD).

= 2.0.3 - 2025-12-23 =
* Add new template. 

= 2.0.2 - 2025-12-03 =
* Reduced PHP code.

= 2.0.1 - 2025-12-01 =
* Add new template & smooth open/close animations. Performance & bug fixes.

= 2.0.0 - 2025-11-24 =
* Updated with new a lot features and major updates of the plugin

= 1.1.2 - 2024-12-12 =
* Fixed: Security Issue

= 1.1 =
* Fix issue and make compatible with Wordpress 5.5 Version
* Fix other php warning
* Add Shortcode on Add New FAQ page

= 1.0 =
* Initial Release


== Upgrade Notice ==

= 2.5.7 =
All features in this plugin now work without a license, and the FAQ post type accepts any core block. Online templates are now opt-in.

