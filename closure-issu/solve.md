# Awesome FAQ (faq-and-answers) — Closure Issue Solve Status

Review ID: `GUIDELINES ❗LIC-TRK-SRC-ACT faq-and-answers/bplugins/4Dec26/T1 4Dec26/4.5A1`
Deadline: closure 4 Dec 2026 → **2 Feb 2027 এর আগে** নতুন version SVN এ দিতে হবে।
Verify করার তারিখ: 5 Dec 2026 (বর্তমান code এ grep + `php -l` দিয়ে চেক করা)।

বিস্তারিত plan / আগের অবস্থা: [plan.md](plan.md)

---

## 🔁 Re-check — Closure email এর প্রতিটা point (5 Dec 2026, দ্বিতীয় বার)

বর্তমান code এ আবার grep + Plugin Check (`Success: Checks complete. No errors found.`) দিয়ে মেলানো।

### Email এ সরাসরি দেখানো issue

| # | Email এর issue | Status | প্রমাণ (বর্তমান code) |
|---|---|---|---|
| 1 | 🔴 Trialware: `afaq_create_post_type` FAQ post কে একটা block এ lock করে | ✅ Solved | [class_faaAdmin.php:107](../includes/class_faaAdmin.php#L107) শুধু `template`, `template_lock` নেই; `afaq_cpt_allowed_blocks` filter |
| 2 | 🔴 Trialware: built-in feature license দিয়ে lock (email: "review the entire code") | ✅ Solved | `src`/`includes`/PHP এ `AFAQ_HAS_PRO`, `scdIsPipeChecker`, `BControlPro`, `nf_max_depth`, "requires a Pro license" নেই। বাকি `isPremium`/`ProModal`/`premiumProps` শুধু bpl-tools shared component এর prop (free কখনো পাঠায় না → কোনো limit নেই); `src/Admin/utils/blocks.js` এর `isPremium` = Pro plugin এর block এর listing + "Get Pro" link |
| 3 | 🔴 Trialware: premium code free zip এ (`faq-wc-editor.js`, `ask-ai-promo`, `class-faa-promo-link.php`, `PatternSet.php`) | ✅ Solved | চারটাই আর নেই |
| 4 | 🔴 Phoning home: Template Library opt-in ছাড়া search term পাঠায় | ✅ Solved | `afaq_remote_templates` default off ([Templates.php:50-58](../includes/Templates/Templates.php#L50-L58)); confirm dialog সহ admin চালু করলে তবেই call; site URL পাঠায় না |
| 5 | 🔴 Source code নেই (18 incidences) | ✅ Solved | `src/` plugin এ আছে; readme `== Source Code ==` এ ৩টা public repo + build steps ([readme.txt:283-296](../readme.txt#L283-L296)) |
| 6 | Remote files: Unsplash (`PatternSet.php`, `build/index.js`, `faq-wc-editor.js`), MDN video | ✅ Solved | কোনো `images.unsplash.com` / MDN URL load হয় না; ছবি `assets/images/samples/` এ; পুরনো saved URL → local এ map |
| 7 | Undocumented service: Gemini | ✅ Solved | AI feature remove, `generativelanguage`/`gemini` code এ নেই |
| 8 | Undocumented service: Freemius checkout | ✅ Solved | readme `= Freemius … =` (Terms + Privacy) |
| 9 | Undocumented service: api.bplugins.com product data | ✅ Solved | readme `= bPlugins product API =` |
| 10 | Undocumented service: demo.bplugins.com iframe | ✅ Solved | readme `= bPlugins demo site =` |
| 11 | Undocumented service: templates.bplugins.com | ✅ Solved | readme `= bPlugins Template Library =` |
| 12 | Core file: `include ABSPATH . 'wp-admin/includes/image.php'` | ✅ Solved | [Image.php:166](../includes/Templates/Image.php#L166) `require_once` + `function_exists` check |
| 13 | Activation: `Requires PHP` নেই (typed property) | ✅ Solved | header + readme `Requires PHP: 7.4`; PHPCompatibility 7.4+ এ 0 issue |
| 14 | Version / Stable tag নতুন | ✅ Solved | `Version: 2.5.7`, `Stable tag: 2.5.7` |

### Email এর Activation checklist (প্রতিটা bullet)

| Checklist | Status | Note |
|---|---|---|
| WP_DEBUG এ fatal/warning/notice ছাড়া activate | ✅ | deactivate → activate test clean |
| DB table ঠিকভাবে তৈরি | ➖ | plugin কোনো table বানায় না |
| Activation কিছু print করে না | ✅ | |
| দরকারি জিনিস (PHP/WP version) আগে check | ✅ | header এ `Requires PHP` / `Requires at least` |
| Script/style শুধু নিজের screen এ, CSS selector scoped | ✅ (plugin) / ⚠️ freemius-lite | নিজের JS/CSS শুধু `faq_cpt` আর Dashboard screen এ ✅, `shortcode.css` `.bPlAdminShortcode` দিয়ে scoped ✅। কিন্তু: (ক) `faa_upgrade_menu_style()` + `faa_menu_icon_style()` `admin_head` এ **সব admin page এ** `<style>` print করে ([class_faaAdmin.php:13-14](../includes/class_faaAdmin.php#L13-L14)) — selector `#menu-posts-faq_cpt` দিয়ে scoped, শুধু নিজের menu item এ লাগে; (খ) freemius-lite `admin-notice.js` সব admin page এ load হয় (`vendor/freemius-lite/inc/Base/FSActivate.php:298`) |
| Activation নিজে থেকে external server এ যোগাযোগ করে না | ✅ | freemius-lite event শুধু opt-in থাকলে; template call শুধু opt-in এ। (activation এর পর opt-in page এ redirect হয়, সেই page এ logo `ps.w.org` থেকে — WordPress.org নিজের CDN) |

### এখনো খোলা (email এর সাথে সম্পর্কিত)

1. ✅ **Admin CSS সব page এ — Solved:** `admin_head` এর দুটো `<style>` hook (`faa_upgrade_menu_style`, `faa_menu_icon_style`) মুছে ফেলা হয়েছে; Upgrade button আর Add New arrow এর style এখন menu label এর inline `style` attribute এ ("Demo & Help" এর মতো) — [includes/class_faaAdmin.php](../includes/class_faaAdmin.php)। Test: অন্য admin page এ plugin এর কোনো CSS/JS নেই, `admin_head` এ plugin এর কিছু print হয় না, button দেখতে আগের মতো।
2. ⚠️ **freemius-lite:** `admin-notice.js` সব page এ + bulk activation এর পরেও opt-in redirect — SDK repo তে ঠিক করতে হবে।
3. ✅ **Admin dashboard এর Google Fonts — Solved:** bpl-tools (shared, বদলানো হয়নি) এর `@import` build এর সময় সরানো হয় — নতুন [build-tools/strip-remote-font-imports-plugin.js](../build-tools/strip-remote-font-imports-plugin.js), [webpack.config.js](../webpack.config.js) এ যোগ; dashboard এখন WordPress admin এর system font stack ব্যবহার করে ([src/Admin/dashboard.scss](../src/Admin/dashboard.scss))। `npm run build` (production) এর পর কোনো CSS এ `fonts.googleapis` নেই; শুধু block এর Typography এ user Google font বাছলে load হয় (readme তে documented)।
4. ⏳ GitHub push (`faq-and-answers-free` + `freemius-lite` 2.1.3), SVN `trunk` + `tags/2.5.7`, reviewer reply।

বাকি technical issue (email এর বাইরে, Sheet থেকে) → [all.md](all.md)।

---

## সারাংশ

| # | Email এর Issue | Status |
|---|---|---|
| 1 | Trialware — FAQ CPT single block এ lock (`afaq_create_post_type`) | ✅ Done |
| 2 | Trialware — Pro theme lock (editor + frontend overlay) | ✅ Done |
| 3 | Trialware — `BControlPro` locked control (Schema max, Column, Classic Editor) | ✅ Done |
| 4 | Trialware — Template Library তে pro template lock | ✅ Done |
| 5 | Trialware — AI Generate (premium only) | ✅ Done |
| 6 | Trialware — `isPremium` / `AFAQ_HAS_PRO` / `scdIsPipeChecker` gating, locked preview page | ✅ Done |
| 7 | Trialware — premium JS (`faq-wc-editor.js`, `ask-ai-promo`) free zip এ | ✅ Done |
| 8 | Phoning home — Template Library opt-in ছাড়া bPlugins server এ search পাঠায় | ✅ Done |
| 9 | Source code — compiled JS/CSS এর source নেই | ✅ Done |
| 10 | Remote files — Unsplash image, MDN video | ✅ Done |
| 11 | Undocumented external service (Templates, api.bplugins, Freemius, demo, Gemini) | ✅ Done |
| 12 | Core file plain `include` (`Image.php`) | ✅ Done |
| 13 | Activation — `Requires PHP` header নেই (typed property) | ✅ Done |
| 14 | Version bump (`Version` + `Stable tag`) + changelog | ✅ Done |
| 15 | Plugin Check + PHPCS + WP_DEBUG test | ✅ Done |
| 15a | Plugin Check warning: plugin name mismatch, `$attributes`, `faa_fs` prefix | ✅ Done |
| 16 | SVN upload (trunk + tag) + email reply | ❌ বাকি |

---

## 1. FAQ CPT single block এ lock — ✅ Done

**Email:** `FaaAdmin::afaq_create_post_type` free FAQ post কে একটা FAQ block এ lock করে, core block যোগ করা যায় না।

**কীভাবে solve:**
- `$is_premium` check সরানো, সবার জন্য template `[['faa/faq-and-answers']]`।
- `template_lock => 'all'` পুরোপুরি সরানো → heading, paragraph, image ইত্যাদি core block যোগ করা যায়।
- `afaq_allowed_block_types()` থেকে premium block merge সরানো; pro plugin এর জন্য নতুন filter `afaq_cpt_allowed_blocks` (license check ছাড়া)।

**File:** [includes/class_faaAdmin.php:76](../includes/class_faaAdmin.php#L76), [includes/class_faaAdmin.php:107](../includes/class_faaAdmin.php#L107)

**Verify:** `grep template_lock|is_premium|faa_is_premium includes` → কিছু নেই।

---

## 2. Pro theme lock — ✅ Done

**কীভাবে solve:** ৫টা pro theme (themeFive, themeSeven, themeEight, themeTwelve, themeFourteen) এর code free থেকে সম্পূর্ণ delete। Lock icon, `isPro` flag, frontend "🚫 Premium Theme" overlay, `proThemes` array সব সরানো। Free এ এখন ৭টা theme, সবগুলো পুরো কাজ করে।

**File:**
- `src/Components/Common/themes/` (pro theme component delete)
- `src/Components/Common/ThemeSwitch/ThemeSwitch.js`
- [src/utils/options.js](../src/utils/options.js), [src/utils/panel/ThemeSwitcher.js](../src/utils/panel/ThemeSwitcher.js), [src/utils/functions.js](../src/utils/functions.js)
- [src/view.js](../src/view.js), [src/style.scss](../src/style.scss)
- [includes/Templates/BuiltIn.php](../includes/Templates/BuiltIn.php) (`uses_missing_theme()` — missing theme এর template বাদ)

**Verify:** `build/*.js` এ `Premium Theme` / `requires a Pro license` নেই (শুধু dashboard changelog text এ "Add One Premium Theme" লেখা — lock না)।

---

## 3. `BControlPro` locked control — ✅ Done

**কীভাবে solve:** Locked control গুলো সরিয়ে শুধু text notice:
- Max FAQ Items for Schema → সরানো; **Schema এখন সব প্রশ্ন নেয়** (আগে ৪টায় limit ছিল)
- Layout Column → সরানো (Row/Column gap থাকছে)
- Classic Editor for Answer → সরানো, Answer সবসময় Textarea
- `ProModal`, `setIsProModalOpen`, `premiumProps`, `BControlPro` import সব সরানো

**File:** [src/Components/Backend/Settings/General/General.js](../src/Components/Backend/Settings/General/General.js), [src/Components/Backend/Settings/Style/Style.js](../src/Components/Backend/Settings/Style/Style.js), [src/Components/Backend/Settings/FaqItemPanel/FaqItemPanel.js](../src/Components/Backend/Settings/FaqItemPanel/FaqItemPanel.js), `src/Components/Backend/Settings/Settings.js`, `src/Components/Frontend/Schema.js`

**Verify:** `build/*.js` এ `setIsProModalOpen`, `bplProIdentifier` নেই।

---

## 4. Template Library pro template lock — ✅ Done

**কীভাবে solve:**
- Built-in pro template free থেকে সরানো।
- Remote server থেকে আসা `pro` category template PHP তেই filter করে বাদ (`without_pro()`), তাই library তে যা দেখায় সব import করা যায়।
- bpl-tools এর shared `Templates` component এ `hasAccess = isPremium || !isPro` code আছে, কিন্তু কোনো pro item সেখানে পৌঁছায় না → কিছু lock হয় না।

**File:** [includes/Templates/Templates.php:205-232](../includes/Templates/Templates.php#L205-L232), [includes/Templates/BuiltIn.php](../includes/Templates/BuiltIn.php)

---

## 5. AI Generate (premium only) — ✅ Done

**কীভাবে solve:** পুরো AI generate feature (button, endpoint, Gemini error handling) free থেকে remove।

**Verify:** `src`, `includes`, `build` এ `generativelanguage` / `gemini` নেই। Dashboard ও readme তে AI শুধু Pro feature হিসেবে লেখা (info/link — allowed)।

---

## 6. `isPremium` / `AFAQ_HAS_PRO` / `scdIsPipeChecker` gating + locked preview page — ✅ Done

**কীভাবে solve:**
- `afaq_nf_max_depth()` (premium 3 / free 1) সরানো।
- Locked preview page (Analytics, Product FAQs, Ask AI, Form Submissions) free build থেকে delete।
- `AFAQ_HAS_PRO`, `scdIsPipeChecker`, `isPremium` gating free code থেকে সরানো।
- বাকি `isPremium` শুধু bpl-tools এর shared dashboard component এ — free plugin prop পাঠায় না, তাই সবসময় false; শুধু "Get Pro" link / Pro badge দেখায়। Dashboard এর Blocks page এ pro block গুলো শুধু listing + "Get Pro" link — সেই block এর কোনো code free এ নেই ([src/Admin/utils/blocks.js](../src/Admin/utils/blocks.js))।

**Verify:** `src` + `includes` + `*.php` এ `AFAQ_HAS_PRO|scdIsPipeChecker|BControlPro|ProModal|nf_max_depth` নেই।

---

## 7. Premium JS free zip এ — ✅ Done

**কীভাবে solve:** `build/faq-wc-editor.js`, `build/ask-ai-promo/`, `class-faa-promo-link.php`, `PatternSet.php` সব free থেকে delete। Black Friday deal page / promo code ও সরানো।

**Verify:** এই নামগুলোর কোনো file বা reference plugin এ নেই।

---

## 8. Phoning home — Template Library — ✅ Done

**কীভাবে solve:**
- নতুন option `afaq_remote_templates`, **default off**। Off থাকলে শুধু bundled template দেখায়, server এ কোনো call যায় না।
- Editor এ Template Library button এর পাশে "cloud" button (শুধু `canManage` admin)। চালু করার আগে confirm dialog এ পরিষ্কার লেখা — কোন server, কী data (type, category, search text) যায়। যেকোনো সময় off করা যায়।
- Activation এ কোনো remote call নেই।

**File:** [includes/Templates/Templates.php:43-58](../includes/Templates/Templates.php#L43-L58) (`REMOTE_OPTION`, `remote_enabled()`), [src/template-library/TemplateLibrary.js:29-90](../src/template-library/TemplateLibrary.js#L29-L90)

---

## 9. Source code নেই — ✅ Done

**কীভাবে solve:**
- `src/` folder plugin এর মধ্যেই আছে।
- readme তে নতুন `== Source Code ==` section: public repo link + bpl-tools repo link + build এর ধাপ (`npm install`, `npm run build`)।
- Repo দুটো public কিনা চেক করা হয়েছে: `github.com/bPlugins/faq-and-answers-free` → 200, `github.com/bPlugins/bpl-tools` → 200।
- `package.json` এর description ও license (`GPL-3.0-or-later`) ঠিক করা।

**File:** [readme.txt:283](../readme.txt#L283), [package.json](../package.json)

> ⚠️ SVN এ দেওয়ার আগে নিশ্চিত হোন GitHub repo তে **এই latest src** push করা আছে — reviewer link খুলে code মিলিয়ে দেখবে।

---

## 10. Remote files (Unsplash / MDN video) — ✅ Done

**কীভাবে solve:**
- Unsplash sample image ৪টা local এ bundle: `assets/images/samples/faq-sample-1.webp` … `faq-sample-4.webp`। Default data এ এখন local URL।
- `PatternSet.php` (Unsplash URL builder) আর MDN flower.mp4 ব্যবহার করা pattern free থেকে সরানো (Interactive FAQ pro block এর অংশ ছিল)।
- readme তে `== Credits ==` এ Unsplash License উল্লেখ।

**File:** `assets/images/samples/`, [readme.txt:327](../readme.txt#L327)

**Verify:** `src`, `includes`, `build` এ `images.unsplash.com` / `interactive-examples.mdn` নেই। (`build/admin-dashboard.js` এ শুধু bpl-tools এর YouTube embed helper আছে, কোনো YouTube video URL দেওয়া নেই।)

---

## 11. Undocumented external service — ✅ Done

**কীভাবে solve:** readme তে `== External services ==` section — প্রতিটা service এর কী কাজ, কী data, কখন যায়, Terms + Privacy link:

| Service | কখন call হয় |
|---|---|
| bPlugins Template Library (`templates.bplugins.com`) | শুধু admin opt-in করলে |
| bPlugins product API (`api.bplugins.com`) | admin Pricing / Feature Comparison page খুললে |
| Freemius (opt-in + checkout) | usage tracking default off; checkout শুধু Buy click এ |
| Google Fonts | user Google font বাছাই করলে |
| bPlugins demo site (`demo.bplugins.com`) | admin demo খুললে |

- Gemini / AI: AI feature free থেকে remove করা হয়েছে, তাই documentation দরকার নেই।

**File:** [readme.txt:296-325](../readme.txt#L296-L325)

---

## 12. Core file plain `include` — ✅ Done

**কীভাবে solve:** `include ABSPATH . 'wp-admin/includes/image.php'` → `function_exists('wp_generate_attachment_metadata')` check সহ `require_once`, এবং load করার পরেই সেই function ব্যবহার।

**File:** [includes/Templates/Image.php:165-173](../includes/Templates/Image.php#L165-L173)

---

## 13. Activation — `Requires PHP` নেই — ✅ Done

**কীভাবে solve:** Main header এ `Requires PHP: 7.4` আর `Requires at least: 6.5` যোগ; readme তেও একই। `class-faa-promo-link.php` (typed property) file টা free থেকে delete।
- Admin script/style শুধু নিজের screen এ load হয় (`faq_cpt` post type ও `faq_cpt_page_faq_Dashboard`) — [includes/class_faaPlugin.php](../includes/class_faaPlugin.php) `adminEnqueueScripts()`।
- সব PHP file এ `php -l` → কোনো syntax error নেই।

**File:** [faq-and-answers.php:6-7](../faq-and-answers.php#L6-L7), [readme.txt:6-7](../readme.txt#L6-L7)

---

## 14. Version bump + changelog — ✅ Done

**কীভাবে solve:**
- `Version: 2.5.7` + fallback literal `'2.5.7'` — [faq-and-answers.php:5](../faq-and-answers.php#L5)
- `Stable tag: 2.5.7` — [readme.txt:5](../readme.txt#L5); `package.json` version 2.5.7
- Changelog এ `= 2.5.7 =` entry (lock সরানো, CPT unlock, schema limit, template opt-in, local image, readme) + `== Upgrade Notice ==` এ 2.5.7।

---

## 15. Plugin Check + PHPCS + WP_DEBUG test — ✅ Done (5 Dec 2026)

**Plugin Check (wp-cli, `--include-experimental`):** `Success: Checks complete. No errors found.`
- শুধু hidden dev file (`.eslintrc.js`, `.phpcs.xml`, `.gitignore`) এ error আসে — এগুলো SVN zip এ যাবে না ([.distignore](../.distignore) এ বাদ দেওয়া)।

**PHPCS + WPCS 3.x** (Security EscapeOutput / Nonce / Sanitize, DB, PrefixAllGlobals `afaq`, I18n, GlobalVariablesOverride, AlternativeFunctions, DevelopmentFunctions): **0 error, 0 warning**।
**PHPCompatibilityWP (PHP 7.4+):** 0 issue।

**Runtime test (Local site, `error_reporting=-1`):**
- Deactivate → Activate: কোনো error / output নেই।
- Block render (default + sample image), `[faq id=…]` shortcode — কোনো notice নেই।
- CPT `template_lock` = false। Admin menu তে "Upgrade to Pro" link ঠিক আছে।

### 15a. Plugin Check এর নতুন warning গুলো — ✅ Done

| Warning | কীভাবে solve | File |
|---|---|---|
| `mismatched_plugin_name` — readme নাম আর header নাম আলাদা | Header `Plugin Name` = readme এর নাম "Awesome FAQ – answer questions before customers ask" (wp.org listing এর নাম অপরিবর্তিত থাকে) | [faq-and-answers.php:3](../faq-and-answers.php#L3) |
| `$attributes` non-prefixed global (render.php) | WordPress এর দেওয়া `$attributes` আর বদলানো হয় না; resolved copy `$afaq_attributes`, id `$afaq_id` | [src/render.php](../src/render.php), [build/render.php](../build/render.php) |
| `faa_fs`, `$faa_fs`, `faa_fs_loaded` non-prefixed | **Rename করা হয়নি** (নিচে কারণ) — documented `phpcs:ignore` comment যোগ | [faq-and-answers.php:45-81](../faq-and-answers.php#L45-L81) |
| (strict WPCS) `FaaPlugin`, `FaaAdmin`, `FaaAjax` class prefix নেই | `AFAQ_Plugin`, `AFAQ_Admin`, `AFAQ_Ajax` এ rename | `includes/class_faa*.php`, `faq-and-answers.php` |
| (strict WPCS) `$submenu` override | নিজের menu তে একটা item যোগ / icon — `add_submenu_page()` `#/pricing` hash URL নিতে পারে না, তাই justified `phpcs:ignore` | [includes/class_faaAdmin.php](../includes/class_faaAdmin.php) |
| (আগের recommendation) admin menu CSS সব plugin এ লাগতে পারত | Selector `#menu-posts-faq_cpt` দিয়ে scope | [includes/class_faaAdmin.php](../includes/class_faaAdmin.php) |

### পুরনো user / site break — কী কী চেক করা হয়েছে

- **`faa_fs` কেন rename করা হয়নি:** Awesome FAQ Pro plugin ও ঠিক `faa_fs()` define করে। `faq-and-answers-pro/` আগে load হয়, তারপর free plugin `function_exists('faa_fs')` দেখে `set_basename()` করে থেমে যায়। Free এ নাম বদলালে Pro + Free এক সাথে load হবে → একই class দুইবার declare → **fatal error, site break**। তাই নাম রাখা হয়েছে।
- **Class rename নিরাপদ:** Pro active থাকলে free এর class কখনো load হয় না; class নাম কোথাও database এ save হয় না; Pro এর code free এর class call করে না (grep করে দেখা)।
- **Plugin নাম বদল:** Plugin এর পরিচয় folder/file (`faq-and-answers/faq-and-answers.php`) দিয়ে — নাম বদলালে active state, settings, Freemius data কিছুই বদলায় না।
- **পুরনো saved Unsplash image URL:** block render এ local `assets/images/samples/*.webp` এ map হয় — test এ verify করা।
- **Schema:** আগে ৪টা, এখন সব প্রশ্ন — শুধু বেশি data, কিছু ভাঙে না।
- **Pro block দিয়ে বানানো FAQ post** (যেমন `faa/tabbed-faq`, `faa/nested-faq`): Pro ছাড়া free plugin এ সেগুলো খালি দেখায় (WordPress unregistered block skip করে) — কোনো error নেই। Free-only user এর এমন block কখনো ছিল না।
- **Online templates option** (`afaq_remote_templates`) নতুন user এর জন্য default off; যার আগেই চালু করা আছে তার জন্য চালু থাকে।

---

## Final audit (release এ যাবে এমন ১৬৯টা file) — 5 Dec 2026

| চেক | ফল |
|---|---|
| Lock word (`is_premium`, `AFAQ_HAS_PRO`, `hasAccess`, `template_lock` …) | plugin code এ নেই। শুধু bpl-tools shared `Templates` component (pro item কখনো আসে না) আর freemius-lite SDK এর stub (`lc` সবসময় null → `is_premium()` সবসময় false, কোনো license check নেই) |
| Remote host | সব readme তে documented (bplugins, api/templates/demo.bplugins, Freemius, Google Fonts)। Unsplash / MDN নেই |
| Core include / eval / base64 | নেই |
| ABSPATH guard | সব PHP file এ আছে |
| Unprefixed option / AJAX / REST | নেই |
| Freemius-lite tracking | activation / deactivation / uninstall event শুধু opt-in (`is_site_tracking_allowed`) থাকলে যায় ✅ |

**এই audit এ ঠিক করা হয়েছে:**
- `vendor/freemius-lite/inc/.DS_Store` (hidden file) delete; [.distignore](../.distignore) এ `.DS_Store` যোগ।
- freemius-lite এর `build/*.js` minified, source plugin এ নেই → readme `== Source Code ==` এ `https://github.com/bPlugins/freemius-lite` link যোগ (repo public, `src/` আছে) — [readme.txt](../readme.txt)।

**Risk (reviewer flag করতে পারে; SDK এর code সব bPlugins plugin এ shared, তাই এখানে বদলাইনি):**
- `FSActivate::admin_head()` activation এর পর প্রথম admin page এ JS দিয়ে opt-in page এ **redirect** করে (Guideline 11 — admin hijack এর কাছাকাছি)।
- `build/admin-notice.js` **সব admin page এ** enqueue হয় আর `fs_admin_notice()` সব page এ একটা div print করে — email এর activation checklist এ বলা আছে script শুধু দরকারি screen এ load করতে।
- `opt-in-form.js` plugin icon `ps.w.org` (WordPress.org CDN) থেকে নেয় — সাধারণত সমস্যা না।

## ❌ বাকি কাজ (Not solved yet)

### 16. SVN upload + reply — ❌ বাকি
- [.distignore](../.distignore) বানানো হয়েছে (hidden file, `node_modules`, `closure-issu`, `docs`, `todo.txt`, `*.map` ইত্যাদি বাদ)। SVN এ copy করার সময় এই list মেনে চলুন (বা `wp dist-archive` ব্যবহার করুন)। `src/`, `package.json`, `webpack.config.js`, `build-tools/` zip এ থাকবে, যাতে reviewer নিজে build করতে পারে।
- GitHub repo (`bPlugins/faq-and-answers-free`) তে এই latest code push করুন।
- **GitHub `bPlugins/freemius-lite` repo তে SDK 2.1.1 আছে, কিন্তু plugin এ 2.1.3 bundled** — latest SDK source push করুন, নাহলে reviewer source মেলাতে পারবে না।
- Zip unzip করে [plan.md](plan.md) এর "Final audit command" আবার চালান।
- SVN `trunk/` update + `tags/2.5.7/` তৈরি।
- Reviewer কে সংক্ষিপ্ত reply (খসড়া plan.md এর শেষে আছে; AI provider documentation এর লাইনটা বদলান কারণ AI feature সরানো হয়েছে)।

### ছোট recommendation (blocking না)
- readme তে Pro feature এর বর্ণনা অনেক লম্বা (Ask AI, WooCommerce, Interactive FAQ…)। সব জায়গায় "(Pro)" লেখা আছে, তবে ছোট করলে reviewer এর মনে হবে না এগুলো free plugin এ আছে।
- Pro plugin ও class নাম `FaaPlugin` ইত্যাদি রাখে — সমস্যা নেই, কারণ দুটো কখনো এক সাথে load হয় না।
