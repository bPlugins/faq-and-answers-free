# Awesome FAQ (faq-and-answers) — WordPress.org Closure Fix Plan

Review ID: `GUIDELINES ❗LIC-TRK-SRC-ACT faq-and-answers/bplugins/4Dec26/T1`
Closure তারিখ: 4 Dec 2026 → **60 দিনের মধ্যে (≈ 2 Feb 2027 এর আগে)** ঠিক করে নতুন version SVN এ দিতে হবে, নাহলে public ভাবে "Guideline Violation" দেখাবে।

> ⚠️ Email এ পরিষ্কার লেখা আছে: *"If more issues of the same nature are found in the following review, this plugin will not be reviewed again."*
> তাই শুধু email এ যেগুলো দেখিয়েছে সেগুলো না — নিচের **সব** issue এক সাথে ঠিক করতে হবে। কোডে খুঁজে email এর বাইরেও অনেকগুলো একই ধরনের (trialware) সমস্যা পাওয়া গেছে।

Review code: `LIC` = License/Trialware, `TRK` = Tracking/Phoning home, `SRC` = Source code নেই, `ACT` = Activation problem.

---

## সারাংশ (Priority অনুযায়ী)

| # | Issue | Guideline | Priority |
|---|-------|-----------|----------|
| 1 | FAQ CPT free user এর জন্য একটা block এ lock | 5 – Trialware | ✅ Done |
| 2 | Pro theme গুলো free code এ আছে কিন্তু lock (editor + frontend overlay) | 5 – Trialware | ✅ Done (removed) |
| 3 | `BControlPro` দিয়ে control lock (Schema max items, Column, Classic Editor) | 5 – Trialware | ✅ Done |
| 4 | Template Library তে built-in "pro" template lock | 5 – Trialware | ✅ Done (removed) |
| 5 | AI Generate button শুধু premium এ (endpoint free code এ আছে) | 5 – Trialware | ✅ Done (removed) |
| 6 | `afaq_nf_max_depth()` premium হলে 3, free হলে 1 | 5 – Trialware | ✅ Done (removed) |
| 7 | Free build এ locked preview page (Analytics, Product FAQs, Ask AI, Form Submissions) | 5 – Trialware / 11 | ✅ Done (removed) |
| 8 | `scdIsPipeChecker` / `isPremium` / `AFAQ_HAS_PRO` gating free code জুড়ে | 5 – Trialware | ✅ Done (removed) |
| 9 | Template Library opt-in ছাড়া bPlugins server এ call (search term পাঠায়) | 7 – Phoning home | ✅ Done |
| 10 | Compiled JS/CSS এর source নেই (bpl-tools plugin এর বাইরে) | 4 – Human readable | ✅ Done |
| 11 | Remote file load (Unsplash image, MDN video, YouTube/Vimeo) | Remote files | ✅ Done |
| 12 | External service readme তে documented না (Templates, Freemius, api.bplugins.com, demo iframe, AI/Gemini) | 6/7 – Undocumented service | ✅ Done (readme) |
| 13 | `include ABSPATH . 'wp-admin/includes/image.php'` | Core file include | ✅ Done |
| 14 | Main plugin header এ `Requires PHP` নেই (typed property PHP 7.4) | Activation | ✅ Done |
| 15 | Build/packaging: premium JS (`faq-wc-editor.js`) free zip এ ঢুকে গেছে | 5 / general | ✅ Done (removed) |
| 16 | অন্যান্য (version bump, Plugin Check, WP_DEBUG test) | — | 🟡 Medium |

---

## 1. FAQ CPT free user এর জন্য single block এ lock 🔴 - done

**সমস্যা (Issue):**
[includes/class_faaAdmin.php:101-130](../includes/class_faaAdmin.php#L101-L130) এ `afaq_create_post_type()`:
```php
'template' => $is_premium ? [['faa/faq-parent']] : [['faa/faq-and-answers']],
'template_lock' => 'all',
```
Free user এর FAQ post এ শুধু `faa/faq-and-answers` block থাকে, `template_lock => 'all'` থাকায় আর কোনো block (paragraph, heading, image…) যোগ করা যায় না। অথচ `allowed_block_types_all` filter (line 29-97) core block গুলো allow করছে এবং `[faq id=..]` shortcode (`FaaPlugin::faq_shortcode`) সেগুলো render করতে পারে। Premium হলে আলাদা template পায়।

**কেন সমস্যা (Why):**
Reviewer এটাকে সরাসরি উদাহরণ হিসেবে দিয়েছে — built-in functionality license এর ভিত্তিতে limit করা = **Guideline 5 Trialware**। Free আর premium এর জন্য আলাদা behavior free code এর মধ্যেই আছে।

**কীভাবে সমাধান (How):**
- `$is_premium` check পুরোপুরি সরিয়ে দিন। Free plugin এর template সবার জন্য একই হবে।
- `template_lock => 'all'` সরিয়ে দিন (বা `'insert'` ও না) — user যেন core block ও যোগ করতে পারে। Template শুধু initial block হিসেবে থাকুক:
  ```php
  'template' => [['faa/faq-and-answers']],
  // template_lock নেই
  ```
- `afaq_allowed_block_types()` থেকে `faa_is_premium()` এর premium block merge অংশটা free build থেকে সরান (pro plugin নিজে filter যোগ করে তার block allow করবে)।
- Pro plugin চাইলে নিজের `register_post_type_args` filter দিয়ে template বদলাবে — সেই code শুধু pro zip এ থাকবে।

### ✅ যা করা হয়েছে ([includes/class_faaAdmin.php](../includes/class_faaAdmin.php))

- `afaq_create_post_type()`: `$is_premium` সরানো; template এখন সবার জন্য `[['faa/faq-and-answers']]`; **`template_lock` পুরোপুরি সরানো** — FAQ block এর আশেপাশে heading, paragraph, image, video, columns ইত্যাদি যোগ/সরানো/সাজানো যায়।
- `afaq_allowed_block_types()`: `faa_is_premium()` এর premium block merge অংশ মুছে ফেলা; pro-only block নাম (`post-faq`, `sidebar-tab-faq`, `faq-form`) list থেকেও সরানো। এখন list = `faa/faq-and-answers` + ২২টা core block, সবার জন্য এক।
- নতুন filter `afaq_cpt_allowed_blocks` — pro plugin license check ছাড়াই নিজের block এখানে যোগ করতে পারবে।
- `[faq id=…]` shortcode আগে থেকেই post এর সব block render করে (`FaaPlugin::faq_shortcode`) — তাই core block গুলো frontend এ দেখাবে।
- `php -l` OK।

**Pro plugin এ করতে হবে:** pro নিজের code এ `add_filter('afaq_cpt_allowed_blocks', …)` দিয়ে pro block যোগ করবে, আর FAQ Builder picker (`faa/faq-parent`) template চাইলে `register_post_type_args` filter দিয়ে বসাবে।

**Test করুন:** Awesome FAQ › Add New → FAQ block এর উপরে/নিচে Heading + Image যোগ করে publish → `[faq id=…]` কোনো page এ বসিয়ে frontend এ সব block দেখাচ্ছে কিনা দেখুন।

---

## 2. Pro theme lock — editor এ এবং frontend এ overlay 🔴 - Done

**সমস্যা:**
- [src/utils/options.js:93-128](../src/utils/options.js#L93-L128): `themeFive, themeSeven, themeEight, themeTwelve, themeFourteen` এ `isPro: true`।
- [src/utils/panel/ThemeSwitcher.js:24,79-100](../src/utils/panel/ThemeSwitcher.js#L24): `isLocked = theme?.isPro && !isPro` — lock icon দেখায়।
- [src/view.js:89-110](../src/view.js#L89-L110): frontend এ free user pro theme select করলে **"🚫 Premium Theme – This theme requires a Pro license"** overlay দেখায়।
- এই theme গুলোর পুরো render code (`ThemeSwitch`, CSS) free build এর `build/view.js`, `build/index.js` এ আছে।
- [includes/Templates/BuiltIn.php:92](../includes/Templates/BuiltIn.php#L92) এ premium theme list।

**কেন:** Code plugin এ আছে, কিন্তু license না থাকলে কাজ করে না → সবচেয়ে পরিষ্কার trialware। Email: *"Even if the locked feature is present in the code just in case the user upgrades, it's still not allowed."*

**কীভাবে:** দুইটা option, **একটা** বেছে নিন:
- **Option A (সহজ, recommended):** ৫টা pro theme free তে **পুরোপুরি unlock** করে দিন। `isPro` flag, lock icon, overlay সব মুছে দিন।
- **Option B:** Pro theme গুলোর code (JS component, SCSS, options entry) free build থেকে **সম্পূর্ণ সরিয়ে** pro add-on এ নিয়ে যান। Free এর theme list এ শুধু free theme থাকবে। চাইলে Dashboard এ শুধু text/link এ বলতে পারেন "আরো theme Pro তে আছে"।
- দুই ক্ষেত্রেই `src/view.js` থেকে `scd-pro-overlay` block আর `proThemes` array মুছুন।

### ✅ যা করা হয়েছে (Option B — pro theme free থেকে সম্পূর্ণ remove)

Free এ এখন শুধু ৭টা theme: Default, Theme One (`themeThirteen`), Theme Two (`themeNine`), Theme Three (`themeOne`), Theme Four (`themeFour`), Multi-Column (`themeTwo`), Vertical Tabs (`themeThree`)।

| কাজ | File |
|---|---|
| Pro theme component file delete: `Theme.js` (themeEight), `ThemeFive.js` (themeFive), `ThemeThree.js` (themeSeven), `ThemeEleven.js` (themeTwelve), `ThemeFourteen.js` (themeFourteen) | `src/Components/Common/themes/` |
| শুধু pro theme এ ব্যবহৃত section delete: `Header.js`, `HeaderSearch.js`, `HeaderTitle.js` | `src/Components/Common/Section/` |
| ThemeSwitch থেকে ৫টা case + import সরানো; অজানা theme → default এ fallback | `ThemeSwitch/ThemeSwitch.js` |
| `themeOptions` থেকে ৫টা option সরানো; `toolTipPresets` এখন `themeOptions` থেকে বানানো, কোনো `isPro` নেই | `src/utils/options.js` |
| Theme picker থেকে lock/Pro badge/`isPro` prop + CSS সরানো | `src/utils/panel/ThemeSwitcher.js`, `style.scss`, `Settings.js` |
| Frontend "🚫 Premium Theme" overlay + `proThemes` সরানো | `src/view.js` |
| `.scd-pro-overlay` আর ৫টা pro theme wrapper এর CSS সরানো | `src/style.scss` |
| `themeSwitch()` থেকে ৫টা pro theme এর preset সরানো | `src/utils/functions.js` |
| শুধু themeTwelve এর ৩টা Style panel (Section Title / Progress Bar / Question Container) সরানো, theme list থেকে pro নাম clean | `Style.js`, `General.js`, `FaqItemPanel.js`, `Content.js` |
| যে built-in template pro theme ব্যবহার করে সেগুলো Template Library থেকে বাদ (ID stable থাকে) | `includes/Templates/BuiltIn.php` (`uses_missing_theme()`) |
| `npm run build` — build সফল; `build/*.js|css` এ pro theme এর কোনো চিহ্ন নেই | `build/` |

**এখনো বাকি / note:**
- Pro plugin এ এই ৫টা theme যোগ করতে হবে (pro এর নিজের bundle/filter দিয়ে) — free code এ আর নেই।
- `build/index.js` এ এখনো `labelPro` আছে — এটা `BControlPro` থেকে (**Issue 3**)।
- Admin Dashboard ("Demo & Help") এ ৫টা pro theme এর demo link আছে (`src/Admin/utils/data.js:737-766`) — এটা শুধু demo iframe/link, locked code না; Issue 12 এ demo iframe → link করার সময় দেখবেন।
- ProSet ও অন্যান্য Pro **block** ভিত্তিক template এর lock এখনো আছে (**Issue 4**)।
- Backup: `C:\Users\PROSAN~1\AppData\Local\Temp\claude\s\601517547126\scratchpad\faq-free-backup` (src, includes, build)।

---

## 3. `BControlPro` দিয়ে settings control lock 🔴 done 

**সমস্যা:** `bpl-tools/ProControls/BControlPro` এর `onChange = isPremium ? onChange(val) : setIsProModalOpen(true)` — control দেখায় কিন্তু free তে বদলায় না, Pro modal খোলে। ব্যবহার হচ্ছে:
- [General.js:65-74](../src/Components/Backend/Settings/General/General.js#L65-L74) — **Max FAQ Items for Schema**
- [Style.js:51-58](../src/Components/Backend/Settings/Style/Style.js#L51-L58) — **Column** (Layout Design)
- [FaqItemPanel.js:88-97](../src/Components/Backend/Settings/FaqItemPanel/FaqItemPanel.js#L88-L97) — **Add Classic Editor For Answer** (TinyEditor)
- `ItemsPanel` এ `premiumProps` পাঠানো হচ্ছে — item add করার limit আছে কিনা চেক করুন (bpl-tools `ItemsPanel`)।
- [General.js:155](../src/Components/Backend/Settings/General/General.js#L155) `ProFeaturesCard`।

**কেন:** Built-in setting license দিয়ে disable = trialware।

**কীভাবে:**
- `BControlPro` → সাধারণ `RangeControl` / `ToggleControl` দিয়ে replace করুন। `premiumProps`, `setIsProModalOpen`, `ProModal` free build থেকে সরান।
- `grep -rn "BControlPro\|BtnGroupPro\|SelectControlPro\|RadioControlPro\|PremiumPanel\|premiumProps" src` — সব জায়গা clean করুন।
- `ProFeaturesCard` (শুধু text + link, কোনো locked control না) রাখা যায়, তবে সংক্ষিপ্ত রাখুন।

### ✅ যা করা হয়েছে — locked control free থেকে remove, জায়গায় শুধু text notice

Locked control গুলো পুরো সরানো হয়েছে, আর সেই জায়গায় bpl-tools এর `Notice` (`bPlNotice`, `status='premium'`, crown icon) দিয়ে শুধু একটা লেখা:

| আগে (BControlPro – locked) | এখন (Notice text) | File |
|---|---|---|
| Max FAQ Items for Schema (RangeControl) | "Max FAQ Items for Schema setting is available in the Premium version." | `General/General.js` |
| Layout Design › Column (RangeControl + Device) | "Column setting is available in the Premium version." (Row/Column Gap আগের মতো থাকছে) | `Style/Style.js` |
| Add Classic Editor For Answer (ToggleControl + TinyEditor) | "Classic Editor For Answer setting is available in the Premium version." — Answer এখন সবসময় Textarea | `FaqItemPanel/FaqItemPanel.js` |

আরো:
- `ProModal` (Settings.js), `isProModalOpen` state, `setIsProModalOpen`, `premiumProps`, `BControlPro` import, `TinyEditor` import — সব free থেকে সরানো। `src` এ (blocks বাদে) `ProControls` এর আর কোনো import নেই।
- **Schema limit সরানো:** `src/Components/Frontend/Schema.js` আগে `maxFaqItems` (default 4) দিয়ে schema কেটে দিত — control না থাকলে free user চিরকাল ৪টায় আটকে থাকত (usage limit)। এখন free তে **সব** প্রশ্ন-উত্তর schema তে যায়।
- নতুন item এর default থেকে `useRichEditor` সরানো।
- Build সফল; `build/index.js` এ `bplProIdentifier`, `ProModal` text, "Add Classic Editor For Answer" কিছু নেই।

**Note:**
- `build/index.css` এ `.labelPro` CSS rule আছে — এটা shared `bpl-tools/Components/style.scss` থেকে আসে (শুধু style, কোনো lock logic না)। bpl-tools অন্য plugin ও ব্যবহার করে, তাই বদলাইনি।
- `ProFeaturesCard` (text + "Get Pro" link) আর `isPremium` দিয়ে AI button gating এখনো আছে — সেগুলো Issue 5 / 8।
- Pro plugin এ এই ৩টা control (Max schema items, Column, Classic Editor) রাখতে হবে।

---

## 4. Template Library তে "pro" template lock 🔴 - done

**সমস্যা:**
- [includes/Templates/ProSet.php](../includes/Templates/ProSet.php), [BuiltIn.php:198-211](../includes/Templates/BuiltIn.php#L198-L211): `access()` built-in template কে `'pro'` mark করে (premium block/theme ব্যবহার করলে বা `'access' => 'pro'` declare করলে)।
- `bpl-tools/TemplateLibrary/Components/Templates.js:73`: `hasAccess = isPremium || !isPro` — free user import করতে পারে না।
- [Templates.php:113](../includes/Templates/Templates.php#L113) `isPremium` JS এ পাঠায়।

**কেন:** Template এর markup plugin এর ভেতরেই আছে, কিন্তু license ছাড়া import বন্ধ = trialware।

**কীভাবে:**
- Free build থেকে `ProSet.php` এবং pro block/theme নির্ভর সব built-in template সরান, **অথবা** সেগুলো free তে import যোগ্য করুন (Issue 2 এ theme unlock করলে)।
- `access()` / `'pro'` category / `isPremium` / `hasAccess` logic free build থেকে মুছুন। Free plugin এ যা দেখাবে তার সব import করা যাবে।
- Remote (server) templates এ "pro" থাকলে সেগুলোও free তে list করবেন না।

### ✅ যা করা হয়েছে — pro template free থেকে সম্পূর্ণ remove, শুধু free থাকবে

আগে built-in template ছিল **104 টা (30 free + 74 pro)**। এখন **30 টা, সব free, সব import করা যায়।**

| কাজ | File |
|---|---|
| পুরো pro set file delete: `ProSet.php` (8), `DetailSet.php` (7), `PatternSet.php` (22), `TabbedSet.php` (10), `AskAiSet.php` (2) | `includes/Templates/` |
| Mixed set থেকে pro template method + `all()` এর call মুছে ফেলা: CoreSet (7টা pro সরানো, 5 free থাকল), ShowcaseSet (10 সরানো, 2 থাকল; unused `showcase()` helper — Image FAQ block — ও সরানো), SectorSet (8 সরানো, 1 থাকল) | `CoreSet.php`, `ShowcaseSet.php`, `SectorSet.php` |
| `BuiltIn.php`: deleted set এর `require`/merge সরানো; `access()` (free/pro gate) আর `PRO_BLOCKS`/`PRO_THEMES` এর বদলে `is_available()` guard — plugin এ নেই এমন block/theme এর template library তে **দেখায়ই না** (lock না)। Category tag সবসময় `free`। | `includes/Templates/BuiltIn.php` |
| Template ID এখন slug থেকে (`id_for()`, crc32) — template যোগ/বাদ দিলে অন্যের ID বদলায় না | `BuiltIn.php` |
| Server (templates.bplugins.com) এর "pro" template filter: `remote()` এর response থেকে `without_pro()` দিয়ে বাদ — list, count, category সব জায়গায় (cache সহ) | `includes/Templates/Templates.php` |
| শুধু pro template এর 80টা thumbnail (`assets/images/templates/`, ~2 MB) সরানো → 30টা থাকল | `assets/images/templates/` |

Verify (PHP script দিয়ে): `templates=30 uniqueIDs=30 pro=0`, `counts free=30 pro=0`; সব Templates file `php -l` OK।

**Note / বাকি:**
- ⚠️ **Existing bug (আগে থেকেই):** DesignSet এর একটা free template `Parts::asset('story-1..4.webp')` → `assets/images/image-faq/` ব্যবহার করে, কিন্তু এই folder `@fs_premium_only` তে আছে → **free zip এ image থাকবে না, template ভাঙা দেখাবে**। Fix: ওই ৪টা image `assets/images/templates/` (বা অন্য free folder) এ নিয়ে path বদলান, অথবা `@fs_premium_only` থেকে `/assets/images/image-faq` সরান।
- Template ID এর নিয়ম বদলেছে, তাই user দের আগের **favourite template একবার reset** হবে।
- Template Library sidebar এ "All / Free / Pro" filter button shared `bpl-tools/TemplateLibrary/Components/Sidebar.js` থেকে আসে — "Pro" এ ক্লিক করলে এখন খালি (০)। কোনো lock না, শুধু cosmetic। bpl-tools এ আগে থেকেই uncommitted change আছে, তাই হাত দিইনি — চাইলে optional prop দিয়ে free তে hide করা যায়।
- `isPremium` এখনো `afaqTemplateLibrary` এ JS এ যায় (Issue 8) — কোনো pro template নেই বলে এর আর কোনো effect নেই।
- Pro templates pro plugin এ রাখতে হবে (backup: `scratchpad\faq-free-backup\includes\Templates\` আর `...\template-thumbs-removed\`)।
- Remote call opt-in (Issue 9) এখনো বাকি।

---

## 5. AI Generate শুধু premium এ 🔴 - done 

**সমস্যা:**
- [faq-and-answers-block.php:89-135](../faq-and-answers-block.php#L89-L135): `/afaq/v1/generate-answer` REST endpoint (WordPress AI Client) free code এ আছে, কোনো license check ছাড়াই।
- কিন্তু [General.js:26](../src/Components/Backend/Settings/General/General.js#L26) ও [Settings.js:26](../src/Components/Backend/Settings/Settings.js#L26): `isWp7 = isPremium && window.faaBlockAI?.isWp7` — free তে AI button দেখায় না।
- `src/woocommerce/editor.js:738` এ `afaq-ai-locked-banner`।

**কেন:** Feature code free তে আছে, UI license দিয়ে বন্ধ = trialware।

**কীভাবে:** হয় `isPremium &&` সরিয়ে free তে AI generate চালু করুন (WP 7 AI Client থাকলে), **নয়তো** endpoint + modal সহ পুরো AI code free build থেকে সরিয়ে pro তে নিন। Free রাখলে readme তে AI provider documented করতে হবে (Issue 12)।

### ✅ যা করা হয়েছে — পুরো AI generate feature free থেকে remove

| কাজ | File |
|---|---|
| `/afaq/v1/generate-answer` REST route, `registerRestRoutes()`, `generateAnswer()` (`wp_ai_client_prompt`, Claude/GPT/Gemini model preference) মুছে ফেলা | `faq-and-answers-block.php` |
| Editor এ `window.faaBlockAI` (isWp7, wp7AiAvailable, restUrl, nonce, setupUrl) আর AI provider check এর code মুছে ফেলা | `faq-and-answers-block.php` |
| Toolbar এর "Generate FAQs with AI" button, `AiGeneratorModal`, `isAiModalOpen` state, `isWp7` check সরানো | `Settings/Settings.js` |
| General tab এর "Generate FAQs with AI" button + `setIsAiModalOpen` সরানো | `Settings/General/General.js` |
| প্রতিটা FAQ item এর Answer এর নিচের AI answer generator (`AiContentGenerator`) — file delete + ব্যবহার সরানো | `Settings/FaqItemPanel/` |
| `AiGeneratorModal.js` + তার CSS (`editor.scss` থেকে AI modal/toolbar/banner style) → নতুন premium-only folder `src/pro-ai/` এ সরানো (pro block Bento/Nested FAQ এটা ব্যবহার করে) | `src/pro-ai/AiGeneratorModal.js`, `src/pro-ai/ai.scss`, `src/editor.scss` |
| `/src/pro-ai` → `@fs_premium_only` header এ যোগ | `faq-and-answers.php` |
| Bento/Nested FAQ (pro block) এর import path নতুন folder এ | `src/blocks/bento-faq|nested-faq/Components/Backend/Settings.js` |

Build সফল (শুধু আগের ২টা Sass deprecation warning)। `build/index.js`, `index.css`, `view.js` এ `faaBlockAI`, `generate-answer`, "Generate FAQs with AI", `faa-ai-modal`, `generativelanguage`, "exceeded your current quota" — কিছুই নেই।

**Note / বাকি:**
- AI code এখনো আছে শুধু `build/blocks/bento-faq`, `build/blocks/nested-faq` (premium-only, free zip থেকে strip হয়) আর `build/faq-wc-editor.js` এ — **`faq-wc-editor.*` `@fs_premium_only` তে নেই, তাই free zip এ চলে যায় (Issue 15 তে ঠিক করতে হবে)**।
- `faq-and-answers.php` এর WooCommerce addon loader এ `AFAQ_WP7_AI_AVAILABLE` define আছে — premium branch এর ভেতরে, Issue 8 এ license check সরানোর সময় দেখবেন।
- Pro plugin (`faq-and-answers` folder) এ নিজের AI code আলাদা আছে — সেটা unchanged।
- AI এখন free তে নেই, তাই readme (Issue 12) তে AI provider disclose করার দরকার নেই — তবে readme description এ AI feature গুলো "(Pro)" হিসেবে লিখুন।

---

## ✅ Full Pro Strip — free plugin এ এখন শুধু free code (Issue 6, 7, 8, 15 একসাথে)

**সিদ্ধান্ত:** Free (`faq-and-answers-free`) আর Pro (`faq-and-answers`) এখন দুইটা আলাদা plugin। Free code এ কোনো license check, premium branch, pro block, pro feature বা locked UI নেই। Pro plugin folder এ কিছু বদলানো হয়নি।

### যা delete করা হয়েছে
| কী | কোথায় |
|---|---|
| সব pro block (Post FAQ, Sidebar Post Tab, FAQ Form, Nested, Bento, Image, Interactive, Tabbed, Ask AI) | `src/blocks/`, `build/blocks/` |
| WooCommerce Product FAQ (editor + loader) | `src/woocommerce/`, `woocommerce/`, `build/faq-wc-editor.*` |
| Ask AI promo screen | `src/AskAiPromo/`, `build/ask-ai-promo/` |
| Pro AI modal (`src/pro-ai`), FAQ item block (`src/faq-item`) | `src/` |
| Interactive FAQ pattern system (`patterns.js`, Pattern settings, pattern themes) | `src/utils/patterns.js`, `Settings/Pattern/`, `themes/patterns/` |
| Click analytics (`trackAnalytics.js`, `bindAnalytics`) | `src/utils/`, `src/view.js` |
| Locked preview page — Analytics, Product FAQs, Ask AI, Form Submissions (Issue 7) | `includes/class-faa-free*.php`, `includes/class_faaAnalysis.php` |
| `includes/ai/`, `includes/submissions/`, `LicenseActivation.php`, `class-afaq-style.php` | `includes/` |
| `includes/function.php` — `faa_is_premium()`, `scdIsPipeChecker`, `afaq_nf_max_depth()` সহ সব `afaq_nf_*` (Issue 6) | `includes/` |
| Pro asset: `assets/css`, `assets/js`, `chart.min.js`, `assets/data`, analytics screenshot, `images/image-faq` | `assets/` |
| অব্যবহৃত `ThemeFour.js` (কোথাও import হয় না) | `src/Components/Common/themes/` |

### যা বদলানো হয়েছে (Issue 8 — license flag)
| কাজ | File |
|---|---|
| `@fs_premium_only` / `@fs_free_only` header, `AFAQ_HAS_PRO`, premium Freemius config key, LicenseActivation, WooCommerce loader সরানো; শুধু freemius-lite (একই id/slug) | `faq-and-answers.php` |
| শুধু main block register হয় (`afaq_disabled_blocks` এখনো মানা হয়); `$premium_blocks`, inline `scdIsPipeChecker` নেই | `faq-and-answers-block.php` |
| Premium/teaser branch সরানো; shortcode + পুরনো `ba_re_` meta fallback রাখা | `includes/class_faaPlugin.php` |
| Dashboard data থেকে `isPremium`, `hasPro`, `licenseActiveNonce` সরানো; Analytics column সরানো; Upgrade menu + "Go Pro!" link সবসময় | `includes/class_faaAdmin.php` |
| Editor: `isPremium` / `scdIsPipeChecker` / `isPattern` সব সরানো — `Edit.js`, `Settings.js`, `General.js`, `Style.js`, `FaqItemPanel.js`, `Common/Style.js`, `functions.js`, `options.js` | `src/` |
| Template Library এ `isPremium` আর পাঠানো হয় না | `src/template-library/TemplateLibrary.js`, `Templates.php` |
| Dashboard: Activation route/nav সরানো, Pricing + Feature Comparison + ProAds সবসময়; block list এ শুধু Awesome FAQ | `src/Admin/Component/*`, `src/Admin/utils/blocks.js`, `blockIcons.js`, `data.js` |
| `block.json` keyword থেকে AI / Nested / Bento / WooCommerce সরানো (attribute কিছুই বদলায়নি) | `src/block.json` |
| `webpack.config.js` থেকে `faq-wc-editor` আর `ask-ai-promo` entry সরানো (Issue 15) | `webpack.config.js` |

### পুরনো free user — কোনো সমস্যা হবে না
- `block.json` এর **attribute একটাও বদলায়নি** → আগে save করা Awesome FAQ block আগের মতোই render হয়, "invalid block" আসবে না।
- Free theme ৭টাই আছে; অজানা/pro theme value থাকলে default theme এ fallback।
- CPT `faq_cpt`, `[faq id=…]` shortcode, পুরনো `ba_re_` meta fallback — সব আছে।
- `afaq_disabled_blocks` option, Freemius-lite id `21319` / slug অপরিবর্তিত।
- শুধু একবার: Template Library এর favourite reset হবে (template ID scheme বদলেছে — Issue 4)।
- Free user কখনো pro block ব্যবহার করতে পারত না, তাই কারও content থেকে কিছু হারাবে না।

### Verify
- `npx wp-scripts build` — সফল (শুধু Sass deprecation + size warning)। `build/` এ এখন শুধু: `index`, `view`, `shortcode`, `admin-dashboard`, `template-library`, `icon-library`, `render.php`, `block.json`।
- Build এ `scdIsPipeChecker`, `isPattern`, `afp-`, `trackFaqClick`, `faaAnalytics`, `generate-answer`, `faaBlockAI`, `licenseActiveNonce`, `hasPro`, `scd-pro-overlay` — কিছু নেই।
- সব PHP `php -l` OK; Template Library: 30 template, সব free, pro = 0।
- বাকি `isPremium` শুধু `bpl-tools` এর shared dashboard component এ (prop কখনো পাঠানো হয় না → সবসময় false)। `licenses` শব্দ শুধু Pricing plan data তে — এগুলো allowed।

**Backup:** পুরো আগের free folder → `C:\Users\PROSAN~1\AppData\Local\Temp\claude\s\601517547126\scratchpad\faq-free-full-backup-before-pro-strip`

**এখনো বাকি:** Issue 9 (Template Library opt-in), 10 (bpl-tools source), 11 (remote file), 12 (readme external service + readme থেকে pro feature description "(Pro)" হিসেবে লেখা), 13, 14, 16।

---

## ✅ Black Friday code remove

Free plugin থেকে পুরো Black Friday / BFCM promotion সরানো হয়েছে (admin upsell কমানো — Guideline 11)।

| কাজ | File |
|---|---|
| Black Friday sale page + submenu, coupon `BFCM2026`, sale date — file delete | `includes/admin/Deal.php` (folder `includes/admin/` ও খালি হয়ে delete) |
| Admin notice banner ("Biggest Black Friday Sale is Live") + dismiss AJAX — file delete | `includes/class-faa-promo-banner.php` |
| Plugins page এ "Get Pro Now and Save … in this BFCM!" link — file delete (এটা শুধু sale চলাকালীন দেখাত) | `includes/class-faa-promo-link.php` |
| ৩টা file এর `require_once` সরানো | `faq-and-answers.php` |
| Deal page এর জন্য dashboard script load (`$isDealPage`) সরানো | `includes/class_faaPlugin.php` |
| `DealPage` import + `afaqDeal` mount সরানো | `src/Admin/dashboard.js` |
| `dealPageInfo()` আর dashboard changelog এর 2.5.6 (Black Friday) entry সরানো | `src/Admin/utils/data.js` |

Build সফল — `build/` এ `afaqDeal`, "Black Friday", "Cyber Monday", `bfcm` কিছু নেই; deal page এর `save-45/60.png` ও আর build এ আসে না। PHP lint OK।

"Upgrade to Pro" submenu, "Go Pro!" action link আর dashboard এর Pricing page আগের মতো আছে।

**বাকি:** `readme.txt` changelog এ এখনো `= 2.5.6 =` Black Friday এর ৩টা লাইন আছে — নতুন version bump (Issue 16) করার সময় readme (Issue 12) এর সাথে ঠিক করবেন।
**Backup:** `C:\Users\PROSAN~1\AppData\Local\Temp\claude\s\601517547126\scratchpad\faq-free-blackfriday-removed`

---

## ✅ Issue 10 (package.json), 13, 14 + Duplicate nonce warning

| Issue | যা করা হয়েছে | File |
|---|---|---|
| 10 | `package.json` — description ঠিক, author `bPlugins`, license `GPL-3.0-or-later` (header এর সাথে মিল), version `2.5.6`, `repository` → https://github.com/bPlugins/faq-and-answers-free; `package-lock.json` এর version/license ও sync | `package.json`, `package-lock.json` |
| 13 | `include ABSPATH . 'wp-admin/includes/image.php'` → `require_once` (`function_exists` check আগেই ছিল)। পুরো plugin এ আর কোনো plain core include নেই | `includes/Templates/Image.php` |
| 14 | Header এ `Requires at least: 6.5` আর `Requires PHP: 7.4` (readme এর সাথে একই) | `faq-and-answers.php` |
| 14 | `$_SERVER['HTTP_HOST']` এখন `sanitize_text_field(wp_unslash())` দিয়ে পড়া হয় | `faq-and-answers.php` |
| PHPCS | `WordPress.Security.NonceVerification.Recommended` (line 125, 129): Duplicate করার পর redirect URL এ `afaq_notice` nonce যোগ; notice দেখানোর আগে `wp_verify_nonce()` — তারপর `afaq_duplicated` পড়া হয় | `includes/class-afaq-duplicate.php` |

**পুরনো user:** কোনো প্রভাব নেই — readme তে আগে থেকেই PHP 7.4 / WP 6.5 ছিল, তাই update এর requirement বদলায়নি; শুধু Duplicate এর পরের "FAQ duplicated" notice টা এখন nonce দিয়ে দেখায় (Duplicate কাজ আগের মতোই)। package.json শুধু build এর জন্য, plugin চলায় প্রভাব নেই।
**Check:** সব PHP `php -l` OK। WPCS এই machine এ install নেই — Plugin Check / PHPCS আবার চালিয়ে warning গেছে কিনা দেখে নিন।

---

## ✅ Issue 9 + 11 — Template Library opt-in আর remote image/logo

### Issue 9 — Online template শুধু admin চালু করলে
| কাজ | File |
|---|---|
| নতুন option `afaq_remote_templates` (default **OFF**, autoload no) + `Templates::remote_enabled()` | `includes/Templates/Templates.php` |
| `remote()` এর শুরুতে check — OFF থাকলে কোনো request যায় না, `null` ফেরত দেয়; ৪টা handler (`templates_main`, `templates`, `template_counts`, `remote_category_slugs`) নিজেই শুধু built-in ৩০টা template দেখায় | `Templates.php` |
| নতুন AJAX `afaq_template_remote` — nonce + `manage_options` check, option on/off করে | `Templates.php` |
| Editor এ Template Library button এর পাশে ☁ button (শুধু admin দেখে) — চালু করার আগে confirm dialog এ বলা হয় কোন server এ কী যাবে; চালু/বন্ধ হলে library আবার load হয় | `src/template-library/TemplateLibrary.js` |
| readme External services এ লেখা: default off, ☁ button দিয়ে চালু/বন্ধ | `readme.txt` |

### Issue 11 — Remote image আর logo local
| কাজ | File |
|---|---|
| block.json এর ৪টা Unsplash ছবি (১.৪ MB full size) → একই ছবি 1000px webp (20–220 KB) `faq-sample-1..4.webp` | `assets/images/samples/` |
| block.json default `image` এখন শুধু file নাম (`faq-sample-1.webp`) | `src/block.json` |
| Frontend: `render.php` এ `FAQBlock::resolveSampleImages()` — file নাম → plugin URL; **পুরনো save করা Unsplash URL → একই ছবির local copy** | `faq-and-answers-block.php`, `src/render.php` |
| Editor: `window.afaqBlock.samplesUrl` (editor script এ inline) + `sampleImage()` helper — ThemeEight আর Item panel preview | `src/utils/sampleImage.js`, `ThemeEight.js`, `FaqItemPanel.js` |
| ThemeEight এর `<img>` এ `loading="lazy"` + `decoding="async"`, খালি image হলে `<img>` আর render হয় না | `ThemeEight.js` |
| Dashboard logo `ps.w.org` → `assets/images/promo-icon.svg` (PHP থেকে URL), Pricing page এর logo ও একই। Banner আগের মতো খালি | `class_faaAdmin.php`, `src/Admin/utils/data.js`, `App.js` |
| readme থেকে Unsplash external service সরানো; `== Credits ==` এ Unsplash License উল্লেখ | `readme.txt` |

### পুরনো user — কোনো সমস্যা নেই
- **Template আগে import করেছে:** content আর ছবি তার site এই save আছে — কিছু বদলায় না। শুধু library তে online template দেখতে admin কে ☁ চালু করতে হবে (নতুন install এর মতো একই নিয়ম, guideline অনুযায়ী default off রাখতেই হবে)।
- **Theme Four, content কখনো edit করেনি:** নতুন default এ একই ছবি — page দেখতে একই।
- **Content edit করেছে কিন্তু Unsplash ছবি রেখেছে:** save করা ৪টা পুরনো URL local copy তে map হয় — একই ছবি।
- **নিজের ছবি দিয়েছে:** অপরিবর্তিত (map শুধু ওই ৪টা photo ID চেনে)।
- **Invalid block নেই:** dynamic block (`render.php`), save markup নেই।
- **Performance:** ছবি ১.৪ MB → ২২০ KB এর নিচে, lazy load; remote off থাকলে editor এ server এর জন্য অপেক্ষা নেই।

**Test:** PHP resolver ৭টা case এ test (default, পুরনো URL, অন্য Unsplash, query সহ URL, Media Library, খালি, ভুল নাম) — সব ঠিক। Build সফল; build এ `images.unsplash.com`, `ps.w.org` নেই। PHP lint OK।

⚠️ **License নোট:** Unsplash License কে wp.org GPL-compatible মনে নাও করতে পারে। Reviewer আপত্তি করলে শুধু `faq-sample-1..4.webp` file গুলো নিজেদের/CC0 ছবি দিয়ে একই নামে বদলে দিন — code বদলাতে হবে না।

---

## 6. Nested FAQ depth limit 🟠 - done (Full Pro Strip দেখুন)

**সমস্যা:** [includes/function.php:96-99](../includes/function.php#L96-L99)
```php
return (function_exists('faa_is_premium') && faa_is_premium()) ? 3 : 1;
```
**কেন:** Free = 1 level, premium = 3 level — usage limit। Nested FAQ block free zip থেকে strip হলেও function টা free code এ থাকে, reviewer এটা limit হিসেবেই ধরবে।

**কীভাবে:** Free build এ fixed value দিন (যেমন `return 3;`) বা function টা pro-only file এ নিয়ে যান। `afaq_nf_*` helper গুলো free তে দরকার না হলে pro এ সরান।

---

## 7. Free build এ "locked preview" admin page 🟠 - done (Full Pro Strip দেখুন)

**সমস্যা:** Free তে আলাদা submenu page যেগুলো real pro screen এর মতো দেখায় কিন্তু lock করা:
- [includes/class-faa-freeAnalytics.php](../includes/class-faa-freeAnalytics.php) — Analytics preview screenshot + Upgrade
- [includes/class-faa-freeProductFaq.php](../includes/class-faa-freeProductFaq.php) — "locked preview" sample rows
- [includes/class-faa-freeAskAi.php](../includes/class-faa-freeAskAi.php) + `src/AskAiPromo` — পুরো dashboard mirror, `locked: true` nav item
- [includes/class-faa-freeSubmissions.php](../includes/class-faa-freeSubmissions.php) — locked table preview

**কেন:** Guideline 5: *"Your plugin may point out which features are available through a separated plugin, but **that's it**."* Fake locked UI / চারটা আলাদা upsell menu item reviewer এর চোখে locked feature + admin upsell overload (Guideline 11)। "Same nature" issue হিসেবে আবার reject হওয়ার ঝুঁকি বেশি।

**কীভাবে:**
- এই ৪টা locked page আর `src/AskAiPromo` / `build/ask-ai-promo` free build থেকে সরান।
- বদলে Dashboard এর ভেতর একটা সাধারণ **"Pro Features"** section/tab রাখুন — শুধু feature list + "Get Pro" link, কোনো fake/locked UI না।
- "Upgrade to Pro" submenu + "Go Pro!" action link রাখা যায় (allowed), কিন্তু একটার বেশি promo রাখবেন না। Black Friday banner (`class-faa-promo-banner.php`) শুধু plugin এর screen এ, dismissible হতে হবে — ইতিমধ্যে scoped, ঠিক আছে কিনা আবার দেখুন।

---

## 8. License flag সারা free code জুড়ে 🟠 - done (Full Pro Strip দেখুন)

**সমস্যা:**
- [faq-and-answers.php:43](../faq-and-answers.php#L43) `AFAQ_HAS_PRO`, line 66 `'is_premium' => true`, line 102-104 `LicenseActivation.php`, line 112 WooCommerce addon premium check।
- [includes/function.php:5-8](../includes/function.php#L5-L8) `faa_is_premium()`, line 36-47 `scdIsPipeChecker`।
- [faq-and-answers-block.php:24,82,144](../faq-and-answers-block.php#L82) `$premium_blocks` + `scdIsPipeChecker`।
- [includes/class_faaPlugin.php:43-94](../includes/class_faaPlugin.php#L43-L94) premium হলে আলাদা feature load।
- [src/Admin/utils/blocks.js](../src/Admin/utils/blocks.js) `isPremium: true` block list।

**কেন:** Freemius এর `@fs_premium_only` file strip করে, কিন্তু **if/else license check এর code free file এর ভেতরে থেকে যায়**। Reviewer free zip এ এই check গুলো দেখেই trialware বলে।

**কীভাবে:**
- Free আর Pro কে **দুইটা আলাদা plugin** বানান: Free (wp.org) একদম license-free; Pro = আলাদা add-on plugin যেটা free এর hook/filter ব্যবহার করে feature যোগ করে।
- Free code থেকে `faa_is_premium()`, `scdIsPipeChecker`, `AFAQ_HAS_PRO`, `isPremium`, `$premium_blocks`, `can_use_premium_code` সব মুছুন। Pro plugin নিজের file এ এগুলো রাখবে।
- Free তে শুধু extension point রাখুন, যেমন `do_action('afaq_loaded')`, `apply_filters('afaq_themes', $themes)`।
- শেষে free zip এ চালান:
  `grep -rniE "is_premium|isPremium|can_use_premium_code|scdIsPipeChecker|isPro|locked|premium|license" --include=*.php --include=*.js .` — শুধু "Get Pro" link/text ছাড়া কিছু থাকা চলবে না।

---

## 9. Template Library — opt-in ছাড়া bPlugins server এ call 🔴 - done

**সমস্যা:** [includes/Templates/Templates.php:29,162-186,273-300](../includes/Templates/Templates.php#L162-L186):
`REMOTE_ROOT = 'https://templates.bplugins.com/wp-json/gutenberg-templates/v1'` — Template Library খুললেই `wp_remote_get` হয়, user এর search term (`keywords`) server এ যায়। কোনো consent নেই।

**কেন:** Guideline 7 – user এর consent ছাড়া data (IP, search activity) পাঠানো = phoning home।

**কীভাবে:**
- Default এ **শুধু built-in (local) template** দেখান। Remote call হবে না।
- Template Library তে একটা পরিষ্কার opt-in রাখুন: "Load more templates from bPlugins library (connects to templates.bplugins.com)" — user click/enable করলে তবেই call। Setting default **OFF**, `get_option('afaq_remote_templates_optin')` এ save।
- Search **local filter** হিসেবে করুন, অথবা opt-in থাকলে তবেই keyword server এ পাঠান।
- Readme তে "External services" section এ document করুন (Issue 12)।
- Remote template import এ image sideload ([Image.php](../includes/Templates/Image.php)) — এটাও opt-in এর পরে হবে।

---

## 10. Compiled JS/CSS এর source code নেই 🔴

**সমস্যা:**
- `build/*.js` minified (18 incidence: `admin-dashboard.js`, `view.js`, `index.js`, `faq-wc-editor.js`, `icon-library.js`, `ask-ai-promo/index.js`…)।
- `src/` আছে, কিন্তু src এর ১৪০+ import আসে **plugin এর বাইরে** `../../../../../../bpl-tools/...` (Components, ProControls, Admin, TemplateLibrary, utils) থেকে — `wp-content/plugins/bpl-tools` (repo: `github.com/bPlugins/bpl-tools`)। তাই zip এ src থাকলেও সেটা build হয় না, অসম্পূর্ণ।
- Readme তে source repo link বা build instruction নেই। `package.json` description এখনো "Example block scaffolded…"।

**কেন:** Guideline 4 — সব compiled code এর human-readable source public এবং readme তে documented থাকতে হবে।

**কীভাবে:**
- Free plugin এর **public GitHub repo** বানান (src + package.json + webpack.config.js + build-tools)। `bpl-tools` যা লাগে তা হয় repo তে copy করুন (`src/bpl-tools/` হিসেবে), নয়তো `bPlugins/bpl-tools` repo **public** করুন এবং git submodule / npm dependency হিসেবে যোগ করুন। Link গুলো খুলে দেখুন public কিনা — reviewer check করবে।
- `src/` zip এ রাখুন (রাখা ভালো)।
- readme.txt তে section যোগ করুন:
  ```
  == Source Code ==
  The compiled JavaScript and CSS in /build are generated from the files in /src.
  Full source (including the shared bpl-tools library): https://github.com/bPlugins/faq-and-answers
  Build: npm install && npm run build
  ```
- `package.json` এর name/description/license (GPLv3) ঠিক করুন।

---
### ✅ যা করা হয়েছে — readme তে `== Source Code ==` (Issue 10)
- Public repo: https://github.com/bPlugins/faq-and-answers-free (200 OK, `src`, `package.json`, `webpack.config.js` আছে) আর https://github.com/bPlugins/bpl-tools (200 OK, public)।
- Build instruction: দুইটা repo একই folder এ পাশাপাশি clone → `npm install` → `npm run build`।
- **বাকি:** `package.json` এর description ("Example block scaffolded…") আর license (`GPL-2.0-or-later` → header এর মতো `GPL-3.0-or-later`) ঠিক করা।


## 11. Remote file load (images/video) 🟠 - done

**সমস্যা:**
- [includes/Templates/PatternSet.php:60](../includes/Templates/PatternSet.php#L60): `https://images.unsplash.com/...`
- [src/utils/patterns.js](../src/utils/patterns.js): Unsplash image, `interactive-examples.mdn.mozilla.net/.../flower.mp4`, YouTube-nocookie, Vimeo।
- [src/block.json](../src/block.json) default `faqData` তে Unsplash image (→ `build/index.js:29`, `build/faq-wc-editor.js:49`)।
- `src/blocks/tabbed-faq/render.php` Google Fonts (pro block, pro এ যাবে)।

**কেন:** Plugin এর নিজের asset remote server থেকে load করা নিষেধ (dependency + privacy)।

**কীভাবে:**
- প্রয়োজনীয় image গুলো (GPL compatible / Unsplash license, credit সহ) `assets/images/samples/` এ webp হিসেবে bundle করুন; `AFAQ_DIR_URL` দিয়ে local URL দিন (JS এ PHP থেকে `wp_add_inline_script` দিয়ে base URL পাঠান, যেমন `afaqImageFaqDemo` করা হয়েছে)।
- MDN video → ছোট একটা CC0 mp4 bundle করুন, অথবা sample video সরিয়ে image placeholder দিন।
- YouTube/Vimeo শুধু user নিজে URL দিলে embed হবে — default sample এ রাখবেন না।
- `ps.w.org` icon (Admin data.js) — plugin এর নিজের `assets/` থেকে নিন।

---

## 12. External service readme তে documented নেই 🔴

**সমস্যা:** যে service গুলো call হয় কিন্তু readme তে নেই:

| Service | কোথায় | কী পাঠায় |
|---|---|---|
| templates.bplugins.com | `Templates.php` | search keyword, category, IP |
| api.bplugins.com/wp-json/bpl/v1/products | `bpl-tools/Admin` → `build/admin-dashboard.js` | product id, IP |
| demo.bplugins.com (iframe) | `src/Admin/utils/data.js`, `blocks.js` | iframe load → IP |
| Freemius checkout (checkout.freemius.com) + Freemius SDK | `bpl-tools/Admin/lib/fs.js`, `vendor/freemius-lite` | pricing/checkout, (opt-in হলে) site data |
| AI provider (Gemini / OpenAI / Anthropic via WP AI Client) | `faq-and-answers-block.php` generate-answer | prompt text |
| Unsplash / MDN (যদি থাকে) | Issue 11 | — |

**কেন:** Guideline 6/7 — যেকোনো external service (নিজের হলেও) readme তে: কী service, কী data, কখন, Terms + Privacy link।

**কীভাবে:**
- সম্ভব হলে কমান: dashboard এর demo iframe → সাধারণ "View demo" link (new tab)। `api.bplugins.com` product fetch → data local JSON এ bundle করুন বা click এর পরে fetch করুন। Pricing/Freemius checkout → নিজের website এর pricing page link।
- যা থাকবে তার জন্য readme তে:
  ```
  == External services ==

  = bPlugins Template Library =
  Used to show additional FAQ templates in the editor's Template Library. Only after you
  click "Load online templates" (off by default) the plugin requests
  https://templates.bplugins.com and sends the template type, category and search text.
  Terms: https://bplugins.com/terms-and-conditions/  Privacy: https://bplugins.com/privacy-policy/

  = Freemius =
  ... কী, কখন (pricing page এ checkout খুললে), Terms: https://freemius.com/terms/ Privacy: https://freemius.com/privacy/

  = AI providers (WordPress AI Client) =
  When you click "Generate with AI", the question text is sent to the AI provider you
  configured in WordPress (e.g. Google Gemini, OpenAI, Anthropic).
  Google Gemini: https://ai.google.dev/gemini-api/terms  https://policies.google.com/privacy
  OpenAI: https://openai.com/policies/terms-of-use  https://openai.com/policies/privacy-policy
  Anthropic: https://www.anthropic.com/legal/consumer-terms  https://www.anthropic.com/legal/privacy
  ```
- **সব link খুলে check করুন** যে page আছে এবং সঠিক content — reviewer check করবে।

---
### ✅ যা করা হয়েছে — readme তে `== External services ==` (Issue 12)
Code দেখে যা আসলে call হয় শুধু সেগুলো লেখা হয়েছে, প্রতিটার জন্য কী, কখন, কী data + Terms/Privacy link (সব link খুলে 200 OK check করা):

| Service | কখন |
|---|---|
| templates.bplugins.com | Template Library খুললে/search/import (+ import এ image download) |
| api.bplugins.com | Pricing / Feature Comparison page খুললে |
| Freemius (wp.freemius.com via api.bplugins.com, checkout.freemius.com) | শুধু opt-in করলে tracking; Buy click করলে checkout |
| Google Fonts | Typography তে Google font বাছলে, frontend এ |
| Unsplash | image layout এর sample item এর ছবি (Issue 11 ঠিক হলে এটা সরাতে হবে) |
| demo.bplugins.com | Dashboard এ demo খুললে |

- AI provider বাদ (AI code নেই)। YouTube বাদ (dashboard এ কোনো video set নেই)।
- bPlugins Terms link: `https://bplugins.com/terms-of-service/` (`terms-and-conditions` 404 দেয়)।
- **Issue 9 (opt-in) করলে** Template Library এর লেখা "শুধু opt-in করার পর" এ বদলাতে হবে। **Issue 11 করলে** Unsplash section সরাতে হবে।


## 13. Core file plain `include` 🟡 - done

**সমস্যা:** [includes/Templates/Image.php:165-167](../includes/Templates/Image.php#L165-L167)
```php
include ABSPATH . 'wp-admin/includes/image.php';
```
**কেন:** Core file load এর exception এ `require_once` এবং সাথে সাথে function call বাধ্যতামূলক।

**কীভাবে:**
```php
if (!function_exists('wp_generate_attachment_metadata')) {
    require_once ABSPATH . 'wp-admin/includes/image.php';
}
```
সারা plugin এ `grep -rn "include ABSPATH\|require ABSPATH\|wp-load\|wp-config" --include=*.php` চালিয়ে দেখুন আর কোথাও আছে কিনা।

---

## 14. Main plugin header এ `Requires PHP` নেই 🔴 - done

**সমস্যা:** [faq-and-answers.php:2-13](../faq-and-answers.php#L2-L13) header এ `Requires PHP` / `Requires at least` নেই (শুধু readme.txt এ আছে)। [includes/class-faa-promo-link.php:39](../includes/class-faa-promo-link.php#L39) `private string $plugin_basename` (typed property, PHP 7.4+) আর `: bool`, `: string`, `: array` return type। PHP < 7.4 এ parse error → activation fail।

**কেন:** Activation clean হতে হবে; WordPress plugin header থেকেই PHP version check করে activation আটকায়।

**কীভাবে:**
- Header এ যোগ করুন:
  ```
   * Requires at least: 6.5
   * Requires PHP: 7.4
   * Tested up to: 7.1 (readme তে)
  ```
- Header এর `License: GPLv3 or later` — readme এর সাথে মিলিয়ে রাখুন।
- Black Friday class (`promo-link`) promo শেষ হলে সরিয়ে দিন, বা typed property বাদ দিন।
- Plugin Check + PHPCompatibility (`--runtime-set testVersion 7.4-`) চালান।

**Activation checklist এর বাকি পয়েন্ট (email থেকে):**
- `WP_DEBUG = true` রেখে activate করে notice/warning/"unexpected output" নেই নিশ্চিত করুন।
- Activation এ কোনো remote call নয় (Freemius-lite opt-in screen/redirect না দেখায় নিশ্চিত করুন)।
- `faa_menu_icon_style()` ও `faa_upgrade_menu_style()` সব admin page এ `admin_head` এ print হয় — selector scoped (`.afaq-menu-icon`, `href*="#/pricing"`) আছে, ঠিক আছে; তবুও শুধু দরকারি জিনিস রাখুন।
- `AFAQ_VERSION` এ `$_SERVER['HTTP_HOST']` sanitize ছাড়া পড়া হচ্ছে — `sanitize_text_field(wp_unslash(...))` বা শুধু `WP_DEBUG` check ব্যবহার করুন।

---

## 15. Packaging সমস্যা — premium code free zip এ 🟠 - done (Full Pro Strip দেখুন)

**সমস্যা:**
- Email এ `build/faq-wc-editor.js` (WooCommerce product FAQ — premium) এর উল্লেখ আছে, অর্থাৎ এটা free zip এ গেছে। `@fs_premium_only` এ `/woocommerce` আছে কিন্তু `/build/faq-wc-editor.*` এবং `/src/woocommerce` নেই।
- `build/index.js` এর ভেতরে pattern/pro theme code bundle হয়ে আছে।
- `closure-issu/`, `todo.txt`, `docs/`, `build-tools/`, `.phpcs.xml`, `vendor/freemius` (pro) free zip এ যাওয়া উচিত না।

**কেন:** Free zip এ যে code থাকবে reviewer সেটাই দেখবে; premium JS থাকলে সেটাও locked code হিসেবে গণ্য।

**কীভাবে:**
- Free/Pro আলাদা plugin করা (Issue 8) হলো স্থায়ী সমাধান।
- আপাতত `.distignore` বানান এবং final zip unzip করে manually দেখুন কোন file আছে।
- `grep` দিয়ে zip এর build/ এ `scd-pro-overlay`, `isPro`, `labelPro`, `Premium Theme` আছে কিনা চেক করুন।

---

## 16. অন্যান্য / Submission এর আগে 🟡

- Version bump: `faq-and-answers.php` → `Version: 2.5.7` (বা 2.6.0), fallback `'2.5.6'` literal ও বদলান; readme `Stable tag: 2.5.7`; changelog।
- Readme Contributors এ `freemius` — Freemius কে contributor রাখা ঠিক কিনা দেখুন (সাধারণত থাকে না)।
- Readme description এ যে feature গুলো pro (Ask AI, WooCommerce, Analytics) সেগুলো "(Pro)" হিসেবে পরিষ্কার লিখুন — free তে আছে মনে না হয়।
- **Plugin Check (PCP)** plugin + **PHPCS + WPCS** চালিয়ে সব error ঠিক করুন।
- Clean WordPress + `WP_DEBUG`, `WP_DEBUG_LOG`, `SCRIPT_DEBUG` true করে install → activate → FAQ বানান → shortcode → frontend → deactivate → delete test করুন।
- SVN: `trunk/` update + `tags/2.5.7/` তৈরি।

---

## কাজের ক্রম (Step by step)

1. **Architecture সিদ্ধান্ত:** Free (wp.org, license-free) + Pro (আলাদা add-on plugin, bplugins.com থেকে) — Issue 8।
2. Trialware clean: Issue 1 → 2 → 3 → 4 → 5 → 6 → 7।
3. Phoning home: Issue 9 (template opt-in)।
4. Remote assets bundle: Issue 11।
5. Service কমানো + readme `== External services ==`: Issue 12।
6. Source: public repo + bpl-tools + readme `== Source Code ==`: Issue 10।
7. `require_once` + `Requires PHP` header: Issue 13, 14।
8. `npm run build` → `.distignore` → zip বানিয়ে zip এর উপর grep audit (Issue 8, 15)।
9. Plugin Check + PHPCS + clean WP_DEBUG test (Issue 16)।
10. Version bump → SVN trunk + tag → email reply।

---

## Final audit command (free zip unzip করার পর)

```bash
# License / lock এর কোনো চিহ্ন থাকা যাবে না
grep -rniE "is_premium|isPremium|can_use_premium_code|scdIsPipeChecker|isPro\b|hasAccess|labelPro|pro-overlay|Premium Theme|locked|template_lock" --include=*.php --include=*.js .

# Remote URL — শুধু documented service থাকবে
grep -rnoE "https?://[a-zA-Z0-9.-]+" --include=*.php --include=*.js . | grep -vE "w3.org|schema.org|gnu.org|wordpress.org" | sort -u

# Core include
grep -rn "include ABSPATH\|wp-load.php\|wp-config.php" --include=*.php .
```

---

## Reviewer কে reply email (খসড়া, ইংরেজিতে)

```
Hi Plugins Team,

Thank you for the review. We have uploaded version 2.5.7 to SVN (trunk and tags/2.5.7).

- Removed all license checks and locked features from the WordPress.org plugin. The FAQ
  post type is no longer template-locked, all themes/controls/templates included in the
  plugin are fully usable, and the premium-only code now lives in a separate add-on that
  is not hosted on WordPress.org.
- The Template Library only shows bundled templates by default; online templates load
  only after the user explicitly opts in.
- Bundled all sample images/video locally.
- Documented all external services (bPlugins templates, Freemius, AI providers) in the
  readme with terms and privacy links.
- Added the public source repository and build instructions to the readme.
- Added "Requires PHP: 7.4" to the plugin header and replaced the core include with require_once.

Tested on a clean WordPress install with WP_DEBUG enabled and checked with Plugin Check and PHPCS.

Best regards,
bPlugins
```

---

## ✅ bpl-tools 2.0 update (7 Dec 2026)

bpl-tools v2.0.0 (tag, clean) এর নিয়ম অনুযায়ী plugin update। **bpl-tools এ কোনো পরিবর্তন করা হয়নি।**

| Area | যা করা হয়েছে | File |
|---|---|---|
| Options | নতুন একটা options array `afaq_options` (`google_fonts`, `template_consent`, `delete_data` — সব default false)। পুরনো `afaq_remote_templates` চালু থাকলে একবার `template_consent = true` তে migrate হয়ে মুছে যায় | `includes/class-afaq-options.php` |
| Template Library | ☁ button বাদ; bpl-tools এর `consent` prop (Connect screen)। `afaq_template_consent` AJAX (admin only), `_templates_main/_templates/_template_counts` consent ছাড়া প্রথমেই error দেয়, request এ নিজস্ব `user-agent` (site URL যায় না) | `Templates.php`, `src/template-library/TemplateLibrary.js` |
| Google Fonts | Dashboard এ নতুন **Settings** page (bpl-tools `Admin/Settings`) + "Load Google Fonts" card (default off)। Editor এ `afaqgooglefonts` + `afaqgooglefontsurl`, view এ শুধু flag; `setGoogleFonts()` Edit.js আর view.js এ | `faq-and-answers-block.php`, `Edit.js`, `view.js`, `GoogleFontsSetting.js`, `App.js`, `Layout.js`, `.eslintrc.js` |
| Uninstall | Settings এর Danger Zone চালু থাকলে delete এ FAQ post, options, favourites, template cache মুছে | `uninstall.php`, `class-afaq-options.php` |
| Pricing | Pricing এ `logo` আর `public_key` সরানো; buy button এখন hosted checkout link | `App.js`, `src/Admin/utils/data.js` |
| SVG | Icon string `safeSVG()` (bpl-tools `sanitizeSVG` + cache) দিয়ে; পুরনো default icon এর `strokeWidth={0}` normalize হয়, block.json default ঠিক করা | `src/utils/functions.js`, ৬টা theme file, `src/block.json` |
| i18n | `babel.config.js` (bpl-tools text-domain + makepot), `clean:cache` / `i18n-pot` script, `build-tools/translator-comments.js` (make-pot warning 27 → 0), `languages/faq-and-answers*` নামে file (পুরনো `b-blocks*` মুছে), view + dashboard script এ `wp_set_script_translations` | `package.json`, `webpack.config.js`, `languages/` |
| Readme | External services নতুন model এ (Connect, Load Google Fonts setting, product API, Freemius checkout, demo), Source Code এ bpl-tools 2.0.0 line, changelog | `readme.txt` |
| Release | `.bpl-tools-ref` (d50071e / v2.0.0) | `.bpl-tools-ref`, `.distignore` |

**Verify:** cold build OK, eslint OK, make-pot 0 warning, POT এ "Google Fonts are off." আছে; build এ `FS.Checkout`, `pk_…`, license/Pro চিহ্ন নেই। `/faq/` page headless Chrome এ: block render হয়, JS error নেই, Google Fonts request নেই, icon ৬টা দেখায়।
**Backup:** `C:\Users\PROSAN~1\AppData\Local\Temp\claude\s\308310765527\scratchpad\faq-before-bpl2`
