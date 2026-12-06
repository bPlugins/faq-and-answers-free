# Awesome FAQ (faq-and-answers): Sheet-এর "All Issues" tab-এর সাথে আবার চেক

- **Source:** Google Sheet → **All Issues** tab (৩৩টা issue, সব bPlugins plugin-এর review থেকে জমা)
- **চেক করার তারিখ:** 6 Dec 2026
- **কীভাবে চেক করা হলো:** release-এ যায় এমন সব file (`src`, `build`, `includes`, `vendor`, main PHP, `readme.txt`) grep করা হয়েছে, সব PHP file-এ `php -l` চালানো হয়েছে (0 error), আর readme-র সব link `curl` দিয়ে খোলা হয়েছে।
- আগের রিপোর্ট: [all.md](all.md), [solve.md](solve.md)

**Status-এর মানে:**
- ❌ **Issue আছে**: ঠিক করতে হবে
- ⚠️ **Risk**: reviewer flag করতে পারে
- ✅ **Solved / নেই**: আগেই ঠিক করা হয়েছে, বা সমস্যাটা এই plugin-এ নেই
- ➖ **N/A**: এই feature বা library এই plugin-এ নেই

---

## সারাংশ

| # | Issue (sheet) | Status |
|---|---|---|
| 1 | Remote images / sample video (Unsplash, MDN ইত্যাদি) | ✅ Solved |
| 2 | Compiled JS/CSS-এর source code / public repo | ✅ Solved |
| 3 | Consent ছাড়া Google Fonts | ✅ Solved |
| 4 | GPL-incompatible library (GSAP, Fancybox) | ➖ N/A |
| 5 | Phoning home: Template Library | ✅ Solved |
| 6 | Trialware: free-এর feature Pro দিয়ে lock | ✅ Solved |
| 7 | CDN থেকে remote file | ✅ Solved |
| 8 | Free-এ অব্যবহৃত lock code / Pro-lock CSS | ⚠️ **Risk** (`.labelPro` CSS) |
| 9 | Analytics report কৃত্রিমভাবে সীমিত | ➖ N/A · ✅ readme ঠিক করা হয়েছে (6 Dec): analytics আর AI এখন "Pro" হিসেবে লেখা |
| 10 | `WP_PLUGIN_DIR` / `WP_PLUGIN_URL` সরাসরি ব্যবহার | ✅ নেই |
| 11 | Text domain slug-এর সাথে মেলে না | ✅ **Solved (6 Dec)** |
| 12 | `Requires at least`-এর মান ভুল | ✅ Solved |
| 13 | Dashboard logo ps.w.org থেকে, Freemius checkout readme-তে নেই | ✅ Solved |
| 14 | Shortcode output escape করা হয় না | ✅ Solved |
| 15 | Translation function-এ domain নেই / variable দেওয়া | ✅ **Solved (6 Dec)** |
| 16 | Save/AJAX-এ capability check নেই | ✅ Solved |
| 17 | Activate করলে অন্য plugin deactivate / consent ছাড়া YouTube iframe | ✅ **Solved (6 Dec)**: freemius-lite সরানো হয়েছে |
| 18 | Outdated 3rd-party library | ✅ নেই |
| 19 | Undocumented external service | ✅ Solved |
| 20 | Core file সরাসরি load করা | ✅ Solved |
| 21 | Admin menu position 20 | ✅ **Solved (6 Dec)**: `menu_position` সরানো |
| 22 | PHP file-এ ABSPATH guard নেই | ✅ vendor সরানো হয়েছে · ⚠️ শুধু `build/*.asset.php` বাকি |
| 23 | Bulk activation-এর পর redirect / সব admin page-এ asset / version প্রতিবার বদলায় | ✅ **Solved (6 Dec)**: Freemius সরানো + `time()` শুধু `AFAQ_DEV` থাকলে |
| 24 | Shortcode দিয়ে draft / private / password-protected post দেখা যায় | ✅ **Solved (6 Dec)**: `post_password_required()` |
| 25 | `<style>`-এ unchecked style value (CSS injection) | ✅ **Solved (6 Dec)**: `FAQBlock::sanitizeDesignValues()` |
| 26 | Shortcode post-এর প্রথম block যাচাই ছাড়া render করে | ✅ Solved |
| 27 | Header-এ `Requires PHP` নেই / নতুন PHP syntax | ✅ Solved |
| 28 | WP_DEBUG চালু রেখে activation clean | ✅ (code-এ) / ⏳ live test বাকি |
| 29 | Dashboard demo iframe readme-তে নেই | ✅ Solved |
| 30 | Readme-তে 404 link | ✅ নেই |
| 31 | Public analytics collector-এ fake data নেয় | ➖ N/A |
| 32 | CPT `template_lock`, core block ব্যবহার করা যায় না | ✅ Solved |
| + | Stored XSS: answer/icon HTML | ✅ আসল ঝুঁকি না: WordPress নিজে (5.3.1+) `unfiltered_html` ছাড়া user-এর block attribute kses করে (test করা হয়েছে) |

**মোট (6 Dec শেষ আপডেট):** ❌ খোলা issue নেই · ⚠️ ২টা risk (#8 `.labelPro` CSS, #22-এর `build/*.asset.php`) · বাকি সব Solved / N/A

---

## ✅ 6 Dec 2026: যা solve করা হয়েছে (Text domain + Freemius সরানো)

### 1. Text domain: সব জায়গায় `faq-and-answers` (sheet #11, #15)

**Where / কী বদলানো হয়েছে:**

| File | আগে | এখন |
|---|---|---|
| [src/utils/options.js:4-5](../src/utils/options.js#L4-L5) | `__('General', 'faa')` | `__('General', 'faq-and-answers')` |
| [src/Components/Backend/Settings/Style/Style.js](../src/Components/Backend/Settings/Style/Style.js) | `__("Row Gap")`, `__("Column Gap")`, আর ৪টা `'faa'` | সবগুলোতে `'faq-and-answers'` |
| [src/shortcode/shortcode.js:9-11](../src/shortcode/shortcode.js#L9-L11) | `'advanced-post-block'` | `'faq-and-answers'` |
| [src/utils/panel/ThemeSwitcher.js](../src/utils/panel/ThemeSwitcher.js) | `__(buttonLabel, "counters-block")` (variable + ভুল domain) | default `__("More Themes", "faq-and-answers")`, ভেতরে শুধু `{buttonLabel}` |
| [includes/class_faaAdmin.php](../includes/class_faaAdmin.php) | `'ShortCode'`, `'Date'`, `Copy To Clipboard`, CPT `label`/`description` translate হতো না | `__()` / `esc_html__()` + `'faq-and-answers'` |
| bpl-tools (shared, **বদলানো হয়নি**) | প্রায় ২২৬টা `__()`-এ domain নেই | build-এর সময় নতুন babel plugin সবগুলোতে domain বসায় |

**How:**
- নতুন [build-tools/babel-plugin-text-domain.js](../build-tools/babel-plugin-text-domain.js): `@wordpress/i18n` বা `wp.i18n` থেকে আসা `__`, `_x`, `_n`, `_nx` call-এ domain না থাকলে বসায়, অন্য domain থাকলে বদলে `faq-and-answers` করে। একই নামের অন্য function ছোঁয় না।
- [webpack.config.js](../webpack.config.js): babel-loader-এ এই plugin যোগ করা হয়েছে (`withTextDomain`)।
- `npm run build` (production) চালানো হয়েছে।

**যাচাই:** build-এর সব JS-এ domain গোনা হয়েছে → `admin-dashboard.js` 125, `index.js` 130, `template-library.js` 20, `shortcode.js` 2, `icon-library.js` 1, **সবগুলো `"faq-and-answers"`**। Domain ছাড়া call 0, variable দেওয়া call 0। Plugin Check-এ কোনো i18n error নেই।

**পুরনো user:** text domain-এর সাথে কোনো data বা setting যুক্ত নেই, তাই কিছু বদলায় না।

---

### 2. `vendor/freemius-lite` সরানো হয়েছে (sheet #17, #22, #23(ক)(খ))

**কী মোছা হয়েছে:** পুরো `vendor/` folder (freemius-lite 2.1.3, ১৫টা file: opt-in form, admin notice JS, activation redirect, usage tracking, api.bplugins.com / wp.freemius.com-এ data পাঠানো)।

**কী কী বদলানো হয়েছে:**
- [faq-and-answers.php](../faq-and-answers.php):
  - `fs_lite_dynamic_init()` / `require vendor/freemius-lite/start.php` / `faa_fs_loaded` action সরানো হয়েছে।
  - নতুন `afaq_pro_is_active()`: Awesome FAQ Pro চালু থাকলে free কিছুই load করে না, আর **কাউকে deactivate করে না**। Load order যা-ই হোক, `active_plugins` দেখে ঠিক করে।
  - নতুন `AFAQ_Pro_Handoff` + ছোট একটা `faa_fs()`: এটা SDK না, কোথাও কিছু পাঠায় না। Pro-র main file `function_exists('faa_fs')` দিয়ে দেখে free চালু আছে কিনা। এটা না থাকলে free চালু অবস্থায় Pro activate করলে **fatal error** হচ্ছিল (test-এ ধরা পড়েছে)। এখন Pro activate হলে free শুধু **নিজেকে** বন্ধ করে।
- নতুন [uninstall.php](../uninstall.php): পুরনো site-এর `uninstall_plugins` option-এ `Freemius::_uninstall_plugin_hook` রেজিস্টার করা ছিল। Vendor ছাড়া plugin delete করলে সেটা fatal দিত। এখন `uninstall.php` থাকায় WordPress ওই পুরনো hook বাদ দিয়ে দেয়। কোনো FAQ, setting বা shared `fs_lite_accounts` মোছা হয় না। শুধু এই plugin-এর ৪টা opt-in option মোছে, তাও Pro install করা না থাকলে।
- [readme.txt](../readme.txt): Source Code থেকে freemius-lite লাইন সরানো; External services-এ "Freemius (usage tracking opt-in and checkout)" → **"Freemius (checkout)"** (Pricing page-এর Buy বোতাম এখনো আছে); changelog-এ ৩টা লাইন।
- [src/Admin/dashboard.js](../src/Admin/dashboard.js): Freemius-এর পুরনো comment বদলানো হয়েছে।

**যা রাখা হয়েছে (Freemius SDK না):** dashboard-এর Pricing page-এর checkout ([src/Admin/utils/data.js:238](../src/Admin/utils/data.js#L238) `freemius: {product_id, plan_id, public_key}`)। এটা শুধু admin "Buy" click করলে checkout.freemius.com খোলে, আর readme-তে documented।

---

### 3. Test (Local site `wordpressdev.local`, WP_DEBUG চালু)

| Test | ফল |
|---|---|
| সব PHP file-এ `php -l` (PHP 8.2) | ✅ 0 error |
| Plugin load: `AFAQ_Plugin`, `AFAQ_Admin`, `AFAQ_Ajax`, `FAQBlock` আছে; `FSActivate` / `BPluginsFSLite` নেই | ✅ |
| Block `faa/faq-and-answers` registered, CPT `faq_cpt`, shortcode `[faq]` | ✅ |
| `[faq id=4158]`, `[faq id=3591]`-এর output **আগের version-এর সাথে হুবহু এক** (md5 মিলেছে) | ✅ |
| Frontend `/faq/` (block ৯৩ বার render) | ✅ 200, 0 error |
| Admin: Dashboard, Plugins, FAQ list, Demo & Help dashboard, Add New, FAQ edit (block editor) | ✅ সব 200, 0 PHP error |
| Admin page-এ freemius-lite-এর JS (`bsdk-admin-notice`, `opt-in-form.js`) | ✅ আর load হয় না |
| পুরনো opt-in page `admin.php?page=faq-and-answers-opt-in` | ✅ আর নেই (redirect-ও নেই) |
| **Old user A:** free চালু অবস্থায় Pro activate | ✅ Pro activate হয়, free নিজে বন্ধ হয়, 0 error (handoff-এর আগে এখানে fatal ছিল) |
| **Old user B:** Pro চালু অবস্থায় free activate | ✅ দুটোই active, শুধু Pro load হয়, free idle, 0 error |
| **Old user C:** Pro deactivate → শুধু free | ✅ free আবার load হয়, shortcode output আগের মতোই এক |
| Free deactivate → activate (WP_DEBUG) | ✅ `debug.log`-এ নতুন কিছু নেই |
| Uninstall routine (`uninstall_plugin()`) | ✅ পুরনো Freemius hook সরে গেছে, FAQ post ৪টা আর `fs_lite_accounts` আছে |
| Plugin Check | ✅ শুধু dev dotfile (`.eslintrc.js`, `.phpcs.xml`, `.distignore`, `.gitignore`), যেগুলো `.distignore` দিয়ে release থেকে বাদ যায় |

Test শেষে site আগের অবস্থায় ফেরত আনা হয়েছে (free active, Pro inactive)।

**Backup:** পুরনো `build/`, `vendor/`, `faq-and-answers.php`, `readme.txt`-এর কপি scratchpad-এ রাখা আছে, আর git-এ আগের commit (`a3159a6`) থেকেও ফেরত আনা যায়।

> Sheet-এ ৩৩টা row আছে, যার প্রথমটা header। তাই issue নম্বর ১ থেকে ৩২, আর শেষের "+" row-টা XSS, যেটা #14 আর #25 থেকে আলাদা করে লেখা হয়েছে।

---

## ❌ 6 Dec-এর প্রথম চেকে পাওয়া issue (বিস্তারিত)

> **আপডেট:** #11, #15, #17, #22-এর vendor অংশ আর #23-এর (ক)(খ) অংশ এখন solved, উপরে "✅ 6 Dec 2026: যা solve করা হয়েছে" দেখুন। নিচের লেখা প্রথম চেকের সময়ের, রেফারেন্সের জন্য রাখা আছে।

### 11. Text domain slug-এর সাথে মেলে না: ❌ Issue আছে
**Sheet:** "Text domain plugin slug-এর সঙ্গে মেলে না… অন্য plugin-এ: csf, bgallery, খালি domain…"

**Where:**
- [src/utils/options.js:4-5](../src/utils/options.js#L4-L5): `__('General', 'faa')`, `__('Style', 'faa')`
- [src/shortcode/shortcode.js:9](../src/shortcode/shortcode.js#L9), [src/shortcode/shortcode.js:11](../src/shortcode/shortcode.js#L11): `'advanced-post-block'`
- [src/utils/panel/ThemeSwitcher.js:53](../src/utils/panel/ThemeSwitcher.js#L53): `"counters-block"`
- Build-এ পাওয়া গেছে: `build/index.js`-এ `'faa'` ৬ বার আর `counters-block` ১ বার; `build/shortcode.js`-এ `advanced-post-block` ২ বার; `build/admin-dashboard.js`-এ `advanced-post-block` ১ বার (bpl-tools থেকে আসে)।
- PHP-তে সব string `faq-and-answers` ✅

**How to fix:** সব জায়গায় domain হবে `faq-and-answers`, তারপর `npm run build`।

```js
// src/utils/options.js
{ name: 'general', title: __('General', 'faq-and-answers') },
{ name: 'style',   title: __('Style', 'faq-and-answers') }

// src/shortcode/shortcode.js
tooltip.innerHTML = wp.i18n.__('Copied Successfully!', 'faq-and-answers');
tooltip.innerHTML = wp.i18n.__('Copy To Clipboard', 'faq-and-answers');
```

---

### 15. Translation function-এ domain নেই / variable দেওয়া: ❌ Issue আছে
**Sheet:** "Translation function-এ text domain নেই, বা variable দেওয়া; gettext-এ string literal না দিয়ে variable দেওয়াও ভুল।"

**Where:**
- Domain নেই: [src/Components/Backend/Settings/Style/Style.js:49](../src/Components/Backend/Settings/Style/Style.js#L49) `__("Row Gap")`, [Style.js:57](../src/Components/Backend/Settings/Style/Style.js#L57) `__("Column Gap")`
- Variable দেওয়া: [src/utils/panel/ThemeSwitcher.js:53](../src/utils/panel/ThemeSwitcher.js#L53) `__(buttonLabel, "counters-block")`
- bpl-tools থেকে build-এ আসা: `build/*.js`-এ domain ছাড়া প্রায় **২২৬টা** `__('…')` (Pricing, FeatureCompare, Demos ইত্যাদি, যেমন `__('Monthly')`, `__('Compare')`)।
- PHP-তে translate করা হয়নি এমন string: [includes/class_faaAdmin.php](../includes/class_faaAdmin.php) `sc_setCustomColumn_edit()`-এ `'ShortCode'`, `'Date'`; `sc_manageCustomColumn()`-এ `Copy To Clipboard`।

**How to fix:**
```js
// Style.js
label={__("Row Gap", "faq-and-answers")}
label={__("Column Gap", "faq-and-answers")}

// ThemeSwitcher.js: translate করা string প্রপ হিসেবে পাঠান, ভেতরে আবার __() করবেন না
<ThemeSwitcher buttonLabel={__('Change Theme', 'faq-and-answers')} />
// ...component-এর ভেতরে:
{buttonLabel}
```
```php
// class_faaAdmin.php
$column['shortcode'] = __('ShortCode', 'faq-and-answers');
$column['date']      = __('Date', 'faq-and-answers');
// ...
'<span class="tooltip">' . esc_html__('Copy To Clipboard', 'faq-and-answers') . '</span>'
```
bpl-tools-এর জন্য দুটো উপায়: (ক) bpl-tools-এ প্রতিটা `__()` call-এ domain parameter যোগ করা, অথবা (খ) webpack-এ build-এর সময় domain বসানো (যেমন `@wordpress/babel-plugin-makepot` বা একটা ছোট babel plugin, যেটা domain না থাকলে `'faq-and-answers'` বসায়)। bpl-tools-এ ঠিক করলে সব bPlugins plugin-এ একসাথে ঠিক হবে।

---

### 21. Admin menu position 20: ❌ Issue আছে
**Sheet:** "High admin menu position (20) colliding with core WordPress menus"

**Where:** [includes/class_faaAdmin.php:101](../includes/class_faaAdmin.php#L101): `'menu_position' => 20` (20 = Pages)

**How to fix:** লাইনটা মুছে দিন (তাহলে menu Comments-এর নিচে বসবে), অথবা core যে position নেয় না এমন একটা মান দিন:
```php
// 'menu_position' => 20,   ← মুছে দিন
'menu_position' => 26,      // অথবা এটা (Comments=25-এর পরে, কোনো core item এখানে নেই)
```

---

### 22. PHP file-এ ABSPATH guard নেই: ❌ Issue আছে (vendor + build)
**Sheet:** "Direct file access allowed… Every PHP file needs the ABSPATH guard."

**Where:** plugin-এর নিজের সব PHP file-এ (`includes/`, main file, `render.php`) guard আছে ✅। নিচের file-গুলোতে নেই:
- `vendor/freemius-lite/start.php`
- `vendor/freemius-lite/index.php`
- `vendor/freemius-lite/inc/Base/Freemius_Lite.php`
- `vendor/freemius-lite/inc/Base/FSActivate.php`
- `vendor/freemius-lite/build/admin-notice.asset.php`, `opt-in-form.asset.php`
- `build/*.asset.php` (৫টা, `@wordpress/scripts` নিজে তৈরি করে)

**How to fix:** প্রতিটা file-এর `<?php`-এর ঠিক পরে এটা বসান:
```php
<?php
if (!defined('ABSPATH')) {
    exit;
}
```
- freemius-lite: SDK repo-তে (`bPlugins/freemius-lite`) ঠিক করুন, তারপর vendor আপডেট করুন।
- `build/*.asset.php`: শুধু `return array(...)` থাকে, Plugin Check সাধারণত এগুলো ধরে না। তবু পুরোপুরি নিরাপদ থাকতে চাইলে build-এর পরে একটা ছোট script দিয়ে guard যোগ করা যায়।

---

### 23. Bulk activation-এর পর redirect / সব admin page-এ asset / version প্রতিবার বদলায়: ❌ Issue আছে
**Sheet:** "Setup redirect after bulk activation; dashboard hid other plugins' notices; Upgrade button CSS on every admin page… Freemius opt-in redirect also fired after bulk activation; plugin CSS/JS also loaded on plugins.php, and the admin menu CSS version changed on every load."

| অংশ | Status |
|---|---|
| Upgrade button CSS সব admin page-এ | ✅ Solved: `admin_head`-এর `<style>` মুছে ফেলা হয়েছে, style এখন menu label-এর inline `style` attribute-এ ([class_faaAdmin.php:142](../includes/class_faaAdmin.php#L142)) |
| Plugin-এর নিজের JS/CSS | ✅ শুধু `faq_cpt` আর Dashboard screen-এ ([class_faaPlugin.php:34-47](../includes/class_faaPlugin.php#L34-L47)) |
| **(ক) Freemius opt-in redirect** | ❌ |
| **(খ) freemius-lite JS সব admin page-এ** | ❌ |
| **(গ) localhost-এ version = `time()`** | ❌ |

**(ক) Where:** `vendor/freemius-lite/inc/Base/FSActivate.php:251-259` (`admin_head()`)। Activation-এর পর প্রথম যে admin page খোলা হবে (post.php ছাড়া), সেখানেই JS দিয়ে `…-opt-in` page-এ redirect করে। Bulk activation (`activate-multi`) বা network activation কিছুই check করা হয় না।

**How to fix:**
```php
function admin_head()
{
    $redirect = get_option("$this->prefix-redirect", false);
    if ($redirect) {
        return;
    }
    // Bulk / network activation বা AJAX হলে redirect করবেন না
    // phpcs:ignore WordPress.Security.NonceVerification.Recommended
    if (isset($_GET['activate-multi']) || is_network_admin() || wp_doing_ajax() || !current_user_can('manage_options')) {
        update_option("$this->prefix-redirect", true);
        return;
    }
    update_option("$this->prefix-redirect", true);
    wp_safe_redirect(admin_url('admin.php?page=' . dirname($this->base_name) . '-opt-in'));
    exit;
}
```
(`admin_head`-এ header আগেই পাঠানো হয়ে যায়, তাই redirect-টা `admin_init`-এ সরিয়ে `wp_safe_redirect()` ব্যবহার করুন।)

**(খ) Where:** `vendor/freemius-lite/inc/Base/FSActivate.php:300`: `enqueue_assets()` প্রতিটা admin page-এ `admin-notice.js` load করে। একইভাবে `admin_footer`-এ `opt_in_modal` / `initialize_opt_in` আর `admin_notices`-এ `fs_admin_notice` সব page-এ চলে।

**How to fix:** শুধু দরকারি screen-এ load করুন:
```php
function enqueue_assets($hook)
{
    $own = ['plugins.php', 'admin_page_' . dirname($this->base_name) . '-opt-in'];
    if (!in_array($hook, $own, true)) {
        return;
    }
    wp_enqueue_script('bsdk-admin-notice', /* ... */);
    // ...
}
```

**(গ) Where:** [faq-and-answers.php:30-35](../faq-and-answers.php#L30-L35): host `localhost` হলে `AFAQ_VERSION = time()`। Reviewer সাধারণত localhost-এ test করে, তাই সব asset-এর `?ver=` প্রতি load-এ বদলায়।

**How to fix:**
```php
define(
    'AFAQ_VERSION',
    (defined('AFAQ_DEV') && AFAQ_DEV)
        ? time()
        : (!empty($afaq_header['Version']) ? $afaq_header['Version'] : '2.5.7')
);
```
নিজের local-এ `wp-config.php`-তে `define('AFAQ_DEV', true);` রাখুন।

---

### 24. Password-protected FAQ shortcode দিয়ে দেখা যায়: ❌ Issue আছে
**Sheet:** "[3d_viewer_product] showed draft, private and password-protected products… Same issue: an ACF REST route returned data from password-protected posts."

**Where:** [includes/class_faaPlugin.php:108-110](../includes/class_faaPlugin.php#L108-L110) `faq_shortcode()`: draft/private আটকানো হয় (`'publish' !== post_status`) ✅, কিন্তু **password check নেই**। তাই password দেওয়া কিন্তু published FAQ যেকোনো page-এ `[faq id=…]` দিয়ে দেখা যায়।

**How to fix:** status check-এর ঠিক নিচে:
```php
if ($post && 'publish' !== $post->post_status) {
    $post = null;
}
// নতুন: password-protected FAQ, visitor password দেয়নি
if ($post && post_password_required($post)) {
    $post = null;
}
```

---

### 25. `<style>`-এ unchecked style value (CSS injection): ❌ Issue আছে
**Sheet:** "Style values (colour, size, background image, uniqueId) reached a `<style>` block unchecked (CSS injection)."

**Where:**
- [src/Components/Common/Style.js:42](../src/Components/Common/Style.js#L42): block attribute-এর color, size, padding, border, background value সরাসরি `<style dangerouslySetInnerHTML>`-এ বসানো হয়, কোনো check ছাড়া। এটা frontend-এও চলে (`view.js`)।
- [src/render.php](../src/render.php): attribute যেমন আছে তেমনই `data-attributes`-এ যায়। Server-side-এ sanitize হয় না।
- Shortcode fallback: [class_faaPlugin.php:157-167](../includes/class_faaPlugin.php#L157-L167): post meta থেকে `ba_quest_font_color`, `ba_quest_font_size` ইত্যাদি check ছাড়া attribute-এ বসানো হয়।

**ঝুঁকি:** `unfiltered_html` নেই এমন একজন Contributor color-এর মান হিসেবে `red;}</style><img src=x onerror=alert(1)>` বা `red;} body{display:none}` সেভ করতে পারে।

**How to fix:** PHP-তে render-এর আগে sanitize করুন (frontend আসলে এই data থেকেই render হয়):
```php
// render.php, $afaq_attributes তৈরির পরে
$afaq_attributes = FAQBlock::sanitizeAttributes($afaq_attributes);
```
```php
// faq-and-answers-block.php, FAQBlock-এর ভেতরে
public static function cssValue($v)
{
    if (!is_string($v)) {
        return $v;
    }
    // CSS থেকে বের হওয়ার character বাদ দিন
    return preg_replace('/[<>{};\\\\"]|\/\*|\*\//', '', $v);
}

public static function sanitizeAttributes($attrs)
{
    if (isset($attrs['Styles']) && is_array($attrs['Styles'])) {
        array_walk_recursive($attrs['Styles'], function (&$v) { $v = self::cssValue($v); });
    }
    return $attrs;
}
```
Shortcode fallback-এ:
```php
$font_color     = sanitize_hex_color(get_post_meta($faq_id, 'ba_quest_font_color', true)) ?: '';
$ans_font_color = sanitize_hex_color(get_post_meta($faq_id, 'ba_ans_font_color', true)) ?: '';
$font_size      = preg_replace('/[^0-9.a-z%]/i', '', (string) get_post_meta($faq_id, 'ba_quest_font_size', true));
$ans_font_size  = preg_replace('/[^0-9.a-z%]/i', '', (string) get_post_meta($faq_id, 'ba_ans_font_size', true));
```
JS-এ (editor-এর জন্য): `Style.js`-এ `getBackgroundCSS` / `getTypoCSS`-এর output বসানোর আগে একই regex দিয়ে পরিষ্কার করুন। bpl-tools-এর `utils/getCSS`-এ ঠিক করলে সব plugin-এ ঠিক হবে।

---

### + Stored XSS: answer / icon HTML escape ছাড়া render: ❌ Issue আছে
**Sheet:** #14 "Shortcode-এর output escape করা হয় না" আর #25-এর সাথে যুক্ত (output-এ unescaped user data)।

**Where:** `faq.answer` আর open/close icon-এর SVG string `dangerouslySetInnerHTML` দিয়ে render হয়:
- [src/Components/Common/Section/Content.js:77](../src/Components/Common/Section/Content.js#L77), [:80](../src/Components/Common/Section/Content.js#L80), [:90](../src/Components/Common/Section/Content.js#L90), [:141-153](../src/Components/Common/Section/Content.js#L141-L153)
- [src/Components/Common/Section/ContentSix.js:20](../src/Components/Common/Section/ContentSix.js#L20)
- [themes/ThemeOne.js:61-77](../src/Components/Common/themes/ThemeOne.js#L61-L77), [ThemeTwo.js:71](../src/Components/Common/themes/ThemeTwo.js#L71), [ThemeSeven.js:61-80](../src/Components/Common/themes/ThemeSeven.js#L61-L80), [ThemeEight.js:46-66](../src/Components/Common/themes/ThemeEight.js#L46-L66), [ThemeNine.js:28-41](../src/Components/Common/themes/ThemeNine.js#L28-L41), [ThemeTwelve.js:61-80](../src/Components/Common/themes/ThemeTwelve.js#L61-L80)
- Block attribute-এ WordPress kses চালায় না, আর `render.php` JSON সরাসরি পাঠায়। ফলে একজন Contributor answer-এ `<img src=x onerror=…>` রাখলে visitor-এর browser-এ, বা যে admin preview করবে তার browser-এ script চলবে।

**How to fix:** PHP-তে (আসল সুরক্ষা):
```php
// FAQBlock::sanitizeAttributes()-এর ভেতরে
$svg_allowed = [
    'svg'  => ['xmlns' => true, 'viewbox' => true, 'width' => true, 'height' => true, 'fill' => true, 'class' => true, 'stroke' => true, 'stroke-width' => true, 'aria-hidden' => true],
    'path' => ['d' => true, 'fill' => true, 'stroke' => true, 'stroke-width' => true, 'stroke-linecap' => true, 'stroke-linejoin' => true],
    'g' => ['fill' => true], 'circle' => ['cx' => true, 'cy' => true, 'r' => true, 'fill' => true],
    'line' => ['x1' => true, 'y1' => true, 'x2' => true, 'y2' => true, 'stroke' => true],
    'polyline' => ['points' => true, 'fill' => true, 'stroke' => true], 'rect' => ['x' => true, 'y' => true, 'width' => true, 'height' => true, 'rx' => true, 'fill' => true],
];

if (!empty($attrs['faqData']) && is_array($attrs['faqData'])) {
    foreach ($attrs['faqData'] as $i => $item) {
        if (isset($item['question'])) {
            $attrs['faqData'][$i]['question'] = wp_kses_post($item['question']);
        }
        if (isset($item['answer'])) {
            $attrs['faqData'][$i]['answer'] = wp_kses_post($item['answer']);
        }
    }
}
// icon (যে attribute-এ open/close SVG থাকে)
foreach (['openIcon', 'closeIcon'] as $k) {   // ← আসল attribute-এর নাম বসান
    if (isset($attrs[$k]) && is_string($attrs[$k])) {
        $attrs[$k] = wp_kses($attrs[$k], $svg_allowed);
    }
}
```
JS-এ (editor preview-এর জন্য):
```js
import { safeHTML } from '@wordpress/dom';
<div className="faq-answer-para" dangerouslySetInnerHTML={{ __html: safeHTML(faq.answer) }} />
```

---

## ⚠️ Risk (reviewer প্রশ্ন করতে পারে)

### 8. Free-এ অব্যবহৃত lock code / Pro-lock CSS: ⚠️ Risk
**Sheet:** "Pro-lock CSS (.bplProIdentifier, .labelPro, "Pro" badge) in the block editor CSS…"

**Where:**
- `build/index.css`-এ `.labelPro` selector ১২ বার আছে। এটা bpl-tools থেকে আসে: `../bpl-tools/Components/style.scss`, `ProControls/BControlPro/BControlPro.scss`, `RadioControlPro.scss`।
- [src/Admin/utils/blocks.js](../src/Admin/utils/blocks.js)-এ `isPremium: true`: এগুলো আলাদা Pro plugin-এর block-এর তালিকা, শুধু "Get Pro" link দেখায়, free-এর কিছু lock করে না। এটা সাধারণত গ্রহণযোগ্য, তবে reviewer-কে ব্যাখ্যা দিতে হতে পারে।
- [ProFeaturesCard.js:29](../src/Components/Backend/Settings/General/ProFeaturesCard.js#L29): "Upgrade to Pro" card। এটা upsell, lock না।

**How to fix:** free build-এ যেসব Pro-control import হয় না, তাদের SCSS-ও import করবেন না। যেমন bpl-tools-এর `Components/style.scss` থেকে `.labelPro` অংশটা আলাদা file-এ সরিয়ে শুধু Pro plugin-এ import করুন। তারপর `npm run build` আর `grep labelPro build/*.css` → ০।

### 9. Analytics: ➖ N/A, কিন্তু ⚠️ readme-তে ভুল ধারণা হতে পারে
**Where:** free code-এ analytics-এর কিছু নেই (কোনো `register_rest_route` / `wp_ajax_nopriv` / analytics table নেই) ✅। কিন্তু [readme.txt](../readme.txt)-এর Description ("An analytics dashboard also shows which questions get the most views…") আর FAQ "Can I track how visitors use my FAQs? → Yes."-এ লেখা নেই যে এটা Pro। Reviewer free-এ এই feature খুঁজে না পেলে "locked feature / trialware" ভাবতে পারে।

**How to fix:** readme-তে স্পষ্ট করে লিখুন:
```
= Can I track how visitors use my FAQs? =
Yes, with the Pro version. Its analytics dashboard shows which questions get the most views, clicks, and engagement.
```

### 17. Activate করলে অন্য plugin deactivate হয়: ⚠️ Risk
**Sheet:** "Activate করলে My Social Feeds বন্ধ করে দেয়… 3D Viewer activate করলে 3D Viewer Premium deactivate হয়ে যেত।"

**Where:**
- [faq-and-answers.php:18-19](../faq-and-answers.php#L18-L19): `faa_fs()` আগে থেকে থাকলে (মানে Pro চালু থাকলে) `faa_fs()->set_basename(true, __FILE__)` call হয়।
- `vendor/freemius-lite/start.php:56-66` `set_basename()`: এটা `faq-and-answers/faq-and-answers.php` **আর** `faq-and-answers-pro/faq-and-answers.php` দুটোই deactivate করে। Pro-র main file-এর নাম যদি `faq-and-answers.php` হয়, তাহলে Pro চালু থাকা অবস্থায় free activate করলে **Pro deactivate হয়ে যাবে**। Sheet-এর 3D Viewer-এর ঘটনাটা ঠিক এরকমই।
- YouTube: readme-তে শুধু video link আছে (WordPress.org নিজে embed করে); plugin code-এ কোনো YouTube iframe নেই ✅।

**How to fix:** free-কে কখনো Pro deactivate করতে দেবেন না। Free শুধু নিজে চুপচাপ বন্ধ থাকবে (load হবে না):
```php
function set_basename($is_premium, $__FILE__)
{
    // free load হচ্ছে, কিন্তু Pro আগেই চালু: free নিজের code load করবে না, অন্য কাউকে deactivate করবে না
    return;
}
```
অথবা main file-এ:
```php
if (function_exists('faa_fs')) {
    return; // Pro চালু, free কিছু করবে না
}
```
আর deactivate করতেই হলে শুধু **নিজেকে** (free) deactivate করুন, তারপর একটা admin notice দেখান যে Pro চালু থাকায় free বন্ধ করা হয়েছে।

---

## ✅ Solved / নেই

### 1. Remote images / sample video: ✅ Solved
**Where:** `src`, `build`, `includes`, `vendor`-এ Unsplash, Imgur, ibb, picsum, MDN video ইত্যাদির কোনো URL load হয় না। Sample ছবি `assets/images/samples/`-এ রাখা আছে। পুরনো সেভ করা Unsplash URL [faq-and-answers-block.php:18-55](../faq-and-answers-block.php#L18-L55)-এ local ছবিতে map হয়। `build/index.js`-এ `developer.mozilla.org` শুধু একটা code comment (dnd-kit library), এখান থেকে কিছু load হয় না। Readme-তে Unsplash license credit আছে।

### 2. Source code / public repo: ✅ Solved
**Where:** `src/` plugin-এর ভেতরে আছে এবং `.distignore`-এ বাদ দেওয়া হয়নি। [readme.txt:283-296](../readme.txt#L283-L296)-এ `== Source Code ==` section-এ ৩টা public repo আর build-এর ধাপ আছে। তিনটা repo-ই খোলে (HTTP 200)। **খেয়াল রাখুন:** release-এর আগে GitHub-এ `2.5.7` tag push করতে হবে (sheet-এ উল্লেখ আছে: "readme যে GitHub tag দেখায় সেটা নেই")।

### 3. Consent ছাড়া Google Fonts: ✅ Solved
**Where:** admin dashboard-এর `@import` build-এর সময় সরিয়ে ফেলা হয় ([build-tools/strip-remote-font-imports-plugin.js](../build-tools/strip-remote-font-imports-plugin.js)), তাই কোনো build CSS-এ `fonts.googleapis` নেই। `build/index.js` আর `build/view.js`-এ Google Fonts link তৈরি হয় শুধু তখন, যখন user নিজে Typography-তে Google font বাছেন। এটা readme-র `= Google Fonts =` section-এ documented।

### 4. GPL-incompatible library: ➖ N/A
GSAP, GreenSock, Fancybox কোথাও নেই।

### 5. Phoning home (Template Library): ✅ Solved
**Where:** [includes/Templates/Templates.php:50-58](../includes/Templates/Templates.php#L50-L58): `afaq_remote_templates` default **off**। `remote()` consent ছাড়া কোনো request পাঠায় না (`:175`)। চালু করতে `manage_options` লাগে (`template_remote()`)। Site URL পাঠানো হয় না। Readme-তে documented।

### 6. Trialware: ✅ Solved
**Where:** `src`/`includes`-এ `AFAQ_HAS_PRO`, `isPro`, `premiumProps`, `ProModal`-এর মতো কোনো lock নেই। Template server-এর Pro template গুলো দেখানোই হয় না (`without_pro()`), তাই free-এ locked কিছু চোখে পড়ে না। CPT-তে `template_lock` নেই।

### 7. CDN থেকে remote file: ✅ Solved
**Where:** কোনো `wp_enqueue_*`-এ বাইরের URL নেই। jsDelivr, unpkg, cdnjs, cdn.plyr.io, Font Awesome CDN কিছুই নেই।

### 10. `WP_PLUGIN_DIR` / `WP_PLUGIN_URL`: ✅ নেই
সব জায়গায় `plugin_dir_url(__FILE__)` / `plugin_dir_path(__FILE__)` ব্যবহার করা হয়েছে ([faq-and-answers.php:38-39](../faq-and-answers.php#L38-L39))।

### 12. `Requires at least`: ✅ Solved
Plugin header আর readme দুটোতেই `Requires at least: 6.5`, `Requires PHP: 7.4`, আর `Stable tag` = `Version` = `2.5.7`। মিলে যায়।

### 13. ps.w.org logo / Freemius checkout: ✅ Solved
Freemius opt-in form-এর logo `ps.w.org` (WordPress.org-এর নিজের CDN) থেকে আসে, এটা ছাড় পায়। Dashboard-এর logo local (`assets/images/promo-icon.svg`)। Readme-তে `= Freemius … checkout =` section আছে, যেখানে লেখা আছে যে checkout.freemius.com শুধু "Buy" click করলে খোলে।

### 14. Shortcode output escape: ✅ Solved
**Where:** [class_faaAdmin.php](../includes/class_faaAdmin.php)-এর shortcode column-এ `esc_attr` আছে। [class_faaPlugin.php:203-208](../includes/class_faaPlugin.php#L203-L208)-এর error message-এ `esc_html` আছে। Block-এর output WordPress-এর `render_block()` দিয়ে যায়। (JS-এ HTML render-এর সমস্যাটা উপরে **+ Stored XSS**-এ দেখুন।)

### 16. Capability check: ✅ Solved
**Where:** [class_faaAjax.php:28-35](../includes/class_faaAjax.php#L28-L35)-এ nonce + `manage_options`। Template endpoint-এ `guard()`, মানে nonce + `edit_posts`; online চালু করতে `manage_options`; image import-এ `upload_files`। freemius-lite-এর AJAX-এ nonce + `manage_options`।

### 18. Outdated library: ✅ নেই
কোনো 3rd-party library bundle করা নেই (Chart.js, Plyr, Swiper, Codestar কিছুই না)। শুধু `@wordpress/scripts` আর `react-router-dom` v7, দুটোই নতুন।

### 19. Undocumented external service: ✅ Solved
Code-এ যত service আছে (templates.bplugins.com, api.bplugins.com, Freemius, checkout.freemius.com, Google Fonts, demo.bplugins.com), সবগুলো readme-র `== External services ==`-এ লেখা আছে, Terms আর Privacy link সহ। `api.wordpress.org` ছাড় পায়। `bblockswp.com` শুধু নতুন tab-এ খোলা link, iframe না।

### 20. Core file সরাসরি load: ✅ Solved
- [Image.php:165-167](../includes/Templates/Image.php#L165-L167): `function_exists` check + `require_once`।
- freemius-lite `FS_Lite.php:38-40`: `plugin.php` load হয় `function_exists('get_plugin_data')` check সহ। এটা গ্রহণযোগ্য।
- `update.php` বা `class-simplepie.php` কোথাও load হয় না।

### 26. Shortcode প্রথম block যাচাই ছাড়া render: ✅ Solved
[class_faaPlugin.php:84-110](../includes/class_faaPlugin.php#L84-L110): post type `faq_cpt` আর status `publish` হতে হবে। ভুল id দিলে visitor কিছুই দেখে না। (Password-এর বাকি অংশ উপরে **#24**-এ।)

### 27. `Requires PHP` / নতুন syntax: ✅ Solved
Header আর readme দুটোতেই `Requires PHP: 7.4`। Code-এ `str_contains`, `match`, `?->`, `enum`, `readonly` নেই। freemius-lite-এর `: void` return type আর `??` PHP 7.4-এ চলে।

### 28. WP_DEBUG activation: ✅ code-এ / ⏳ live test বাকি
সব PHP file-এ `php -l` (PHP 8.2) চালানো হয়েছে, 0 syntax error। Activation hook কিছু print করে না, কোনো table বানায় না। **Release-এর আগে:** `WP_DEBUG` + `WP_DEBUG_LOG` চালু রেখে একটা নতুন site-এ deactivate → activate করে `debug.log` খালি কিনা দেখুন (PHP 7.4 আর 8.3 দুটোতেই)।

### 29. Dashboard demo iframe: ✅ Solved
Demo iframe-গুলো `demo.bplugins.com` থেকে আসে, এটা readme-র `= bPlugins demo site =`-এ documented। Block-এর demo বোতামটা `bblockswp.com`-এর একটা link, iframe না।

### 30. Readme-তে 404 link: ✅ নেই
Readme-র সব URL `curl` দিয়ে খোলা হয়েছে। সব 200, শুধু unsplash.com (401), gnu.org আর buymeacoffee (403)। এগুলো bot block করে, browser-এ ঠিকঠাক খোলে।

### 31. Public analytics collector: ➖ N/A
Free-এ কোনো `wp_ajax_nopriv_*` বা public REST route নেই।

### 32. CPT `template_lock`: ✅ Solved
[class_faaAdmin.php:85-107](../includes/class_faaAdmin.php#L85-L107): শুধু `template` আছে, `template_lock` নেই। `allowed_block_types_all`-এ FAQ block-এর সাথে ২২টা core block দেওয়া আছে, আর `afaq_cpt_allowed_blocks` filter দিয়ে আরও যোগ করা যায়।

---

## কাজের তালিকা (priority অনুযায়ী)

1. ❌ **#25 + XSS:** `render.php`-এ `FAQBlock::sanitizeAttributes()` (answer/question → `wp_kses_post`, icon → SVG `wp_kses`, CSS value পরিষ্কার), shortcode meta sanitize, JS-এ `safeHTML`
2. ❌ **#24:** shortcode-এ `post_password_required()`
3. ❌ **#21:** `menu_position` 20 সরানো
4. ❌ **#23(গ):** `AFAQ_VERSION`-এ `time()` শুধু `AFAQ_DEV` থাকলে
5. ❌ **#11 / #15:** JS text domain (`faa`, `advanced-post-block`, `counters-block`, domain নেই এমন string, variable), PHP-এর column label; bpl-tools-এর ~২২৬টা string
6. ❌ **#22 / #23(ক,খ) / ⚠️ #17:** freemius-lite repo-তে ABSPATH, bulk-activation redirect, সব page-এ JS, `set_basename` দিয়ে Pro deactivate করা, তারপর vendor আপডেট
7. ⚠️ **#8:** `.labelPro` CSS free build থেকে বাদ
8. ⚠️ **#9:** readme-তে analytics-কে "Pro" লেখা
9. ⏳ সব ঠিক করার পর: `npm run build` → Plugin Check → WP_DEBUG activation test → GitHub tag `2.5.7` → SVN

---

## ✅ 6 Dec 2026 (দ্বিতীয় ধাপ): menu, Upgrade বোতাম, `time()`, #24, #25

| Issue | কোথায় | কী করা হয়েছে |
|---|---|---|
| #21 Menu position 20 | [includes/class_faaAdmin.php](../includes/class_faaAdmin.php) | `'menu_position' => 20` মুছে দেওয়া হয়েছে। Menu এখন Comments-এর নিচে |
| Upgrade to Pro submenu বোতাম | [includes/class_faaAdmin.php](../includes/class_faaAdmin.php) | `faa_upgrade_menu()` আর তার hook মুছে দেওয়া হয়েছে। Submenu-তে এখন: Awesome FAQ, ↳ Add New FAQ, Demo & Help |
| #23(গ) `time()` version | [faq-and-answers.php](../faq-and-answers.php) | সবসময় header-এর version। `time()` শুধু `wp-config.php`-তে `define('AFAQ_DEV', true);` দিলে |
| #24 Password FAQ | [includes/class_faaPlugin.php](../includes/class_faaPlugin.php) `faq_shortcode()` | `if ($post && post_password_required($post)) { $post = null; }` |
| #25 CSS injection | [faq-and-answers-block.php](../faq-and-answers-block.php) `FAQBlock::sanitizeDesignValues()` + `cleanCssValue()`; [src/render.php](../src/render.php) আর `build/render.php`-এ একটা লাইন | `Styles` আর `column`-এর মান থেকে শুধু `< > { } ; \` আর `/* */` বাদ যায়। এটা শুধু browser-এ পাঠানো কপিতে হয়, saved block বদলায় না। পুরনো shortcode-এর meta (`ba_quest_font_color` ইত্যাদি) একই পথে যায়, তাই সেগুলোও পরিষ্কার হয় |

**Test:**
- #24: visitor-এর কাছে password দেওয়া FAQ খালি, password দেওয়ার পরে দেখায়, password ছাড়া FAQ আগের মতো।
- #25: database-এর ৪৬টা post + ৩০টা bundled template + `block.json`-এর default মিলিয়ে ৯৩টা block আর ৬৮৫৫টা design value scan করা হয়েছে। Filter-এর পরে **একটা block-ও বদলায়নি**, তাই আপনার সব design আর setting আগের মতোই। `linear-gradient(...)`, `rgba(...)` আর image URL অক্ষত থাকে। `red;} body{display:none}` → `red bodydisplay:none`, মানে rule আর ভাঙে না।
- আগের দুটো FAQ-র shortcode output আগের version-এর সাথে md5 মিলিয়ে হুবহু এক।
- Frontend আর সব admin page (list, add new, edit, dashboard) 200, কোনো PHP error নেই, `debug.log` পরিষ্কার।
