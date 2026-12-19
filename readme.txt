=== Awesome FAQ – answer questions before customers ask ===
Contributors: bplugins, abuhayat, prosanta10
Tags: faq block, accordion, faq schema, responsive faq, block
Tested up to: 7.2
Stable tag: 2.5.10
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
- **FAQ Template Library:** 30 ready-made FAQ sections included. More online templates load after an administrator connects the library.
- **No Coding Needed:** Everything is set up visually, and the plugin shows no ads on your site.

### Awesome FAQ Pro – Advanced FAQ Builder

[**Awesome FAQ Pro**](https://bplugins.com/products/faq-and-answers/pricing/) is a separate plugin that adds:

- **More blocks:** Ask AI, Bento FAQ, Nested FAQ, FAQ Form, Image FAQ, Post FAQ, Sidebar Tab FAQ, Tabbed FAQ and Interactive FAQ.
- **70+ more ready-made templates:** accordion, grid and interactive layouts, in addition to the 30 included in this plugin.
- **Category filters and live search.**
- **AI FAQ builder:** draft FAQs in the block editor or for WooCommerce products with OpenAI, Anthropic or the WordPress 7.0 Connectors API.
- **WooCommerce product FAQs:** in a product tab or below the product summary.
- **Analytics and Ask AI dashboard:** views, clicks, questions asked and visitor feedback.


### How to Use Awesome FAQ – Quick Start

**Using the Gutenberg Block:**

1. Open a page or post in the block editor.
2. Click the **Add Block** (+) button and search for **Awesome FAQ**.
3. Add the block, then choose a theme and set colors, icons, typography, and toggle options.
4. Add your questions and answers.
5. Publish – your FAQ section is live!

**Using a Shortcode:**

1. Go to **Awesome FAQ → Add New FAQ** in the dashboard.
2. Enter your questions and answers, and click **Publish**.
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
No. The plugin shows no ads on your site. Its admin dashboard and the block settings sidebar have links to the separate Awesome FAQ Pro plugin; the sidebar card can be hidden.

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

The JavaScript and CSS in the `build/` folder are compiled. The non-minified source code is public on GitHub, where you can report bugs and contribute:

* **Plugin source:** https://github.com/bPlugins/faq-and-answers-free – tag `2.5.10`
* **Shared components that `src` imports:** https://github.com/bPlugins/bpl-tools – tag `v2.3.0`

To build: clone both into one folder (`wp-content/plugins/faq-and-answers` and
`wp-content/plugins/bpl-tools`), check out the tags above, then run `npm ci` and
`npm run build` in the plugin folder.

== External services ==

This plugin can connect to the services below. Each one is contacted only after the action described for it, and none of them is contacted when the plugin is simply installed and active.

= bPlugins Template Library (templates.bplugins.com, forum.bplugins.com, csb.bplugins.com) =
Adds online FAQ layouts to the "FAQ Template Library" in the block editor. The templates included with the plugin are always available and load from your own site. The online templates are off by default: nothing is requested from the server until an administrator clicks **Connect online templates** at the bottom of the library's sidebar and confirms with **Connect**. Other users see that an administrator can connect them. An administrator can disconnect again from the same place.

* **When:** Only after an administrator connected it, and only when someone opens the Template Library, browses or searches it, or imports a template.
* **Data sent:** The plugin slug and version, the template type, category, search keywords, and page number. Your site URL is not sent. Thumbnails of the templates that ship with the plugin load from your own site. Thumbnails of online templates load in your browser, without a referrer, only from templates.bplugins.com, forum.bplugins.com or csb.bplugins.com, which receive the viewer's IP address and browser details; a thumbnail on any other host is not shown. A template without such a thumbnail shows a placeholder: the library never renders a live preview of an online template, so browsing it loads nothing from any other host. When a template is imported, the images it uses are downloaded by your site into your Media Library, only from templates.bplugins.com, forum.bplugins.com or csb.bplugins.com (where the template images are published); image addresses on any other host are left in the inserted content as they are and never downloaded by your site.
* **Terms of service:** https://bplugins.com/terms-of-service/
* **Privacy policy:** https://bplugins.com/privacy-policy/

= Google Fonts (fonts.googleapis.com and fonts.gstatic.com) =
Off by default. Fonts load from Google only after an administrator turns on **Load Google Fonts** in **Awesome FAQ > Demo & Help > Settings**, and only for an FAQ block that has a font chosen in its Typography settings. While it is off, nothing is requested from Google.

* **When:** Only while Load Google Fonts is on, when a page that shows such a block is opened, in the editor and on your site.
* **Data sent:** The browser of the person viewing the page requests the font from Google, which receives the font name, their IP address, and their browser details.
* **Terms of service:** https://developers.google.com/fonts/terms
* **Privacy policy:** https://policies.google.com/privacy

= Freemius checkout (checkout.freemius.com) =
Processes the purchase when you buy Awesome FAQ Pro. The buy buttons on the **Pricing** and **Feature Comparison** pages open the checkout in a new browser tab. The plugin loads no Freemius script for this.

* **When:** Only when you click a buy button.
* **Data sent:** The plan, number of sites, and billing cycle you chose, and what you type into the checkout, which goes directly to Freemius. Freemius also receives your IP address and browser details.
* **Terms of service:** https://freemius.com/terms/
* **Privacy policy:** https://freemius.com/privacy/

= bPlugins demo site (demo.bplugins.com) =
The plugin dashboard's Blocks and Demos pages link to live demos of the FAQ themes, and the **Live Preview** link of each template in the editor's FAQ Template Library opens that template's demo page (demo.bplugins.com/demo/faq-and-answers-…). Nothing from the demo site is loaded or embedded in your dashboard or editor; it is only linked.

* **When:** Only when a user clicks a demo or a template's Live Preview link, which opens it on the demo site in a new tab.
* **Data sent:** The page request, so the demo site receives that user's IP address and browser details.
* **Terms of service:** https://bplugins.com/terms-of-service/
* **Privacy policy:** https://bplugins.com/privacy-policy/

== Credits ==

The sample images in assets/images/samples (faq-sample-1.webp to faq-sample-4.webp and story-1.webp to story-4.webp) were drawn for this plugin by bPlugins and are released under the plugin's license (GPLv3 or later). They are generated by build-tools/generate-sample-images.js in the plugin's source repository (see Source Code).

The block editor's icon picker includes three icon sets, bundled in build/bpl-icons-fontawesome.js, build/bpl-icons-bootstrap.js and build/bpl-icons-lucid.js. They load only when the icon picker is opened.

* **Font Awesome Free 6.5.2** (solid, regular and brand icons) by Fonticons, Inc. – https://fontawesome.com – icons licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The icons are used as SVG, unchanged. No Font Awesome Pro icons are included.
* **Bootstrap Icons 1.11.x** by The Bootstrap Authors – https://icons.getbootstrap.com – licensed under the [MIT License](https://github.com/twbs/icons/blob/main/LICENSE).
* **Lucide icons (lucide-static 1.88.0)**, a selection of 260 icons, by Lucide Contributors – https://github.com/lucide-icons/lucide – icon paths in build/bpl-icons-lucid.js – licensed under the [ISC License](https://github.com/lucide-icons/lucide/blob/main/LICENSE); icons derived from Feather are © Cole Bemis under the MIT License.

The compiled JavaScript in /build also includes these libraries:

* **React Router** 7.18.8 © React Training LLC, Remix Software Inc. and Shopify Inc. – https://reactrouter.com – [MIT License](https://github.com/remix-run/react-router/blob/main/LICENSE.md). It brings two small libraries of its own: **cookie** 1.1.1 © Roman Shtylman and Douglas Christopher Wilson – https://github.com/jshttp/cookie – MIT License, and **set-cookie-parser** 2.7.3 © Nathan Friedly – https://github.com/nfriedly/set-cookie-parser – MIT License.
* **React DOM** 18.3.1, only its few-line `react-dom/client` entry, which calls the React DOM that WordPress itself loads – https://react.dev – © Facebook, Inc. and its affiliates – [MIT License](https://github.com/facebook/react/blob/main/LICENSE).
* **Immer** 11.2.15 © Michel Weststrate – https://immerjs.github.io/immer/ – [MIT License](https://github.com/immerjs/immer/blob/main/LICENSE).
* **dnd kit** (@dnd-kit/core 6.3.1, sortable 10.0.0, utilities 3.2.2, modifiers 9.0.0, accessibility 3.1.1) © Claudéric Demers – https://dndkit.com – [MIT License](https://github.com/clauderic/dnd-kit/blob/master/LICENSE).

== Screenshots ==

1. FAQ Block for the Block Editor: Add the Awesome FAQ block to any post or page, type your questions and answers, and switch between the seven free themes from the block toolbar.
2. Seven Free FAQ Themes: Default, Theme One, Theme Two, Theme Three, Theme Four, Multi-Column and Vertical Tabs are all included in the free plugin.
3. Classic Accordion FAQ: A clean accordion: visitors click a question to open or close its answer. Colors, typography, spacing and icons are yours to change.
4. Answers with Images: Theme Four shows an image next to each answer. Theme Two numbers every question.
5. Multi-Column FAQ: Show every question and answer at once in a two-column card grid, ideal for short answers.
6. Vertical Tabs FAQ: Questions sit on vertical tabs side by side and the answer opens next to them.
7. FAQ Template Library: Open the FAQ Template Library from the editor toolbar, browse 30 ready-made FAQ sections by category and import one in a click.
8. Style Every Part: Set typography, colors, background and padding for questions, answers and icons from the block sidebar, with a live preview.
9. FAQ Posts and Shortcodes: Build an FAQ under Awesome FAQ and paste its [faq id] shortcode into any page, widget or page builder.

== Changelog ==

= 2.5.10 - 2026-12-19 =
* Fix: In the block settings, the FAQ items of Theme One are named by their question instead of all showing "General".
* Fix: The Blocks page no longer shows "Activate All" and "Deactivate All" while there is no block to switch; the buttons changed nothing.
* Fix: The dashboard menu, the Welcome page labels and the Getting Started tabs can be translated.
* Fix: The shortcode's "Copy To Clipboard" tooltip is set as plain text.
* Improve: The FAQ Schema setting says that a page gets one FAQ schema: when several FAQ blocks on a page have it on, only the first one is used.
* Improve: The Awesome FAQ Pro feature list describes the FAQ Image Block as a separate block, since Theme Four of this plugin already shows images next to answers.
* Improve: The readme names the Lucide version the icon picker uses.

= 2.5.9 - 2026-12-17 =
* Security: An answer or an old FAQ's custom field that contained HTML written as entities could run a script on the page (stored XSS, Author role and above). Answers now reach the page exactly as they were saved.
* Fix: A template imported from the Template Library is sanitized on the server before it is inserted: its HTML and block settings are filtered, while its text, layout and SVG icons stay the same.
* Fix: Template Library favorites and the Blocks page settings are sanitized before they are read.
* Fix: Importing template images no longer loads a WordPress admin file itself.
* Fix: The "Get more with Awesome FAQ Pro" card lists only what Awesome FAQ Pro adds; FAQ Schema is part of this free plugin.
* Fix: The Template Library and its 30 templates are listed as part of this free plugin; the Welcome, Pricing and Feature Comparison pages show the 70+ templates of Awesome FAQ Pro as more templates, not as the library itself.
* Fix: The plugin's CSS animations have their own names (afaq…), so they can no longer clash with a theme's or another plugin's animation of the same name. An unused "slideIn" animation was removed.
* Fix: No PHP notice is logged when build/block.json is missing (an incomplete upload); the block is simply not registered until the file is back.
* Fix: An online template without a thumbnail on the bPlugins template hosts shows a placeholder in the Template Library instead of a live preview, so browsing the library never loads images from any other host.
* Fix: The Awesome FAQ block is always available. A site where an older version had saved it as switched off showed it as On on the Blocks page while every FAQ block was unsupported.
* Fix: FAQ posts no longer appear in the site's search results, where their links led to a "not found" page. FAQs shown with the block or the shortcode are not affected.
* Fix: The Feature Comparison and Pricing pages show the full feature names, and the names can be translated.
* Fix: The dashboard changelog matches this readme (2.5.3 date and 2.4.0 entries).
* Fix: The FAQ list says "No FAQs found." when it is empty, instead of a message about a shortcode, and the "Add New" label no longer ends with a space.
* Fix: The Troubleshooting template no longer says Google FAQ rich results can appear after a few weeks; it says Google stopped showing them in May 2026, as this readme does. FAQs already inserted from the template are not changed.
* Fix: The readme no longer says FAQs can be given categories; categories are part of Awesome FAQ Pro.
* Fix: When the images of an online template are imported, the request names only the plugin and its version, no longer the site address.
* Fix: The Connect screen of the Template Library lists exactly what is sent. It no longer mentions usage tracking, which this plugin does not have.


= 2.5.8 - 2026-12-13 =
* Fix: The Pricing and Feature Comparison pages show plan data that ships with the plugin; they no longer request anything from api.bplugins.com.
* Fix: The "Our Plugins" page only links to WordPress's own plugin screens; it no longer installs or activates plugins itself. Its list and icons ship with the plugin, so it requests nothing from WordPress.org.
* Fix: The FAQ list and the FAQ editor show the shortcode as [faq id=…] again, the same as Awesome FAQ Pro and versions before 2.5.7. [afaq id=…], shown by 2.5.7, keeps working.
* Fix: The Docs and Demo links of the Awesome FAQ block on the Blocks page open working pages again.
* Fix: The "Upgrade to Pro" link in the block settings opens the right page when WordPress is installed in a subdirectory, and for Editors and Authors.
* Fix: The Feature Comparison, Pricing and Welcome pages list multi-column layouts, colour/icon/typography controls and FAQ Schema as free features, and no longer show Pro features as free.
* Fix: The Template Library accepts only its own categories, page sizes and page numbers, keyword searches are no longer cached, and a saved Favorites list keeps at most 500 templates per type, so requests cannot fill the database.
* Fix: The editor, the FAQ list and the dashboard no longer stop with a PHP error when a file in build/ is missing or only partly written.
* Fix: Images imported with a template are checked by their real file type, not only by their file name, before they are added to the Media Library.
* Fix: Template Library thumbnails of online templates are shown only from bPlugins' own template hosts (see External services).
* Fix: When the plugin is deleted, Awesome FAQ Pro is looked for in the plugins folder WordPress reports, so a moved wp-content folder is handled.
* Fix: When the plugin is deleted with "Delete plugin data" on, the FAQs and settings are kept while Awesome FAQ Pro is installed, also when Pro is switched off, because Pro uses the same FAQs.
* Improve: The plugin's own functions and classes are declared directly instead of being wrapped in function_exists()/class_exists() checks.
* Improve: The block settings card and the Feature Comparison page name Awesome FAQ Pro in plain words, without a "PRO" or "Pro only" label.
* Improve: The Demos page lists the demos of Awesome FAQ Pro under their own heading, after the demos of this plugin.
* Improve: Updated the shared bpl-tools components to version 2.3.0.
* Improve: The readme names the exact version of every library bundled in /build, and the build uses those versions from the plugin's own package-lock.json.
* Update: React Router 7.18.7 and Immer 10.2.0, the newest releases of the versions the plugin uses. React Router again uses its own cookie 1.x library in the build.
* Improve: In the block editor, the shared spacing classes (.mt10, .gap0 …) apply only inside this plugin's own settings panels, and the shortcode box uses afaq-prefixed classes, so they cannot restyle other plugins' elements.
* Improve: Removed leftover names and a dependency the plugin did not use; the release scripts also run on Windows.
* Improve: The readme names the release tag this version is built from (see Source Code).

= 2.5.7 - 2026-12-09 =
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
* New: Tabbed FAQ block (Pro) - FAQs grouped under tabs, one panel per topic, with one to five columns and three designs.
* New: Interactive FAQ block (Pro) - fourteen interactive FAQ section patterns, available from the block toolbar, the Pattern switch and the Template Library.
* New: Ask AI block themes (Pro) - Classic, Spotlight and Nebula designs, plus new Ask AI templates in the Template Library.
* New: Video Tutorial link in the Ask AI dashboard sidebar (Pro).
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
* Fix: Fixed AI function is invoked indirectly (Pro)

= 2.5.1 - 2026-09-22  =
* Fix: Shortcode attributes issue
* Fix: javascript line length

= 2.5.0 - 2026-09-20  =
* New: Template Library with ready-made FAQ pages.
* New: Image FAQ (Pro) - Image based question answer display 
* New: FAQ Form Block (Pro) - Allow visitors to submit questions directly from the front end with custom form fields and submission management.
* New: FAQ Sidebar Tab Block (Pro) - Vertical sidebar navigation with tabbed FAQ categories and smooth seamless switching.
* New: FAQ Post (Pro) - Display FAQs from WordPress posts or custom post types.

= 2.4.0 - 2026-08-19  =
* New: Ask AI Block (Pro) - Interactive AI answer assistant that answers visitor questions instantly using your FAQ content, complete with source citations and user feedback.
* New: Bento FAQ Block (Pro) - Modern asymmetric bento grid layout for FAQ cards with interactive focused modal previews, custom card sizing, and scroll animations.
* New: Nested FAQ Block (Pro) - Multi-level accordion structure allowing sub-questions and multi-tier Q&A hierarchy with separate parent/child design controls.
* New: Ask AI Dashboard (Pro) - Centralized admin dashboard for managing AI provider settings, custom system prompts, real-time query logs, token usage, and visitor feedback analytics.
* Improve: Advanced IP rate limiting, abuse protection, and custom fallback support link options for Ask AI interactions (Pro).


= 2.3.0 - 2026-06-21 = 
* New: WooCommerce Product FAQ Integration (Pro) with flexible placement (Product Tab vs. Below Summary).
* New: AI-Powered WooCommerce Product FAQ Generator (Pro) supporting OpenAI (GPT-4o), Anthropic (Claude Sonnet), and native WordPress 7.0 Connectors.
* New: WooCommerce Settings Panel (Pro) for global AI provider selection, API key configuration, and default display options.
* New: AI-Powered Gutenberg FAQ Builder (Pro) allowing users to generate Q&A content and dynamically customize layout designs, colors, and backgrounds using custom prompts.
* Improve: Auto-retries and exponential backoffs for AI client requests to ensure stable connections (Pro). 

 
= 2.2.0 - 2026-04-25 =
* New: AI-powered answer generation for FAQs (Pro).
* New: Analytics dashboard to track user interactions and popular questions (Pro).
* New: Advanced Classic Editor Support (Pro).
* New: One premium theme (Pro).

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

= 2.5.10 =
Fixes the FAQ item names of Theme One in the block settings and makes more of the dashboard translatable. Includes the 2.5.9 security fix (stored XSS, Author role and above); please update.

= 2.5.9 =
Security release: fixes a stored XSS issue (Author role and above). Please update. Templates from the Template Library are sanitized before they are inserted, and saved settings are sanitized before they are read.

= 2.5.8 =
The plugin dashboard no longer contacts api.bplugins.com or WordPress.org, and no longer installs or activates plugins. Template image imports are checked more strictly.

= 2.5.7 =
All features in this plugin now work without a license, and the FAQ post type accepts any core block. Online templates are now opt-in.

