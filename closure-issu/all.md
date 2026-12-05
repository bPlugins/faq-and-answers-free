# Awesome FAQ (faq-and-answers) — Sheet এর সব Issue এর সাথে মিলিয়ে চেক

Source: Google Sheet "[WordPress Plugin Directory] Closure Notice - Guideline Violation" → **Unique Issues** tab (৫৭টা issue, সব bPlugins plugin এর review থেকে জমা)।
চেক করার তারিখ: 5 Dec 2026। Release এ যাবে এমন সব file (`src`, `build`, `includes`, `vendor`, main PHP, readme) grep + Plugin Check + PHPCS + live site test দিয়ে মেলানো।

**Status এর মানে:**
- ❌ **আছে** — এই plugin এ সমস্যাটা আছে, ঠিক করতে হবে
- ⚠️ **Risk** — reviewer flag করতে পারে
- ✅ **নেই / Fixed** — নেই, বা আগেই ঠিক করা হয়েছে ([solve.md](solve.md))
- ➖ **N/A** — এই plugin এ এই feature/library নেই

---

## ❌ যে Issue গুলো এই plugin এ আছে (ঠিক করতে হবে)

### 1. Admin dashboard এ consent ছাড়া Google Fonts (Roboto + Lato) load হয় — ❌
**Sheet:** "🔴 Main reason (closure) — admin screen-এ Roboto ও Lato load হয় (admin-এর IP Google-এ যায়)"
- [build/admin-dashboard.css:4](../build/admin-dashboard.css#L4): `@import url(https://fonts.googleapis.com/css2?family=Lato…&family=Roboto…)`
- আসে shared library থেকে: `../bpl-tools/Admin/style.scss:3` (আর `bpl-tools/ModernAdmin/style.scss:3`)
- Readme তে শুধু block typography এর Google Fonts documented, admin dashboard এর এই font load উল্লেখ নেই।
- **Fix:** `@import` সরিয়ে system font stack ব্যবহার করুন, অথবা font file plugin এ bundle করুন। bpl-tools এ ঠিক করলে সব bPlugins plugin এ ঠিক হবে।
- (Block এর Typography → Google font বাছলে frontend এ load হয়: readme তে documented, শুধু user বাছলে → ✅)

### 2. Admin menu position 20 (core menu এর সাথে collision) — ❌
**Sheet:** "🟡 High admin menu position (20) colliding with core WordPress menus"
- [includes/class_faaAdmin.php:101](../includes/class_faaAdmin.php#L101): `'menu_position' => 20` (20 = Pages)
- **Fix:** `menu_position` সরিয়ে দিন (default: Comments এর নিচে) বা 25+ এর একটা অনন্য দশমিক মান দিন। পুরনো user এর শুধু menu এর জায়গা বদলাবে, কিছু ভাঙবে না।

### 3. "Upgrade" button CSS সব admin page এ print হয় — ❌
**Sheet:** "🟡 Upgrade button CSS on every admin page … Admin assets should load only on the plugin's own screens"
- [includes/class_faaAdmin.php:13-14](../includes/class_faaAdmin.php#L13-L14): `admin_head` এ `faa_upgrade_menu_style()` আর `faa_menu_icon_style()` — সব admin page এ `<style>` print হয়।
- Selector এখন `#menu-posts-faq_cpt` দিয়ে scope করা (অন্য menu তে লাগে না), কিন্তু output এখনো সব page এ যায়।
- **Fix:** `wp_add_inline_style('wp-admin', …)` / একটা ছোট CSS file `admin_enqueue_scripts` এ — reviewer এর কাছে "আমাদের menu item এর জন্য, সব page এ menu দেখায় তাই সব page এ" ব্যাখ্যা দেওয়া যায়, তবে inline `<style>` echo না করে enqueue করাই নিরাপদ।

### 4. CSS version প্রতি load এ বদলায় (localhost এ) — ❌
**Sheet:** "🟡 … the admin menu CSS version changed on every load"
- [faq-and-answers.php:30-35](../faq-and-answers.php#L30-L35): host `localhost` হলে `AFAQ_VERSION = time()`। Reviewer সাধারণত localhost এ test করে → সব script/style এর `?ver=` প্রতি load এ বদলায়।
- **Fix:** শুধু একটা dev constant থাকলে time() (যেমন `defined('AFAQ_DEV') && AFAQ_DEV`), নাহলে header version।

### 5. Stored XSS / CSS injection — block attribute raw HTML হিসেবে render — ❌
**Sheet:** "🟡 Shortcode-এর output escape করা হয় না" + "🟡 Style values … reached a `<style>` block unchecked (CSS injection)"
- `answer` আর open/close icon SVG string `dangerouslySetInnerHTML` দিয়ে render হয়: [src/Components/Common/Section/Content.js:77-153](../src/Components/Common/Section/Content.js#L77-L153), `ContentSix.js:20`, `themes/ThemeOne.js:61-77`, `ThemeTwo.js:71`, `ThemeSeven.js`, `ThemeEight.js`, `ThemeNine.js`, `ThemeTwelve.js`।
- Block attribute kses filter হয় না, আর [src/render.php](../src/render.php) `data-attributes` এ JSON সরাসরি পাঠায় → `unfiltered_html` ছাড়া একজন **Contributor** answer এ `<img src=x onerror=…>` রাখলে visitor বা preview করা admin এর browser এ script চলবে।
- [src/Components/Common/Style.js:42](../src/Components/Common/Style.js#L42): attribute এর color/size value দিয়ে `<style>` তৈরি — value check হয় না (CSS injection)।
- **Fix:** render.php তে `faqData[].answer/question` → `wp_kses_post()`, icon → SVG allowlist দিয়ে `wp_kses()`, CSS value → sanitize (`sanitize_hex_color` / শুধু অনুমোদিত character)। Editor এর জন্য JS এ `safeHTML` (`@wordpress/dom`)।

### 6. Password-protected FAQ shortcode দিয়ে দেখা যায় — ❌
**Sheet:** "🟡 [3d_viewer_product] showed draft, private and password-protected products …"
- [includes/class_faaPlugin.php](../includes/class_faaPlugin.php) `faq_shortcode()`: draft/private আটকায় (`'publish' !== post_status`) কিন্তু **password** check নেই → password দেওয়া FAQ এর content যেকোনো page এ `[faq id=…]` দিয়ে দেখা যায়।
- **Fix:** `if ($post && post_password_required($post)) { $post = null; }`

### 7. Translation: text domain নেই / ভুল domain / variable — ❌
**Sheet:** "🟠 Text domain plugin slug-এর সঙ্গে মেলে না" + "🟡 Translation function-এ text domain নেই, বা variable দেওয়া"
- PHP: ৪১৪টা string সব `faq-and-answers` ✅
- **নিজের `src` এ:**
  - Domain নেই: [src/Components/Backend/Settings/Style/Style.js:49,57](../src/Components/Backend/Settings/Style/Style.js#L49) (`__("Row Gap")`, `__("Column Gap")`)
  - ভুল domain `'faa'`: [src/utils/options.js:4-5](../src/utils/options.js#L4-L5) + `Style.js` এ
  - ভুল domain `'advanced-post-block'`: [src/shortcode/shortcode.js:9,11](../src/shortcode/shortcode.js#L9)
  - Variable + ভুল domain: [src/utils/panel/ThemeSwitcher.js:53](../src/utils/panel/ThemeSwitcher.js#L53) `__(buttonLabel, "counters-block")`
- **bpl-tools (build এ bundle হয়ে আসে):** ~২৩৭টা `__()` এ domain নেই — Admin/Pricing (41), FeatureCompare (32), utils (30), Typography (23), OurPlugins (22), TemplateLibrary (16), Deprecated controls, Background, MediaControl ইত্যাদি।
- **`languages/` folder:** পুরনো `b-blocks.pot`, `b-blocks-en_US.po/.mo`, `faq-and-answers-b-blocks-*.json`, `faa-b-blocks-*.json` — slug এর সাথে মেলে না। `package.json` এর `i18n-pot` script ও `b-blocks` domain এ pot বানায়।
- **Fix:** src এর ৯টা জায়গা ঠিক করুন; bpl-tools এ textDomain prop/সব call এ domain; পুরনো `languages/*b-blocks*` file মুছুন (wp.org নিজেই translation দেয়), `i18n-pot` script কে `faq-and-answers` domain এ আনুন।

### 8. ABSPATH guard নেই এমন PHP file — ❌
**Sheet:** "🟡 Direct file access allowed … Every PHP file needs the ABSPATH guard"
- `build/admin-dashboard.asset.php`, `build/index.asset.php`, `build/shortcode.asset.php`, `build/template-library.asset.php`, `build/view.asset.php` (wp-scripts generated)
- `vendor/freemius-lite/`: `start.php`, `index.php`, `inc/Base/FS_Lite.php`, `inc/Base/FSActivate.php`, `inc/Base/Freemius_Lite.php`, `build/admin-notice.asset.php`, `build/opt-in-form.asset.php`
- **Fix:** freemius-lite repo তে guard যোগ করে নতুন SDK bundle করুন; asset.php এর জন্য build এর পরে guard বসানোর ছোট script (`postbuild`)।

### 9. Freemius-lite: bulk activation এর পরেও opt-in redirect + সব admin page এ script — ❌
**Sheet:** "🟡 Setup redirect after bulk activation … the Freemius opt-in redirect also fired after bulk activation; plugin CSS/JS also loaded on plugins.php"
- [vendor/freemius-lite/inc/Base/FSActivate.php:251-258](../vendor/freemius-lite/inc/Base/FSActivate.php#L251-L258) `admin_head()`: activation এর পর প্রথম admin page এ JS redirect — bulk activation (`activate-multi`) check নেই।
- `enqueue_assets()` (line 298): `build/admin-notice.js` **সব admin page এ** load; `fs_admin_notice()` সব page এ div print করে।
- **Fix (freemius-lite repo তে):** bulk activation / network admin / AJAX / WP-CLI এ redirect না করা; admin-notice.js শুধু notice থাকলে বা নিজের screen এ।

### 10. Readme এর Description + অন্যান্য section ২৫০০ শব্দের কাছাকাছি — ❌ (Warning)
**Sheet:** "🟠 Readme Description + External Services + Third-Party sections near the 2,500-word cap … overflow is cut from the end"
- Description ≈ **১৯১৪** + Source Code ≈ **১১৩** + External services ≈ **৪৫৭** = **≈ ২৪৮৪ শব্দ**। শেষ থেকে কাটা হলে External services section (reviewer যেটা খুঁজবে) কেটে যেতে পারে।
- **Fix:** Description এর লম্বা Pro feature list (Ask AI, WooCommerce, Interactive FAQ…) ছোট করুন।

### 11. Outdated bundled library — ❌ (ছোট)
**Sheet:** "🟡 Outdated 3rd-party libraries … Update to the latest stable version"
- `react-router-dom` 7.9.4 → latest **7.18.7** (admin-dashboard.js এ bundle হয়)
- `@wordpress/scripts` 27.9.0 → 35.0.0 (dev tool, zip এ যায় না, তবে build output পুরনো toolchain এর)
- `package.json` এ `"bundle": "^2.1.0"` dependency — ব্যবহার হয় বলে মনে হয় না, সরানো যায়।

---

## ⚠️ Risk (reviewer flag করতে পারে)

| # | Risk | কোথায় |
|---|---|---|
| R1 | Activate করলে অন্য plugin deactivate (Sheet: "3D Viewer activate করলে Premium deactivate") — freemius-lite এর `set_basename()` `faq-and-answers-pro/` কে deactivate করে। সাধারণ load order এ (pro আগে load হয়) চলে না, কিন্তু code free plugin এ আছে | [vendor/freemius-lite/start.php:57-65](../vendor/freemius-lite/start.php#L57-L65) |
| R2 | Freemius SDK collision protection (Sheet: "Freemius SDK loaded without collision/namespace protection") — `FS_Lite`, `FSActivate`, `Freemius_Lite` global unprefixed class; শুধু `BPluginsFSLite` check, তাই অন্য bPlugins plugin এর পুরনো SDK আগে load হলে সেটাই চলে (version negotiation নেই) | `vendor/freemius-lite/` |
| R3 | Source repo mismatch (Sheet: "readme যে GitHub tag দেখায় সেটা নেই") — GitHub `bPlugins/freemius-lite` এ SDK **2.1.1**, plugin এ **2.1.3** | readme `== Source Code ==` |
| R4 | Opt-in form এর logo `ps.w.org` থেকে (Sheet: "Pricing logo loaded from ps.w.org") | `vendor/freemius-lite/build/opt-in-form.js` |
| R5 | Template Library: যেকোনো `edit_posts` user search করলে নতুন transient তৈরি হয় (key = md5(url)) — key/expiry user ঠিক করতে পারে না, তাই Sheet এর issue না, তবে অনেক transient জমতে পারে | [includes/Templates/Templates.php:179](../includes/Templates/Templates.php#L179) |

---

## পুরো Sheet এর সাথে মিলানো (৫৭টা issue)

| # | Sheet Issue (সংক্ষেপে) | এই plugin এ | Note |
|---|---|---|---|
| 1 | Block apiVersion 2 (WP 7.0 এ 3 লাগবে) | ✅ নেই | `block.json` এ `apiVersion: 3` |
| 2 | Remote media (Unsplash, MDN, Imgur, ibb, vidstack, picsum, cdnjs…) | ✅ Fixed | local `assets/images/samples`; build এ শুধু legacy URL → local map করার code |
| 3 | Compiled JS/CSS এর source / GitHub tag নেই | ✅ Fixed / ⚠️ R3 | `src/` + readme Source Code; freemius-lite repo পুরনো |
| 4 | Consent ছাড়া Google Fonts (admin এ Roboto/Lato) | ❌ **আছে** | উপরে #1 |
| 5 | TikTok embed.js সব page এ | ➖ N/A | শুধু icon library তে TikTok icon এর নাম |
| 6 | GPL incompatible (GSAP, Fancybox) | ➖ N/A | নেই |
| 7 | Readme feature এর code SVN এ নেই / file missing | ✅ নেই | সব `require` এর file আছে; `.distignore` এ দরকারি file বাদ যায় না |
| 8 | Template Library opt-in ছাড়া search term + site URL পাঠায় | ✅ Fixed | opt-in, site URL পাঠায় না |
| 9 | Trialware (locked feature) | ✅ Fixed | solve.md #1-7 |
| 10 | CDN থেকে remote JS/CSS/font | ✅ নেই | (শুধু #4 এর Google Fonts) |
| 11 | bfields library ভুল জায়গায় | ➖ N/A | |
| 12 | Analytics/feed কৃত্রিম cap | ✅ নেই | Schema limit আগেই সরানো; item limit নেই |
| 13 | Review link শুধু 5-star filter এ | ✅ নেই | `reviews/#new-post` |
| 14 | `WP_PLUGIN_DIR` / `WP_PLUGIN_URL` সরাসরি | ✅ নেই | `plugin_dir_path/url` ব্যবহার |
| 15 | Text domain slug এর সাথে মেলে না | ❌ **আছে** | উপরে #7 |
| 16 | `Requires at least` invalid / header এ নেই | ✅ নেই | header + readme দুটোতেই `6.5` |
| 17 | AJAX dynamic method → infinite recursion | ✅ নেই | dynamic dispatch নেই |
| 18 | Shortcode output escape হয় না | ❌ **আছে** | উপরে #5 |
| 19 | Magnific Popup (unmaintained) | ➖ N/A | |
| 20 | Translation এ domain নেই / variable | ❌ **আছে** | উপরে #7 |
| 21 | Save/AJAX এ capability check নেই | ✅ নেই | সব AJAX এ nonce + capability (`manage_options` / `edit_posts` / `edit_post`) |
| 22 | Activate করলে অন্য plugin বন্ধ / consent ছাড়া YouTube iframe | ⚠️ R1 | YouTube iframe নেই (helper আছে, কোনো video নেই) |
| 23 | Cache key/expiry যে কেউ ঠিক করে | ✅ নেই | ⚠️ R5 দেখুন |
| 24 | Outdated 3rd-party library | ❌ **আছে** (ছোট) | উপরে #11 |
| 25 | Undocumented external service | ✅ Fixed | readme External services |
| 26 | Core file সরাসরি load | ✅ Fixed | `require_once` + function_exists |
| 27 | Form block দিয়ে user register | ➖ N/A | |
| 28 | `register_setting()` sanitize নেই | ✅ নেই | `register_setting` ব্যবহার নেই |
| 29 | `ob_start()` বন্ধ হয় না | ✅ নেই | ব্যবহার নেই |
| 30 | Admin menu position 20/15/14 | ❌ **আছে** | উপরে #2 |
| 31 | ABSPATH guard নেই | ❌ **আছে** | উপরে #8 |
| 32 | HEREDOC syntax | ✅ নেই | |
| 33 | Freemius SDK collision protection নেই | ⚠️ R2 | |
| 34 | Editor option prefix বেছে অন্য plugin এর option overwrite | ✅ নেই | `FAVORITES_PREFIX = 'afaq'` fixed |
| 35 | Bulk activation এ redirect / admin CSS সব page এ / version প্রতি load এ বদলায় | ❌ **আছে** | উপরে #3, #4, #9 |
| 36 | Draft/private/password-protected shortcode দিয়ে দেখা যায় | ❌ **আছে** (password) | উপরে #6; draft/private আগেই বন্ধ |
| 37 | Style value unchecked → CSS injection | ❌ **আছে** | উপরে #5 |
| 38 | Shortcode এ যেকোনো block / যেকোনো post ID render | ✅ নেই | শুধু `faq_cpt` + published |
| 39 | `Requires PHP` নেই / নতুন PHP syntax | ✅ Fixed | `Requires PHP: 7.4`; PHPCompatibility 7.4+ এ 0 issue |
| 40 | WP_DEBUG এ activation clean না | ✅ Fixed | live test clean |
| 41 | SweetAlert2 remote call | ➖ N/A | |
| 42 | uniqueId quote ছাড়া attribute এ | ✅ নেই | render.php তে quote + `esc_attr` |
| 43 | Dashboard demo iframe undocumented | ✅ Fixed | readme তে demo.bplugins.com |
| 44 | Readme Terms/Privacy link 404 | ✅ নেই | ২৬টা link চেক — কোনো 404 নেই (Unsplash/gnu/buymeacoffee শুধু bot block করে) |
| 45 | `schemas.xmlsoap.org` | ➖ N/A | |
| 46 | Resubmission checklist | ⏳ বাকি | solve.md #16 (SVN + reply) |
| 47 | Public analytics collector এ fake data | ➖ N/A | free এ analytics নেই |
| 48 | CPT `template_lock 'all'` | ✅ Fixed | |
| 49 | Readme / Template Library তে Pro template "locked" লেখা | ✅ নেই | pro template দেখায়ই না; readme তে শুধু changelog এ "Locked … removed" |
| 50 | Unused lock code/CSS (`.bplProIdentifier`, `.labelPro`, Pro badge) | ✅ নেই | build CSS এ নেই; `.isPro` শুধু Pricing card এর style |
| 51 | googleusercontent থেকে ছবি, readme অন্য কথা বলে | ➖ N/A | |
| 52 | Readme বলে "administrators" কিন্তু page `edit_posts` এ খোলা | ✅ নেই | Dashboard `manage_options` |
| 53 | Codestar free/premium edition link | ➖ N/A | |
| 54 | Readme ২৫০০ শব্দের কাছাকাছি | ❌ **আছে** | উপরে #10 |
| 55 | Fix শুধু free plugin এ | ℹ️ Note | Pro plugin এ আলাদা কাজ (pro theme/template/block filter) |
| 56 | ps.w.org logo; Freemius pricing (GA + remote checkout) undocumented | ⚠️ R4 | Freemius checkout readme তে documented; GA নেই |
| 57 | Podcast AJAX nopriv / SSRF / SSL verify off | ✅ নেই | `nopriv` নেই; freemius-lite `sslverify => true` |

---

## সারাংশ

- **❌ আছে: ১১টা** — Google Fonts (admin), menu position, admin CSS সব page এ, version time(), XSS/CSS injection, password-protected shortcode, text domain, ABSPATH guard, freemius-lite redirect/script, readme শব্দ সংখ্যা, outdated library।
- **⚠️ Risk: ৫টা** — freemius-lite (deactivate, collision, repo version, ps.w.org), transient।
- **সবচেয়ে জরুরি (closure এর "main reason" ধরনের):** #1 Google Fonts, #5 XSS, #7 text domain, #8 ABSPATH, #2 menu position।
- freemius-lite আর bpl-tools এর issue গুলো shared code — ঠিক করলে অন্য bPlugins plugin এর review ও সহজ হবে।
