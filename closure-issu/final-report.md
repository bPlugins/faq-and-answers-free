# Awesome FAQ (faq-and-answers) — Final Audit Report

Review ID: `GUIDELINES ❗LIC-TRK-SRC-ACT faq-and-answers/bplugins/4Dec26/T1`
Audit তারিখ: **7 Dec 2026** · Plugin version: **2.5.7** · bpl-tools: **v2.0.0** (`d50071e`, কোনো পরিবর্তন করা হয়নি)
Deadline: closure 4 Dec 2026 → **≈ 2 Feb 2027 এর আগে** নতুন version SVN এ দিতে হবে।

যেসব source মিলিয়ে check করা হয়েছে:
1. WordPress.org closure email (LIC / TRK / SRC / ACT)
2. Google Sheet — Unique Issues, bpl-tools, Gudeline, Specific Issues tab
3. Google Doc — Compliance checklist (Part 1–4, Part 7 sign-off)
4. bpl-tools 2.0 Developer Guide + release checklist

চিহ্ন: ✅ = সমাধান হয়েছে (code/build এ verify করা) · ❌ = এখনো issue আছে · ⏳ = হাতে test/কাজ বাকি · ⚠️ = risk/নোট (violation না, কিন্তু খেয়াল রাখতে হবে)

---

## সারাংশ

| ভাগ | ✅ Solved | ❌ Open | ⏳ Manual pending |
|-----|----------|---------|------------------|
| A. Email issue (7টা) | 7 | 0 | — |
| B. Sheet issue (faq এর জন্য প্রযোজ্য) | 14 | 1 | — |
| C. Doc checklist | বেশিরভাগ | 2 (lock CSS, repo tag) | 4 |
| D. bpl-tools release checklist (10টা) | 8 | 0 | 2 |

**মূল কথা:** email এ যেগুলো ধরা হয়েছিল সবগুলো ঠিক হয়েছে। এখন বাকি আছে কয়েকটা ছোট code issue (নিচে **Part E**), কিছু manual test, আর release এর কাজ (version, SVN, reply email)।

---

## A. Closure Email এর Issue

| # | Email এর issue | Guideline | Status | প্রমাণ / কী করা হয়েছে |
|---|----------------|-----------|--------|----------------------|
| A1 | Trialware — FAQ CPT single block এ lock, Pro theme/control/template lock | 5 (LIC) | ✅ | `scdIsPipeChecker`, `isPremium`, `AFAQ_HAS_PRO`, `BControlPro` সব free code থেকে সরানো হয়েছে। Build এ `FS.Checkout`, `pk_`, `isPipe`, license code খুঁজে পাওয়া যায়নি। |
| A2 | Template Library opt-in ছাড়া bPlugins server এ call (phoning home) | 7 (TRK) | ✅ | bpl-tools 2.0 এর `consent` prop লাগানো হয়েছে। Admin **Connect** না চাপা পর্যন্ত কোনো request যায় না (`Templates::has_consent()`, `require_consent()`)। Disconnect দিয়ে বন্ধ করা যায়। |
| A3 | 18টা build file এর source নেই (bpl-tools plugin এর বাইরে) | 4 (SRC) | ✅ | readme এর Source Code section এ public repo [github.com/bPlugins/faq-and-answers-free](https://github.com/bPlugins/faq-and-answers-free) (200 OK) আর bpl-tools **v2.0.0** tag link দেওয়া আছে। `.bpl-tools-ref` stamp করা হয়েছে এবং `source-ref.sh check` pass করে। |
| A4 | Remote file (Unsplash image, MDN video) | Remote files | ✅ | পুরো code এবং build এ `unsplash`, `mdn`, `interactive-examples` grep করে কিছু পাওয়া যায়নি। |
| A5 | Undocumented service (Gemini, Freemius, api.bplugins, demo iframe, templates) | 6/7 | ✅ | readme এর **External services** এ Template Library, Google Fonts, product API, Freemius checkout, WordPress.org Plugin API আর demo site আছে। প্রতিটায় কী data যায়, কখন যায়, Terms আর Privacy link (সব 200 OK) দেওয়া আছে। Gemini/AI code free থেকে পুরোটাই সরানো হয়েছে। |
| A6 | Core include `wp-admin/includes/image.php` | Core files | ✅ | এখন শুধু দরকারের সময় `require_once` হয়, plugin load এর সময় সরাসরি include হয় না। |
| A7 | Activation — `Requires PHP` নেই | ACT | ✅ | Header এ `Requires at least: 6.5` আর `Requires PHP: 7.4` আছে, readme এর সাথে মেলে। |

---

## B. Google Sheet এর Issue (faq-and-answers এর জন্য প্রযোজ্য)

### B1. Unique Issues tab

| Issue | Status | নোট |
|-------|--------|-----|
| Pro theme / pro template free এ locked | ✅ | সরানো হয়েছে |
| Locked preview page (Analytics, Product FAQ, Ask AI, Form submissions) | ✅ | Free build থেকে সরানো হয়েছে |
| `faq-wc-editor.js` / `ask-ai-promo` premium file free zip এ | ✅ | ফাইলগুলো আর নেই |
| Template library phoning home | ✅ | Consent gate দেওয়া হয়েছে (A2 দেখুন) |
| Google Fonts নিজে থেকে load হয় (opt-in নেই) | ✅ | `afaq_options.google_fonts` এর default `false`। Settings card আছে **Awesome FAQ › Demo & Help › Settings** এ। Editor এ `setGoogleFonts()` ব্যবহার হয়। Frontend এ Google request হয় না (Playwright দিয়ে verify করা)। |
| `public_key` / Freemius checkout JS এ | ✅ | `data.js` থেকে `public_key` সরানো হয়েছে। Pricing এখন `checkoutLinkProps` ব্যবহার করে। |
| SVG `dangerouslySetInnerHTML` (unsanitized) | ✅ | সব Theme এ `safeSVG()` ব্যবহার হয় (bpl-tools এর `sanitizeSVG`)। Default icon block.json এ ঠিক করা হয়েছে, ফলে 6টা SVG ঠিকমতো render হয়। |
| Text domain mismatch / পুরোনো `b-blocks` language file | ✅ | সব জায়গায় `faq-and-answers`। পুরোনো file মুছে নতুন `.pot` আর JSON তৈরি করা হয়েছে। make-pot এ 0 warning। |
| Uninstall data cleanup নেই | ✅ | `delete_data` option আছে, default off। On করলে CPT post, option আর transient মুছে যায় (prepared query দিয়ে)। |
| uninstall.php এ `WP_PLUGIN_DIR` ব্যবহার | ✅ | `dirname( __DIR__ ) . '/faq-and-answers-pro'` দিয়ে বদলানো হয়েছে (7 Dec 2026) |
| **Pro-lock CSS (`.labelPro`, `lockIcon`, `isPro`)** | ❌ | `build/index.css` এ আছে, এসেছে bpl-tools `Components/style.scss` (line 266 আর 636) থেকে। `build/template-library.css` এ একটা `isPro` rule আছে। bpl-tools বদলানো যাবে না, তাই plugin এর দিকেই ঠিক করতে হবে: webpack এ CSS strip, বা ওই style import না করা। |
| Asset version `time()` | ✅ | `AFAQ_DEV ? time()` সরানো হয়েছে। এখন `AFAQ_VERSION` সবসময় header এর Version থেকে আসে (7 Dec 2026) |

### B2. bpl-tools tab

| Item | Status | নোট |
|------|--------|-----|
| bpl-tools কে v2.0.0 এ pin করা, কোনো edit নেই | ✅ | `git status` clean, tag v2.0.0 |
| `.bpl-tools-ref` stamp + readme এ version link | ✅ | `source-ref.sh check` pass |
| Google Fonts এর `@import` workaround | ⚠️ | bpl-tools 2.0 এ এখন আর `@import` নেই। তাই `webpack.config.js` এর `StripRemoteFontImportsPlugin` সরিয়ে দেওয়া যায় (cleanup)। |
| i18n: babel text-domain plugin + makepot + `normalize-js-pot.js` | ✅ | পুরোনো `build-tools/babel-plugin-text-domain.js` মুছে bpl-tools এর plugin ব্যবহার করা হয়েছে |
| TemplateLibrary `consent` prop | ✅ | |

---

## C. Google Doc Compliance Checklist

### Part 1 — Trialware / Upsell (Guideline 5, 11)
| Check | Status |
|-------|--------|
| Free code এ কোনো feature lock / overlay / disabled control নেই | ✅ |
| Free code এ license / premium check নেই | ✅ |
| Upsell শুধু link/notice, কাজ আটকায় না | ✅ |
| Dashboard এর blocks list এ `isPremium` entry | ⚠️ শুধু upsell হিসেবে দেখায় (কিছু lock করে না)। Reviewer এর চোখে পড়তে পারে, পরের version এ সরানো ভালো। |
| Pro-lock CSS build এ | ❌ (B1 দেখুন) |
| Admin এ 5-star review চাওয়ার link | ✅ নেই |

### Part 2 — External services / Privacy (Guideline 6, 7)
| Check | Status |
|-------|--------|
| Opt-in ছাড়া কোনো remote call নেই | ✅ |
| প্রতিটা service readme এ documented (কী, কখন, কেন, Terms, Privacy) | ✅ |
| Remote image/video/font নেই | ✅ |
| Freemius শুধু checkout link (SDK init / tracking নেই) | ✅ |

### Part 3 — Code quality / Security
| Check | Status |
|-------|--------|
| AJAX এ nonce + `manage_options` capability | ✅ (`AFAQ_Options`, `Templates`) |
| Input sanitize, output escape | ✅ (মূল path গুলো দেখা হয়েছে) |
| `eval` / heredoc / `ob_start` hack নেই | ✅ |
| Core file include শুধু `require_once` দিয়ে | ✅ |
| Asset শুধু নিজের screen এ enqueue হয় | ✅ |
| `Parts.php` এর `file_get_contents` | ✅ local file, `phpcs:ignore` দেওয়া আছে |
| `build/*.asset.php` এ ABSPATH guard নেই | ⚠️ generated file, risk কম। Plugin Check flag করলে ঠিক করতে হবে। |
| Asset version `time()` | ✅ |
| `WP_PLUGIN_DIR` | ✅ |

### Part 4 — Readme / Packaging
| Check | Status |
|-------|--------|
| Header ↔ readme এর Requires / Tested / Stable tag মেলে | ✅ |
| Source code section | ✅ |
| External services section | ✅ |
| Description এর word count ≤ 2500 | ✅ এখন **1923** শব্দ (Description 1202 + Source 99 + External services 603 + Credits 19) |
| Changelog 2.5.7 | ✅ |
| `.distignore` (dev file, `.bpl-tools-ref`, js.pot বাদ) | ✅ |
| Production build commit করা | ⏳ এখন repo তে dev build (`.map` file সহ) আছে। Cold production build commit করতে হবে। |

### Part 7 — Sign-off (manual)
| Check | Status |
|-------|--------|
| Plugin Check (PCP) plugin চালানো, 0 error | ⏳ |
| WP_DEBUG on রেখে clean install, activate/deactivate/uninstall করলে notice নেই | ⏳ |
| wp-admin manual test (Template Connect/Disconnect, Google Fonts on/off, Uninstall option, Shortcode, Block) | ⏳ |
| PHPCS + WPCS | ⏳ মেশিনে WPCS install নেই (শুধু PSR/Squiz)। WPCS install করে চালাতে হবে। |

---

## D. bpl-tools 2.0 Release Checklist

| # | Item | Status |
|---|------|--------|
| 1 | bpl-tools edit করা হয়নি, tag pinned | ✅ |
| 2 | Relative import (`../../../bpl-tools/...`) | ✅ |
| 3 | `source-ref.sh check` / stamp | ✅ |
| 4 | readme এ bpl-tools version link | ✅ |
| 5 | Google Fonts opt-in (`setGoogleFonts`) | ✅ |
| 6 | Template Library consent | ✅ |
| 7 | SVG sanitize | ✅ |
| 8 | i18n pipeline (pot + JSON) | ✅ |
| 9 | Production build + ship list ঠিক আছে | ⏳ build commit বাকি |
| 10 | CI (checks.yml) | ⏳ পরে করা হবে (user এর সিদ্ধান্ত) |

---

## E. এখনো যেগুলো Open (করণীয় তালিকা)

### Code — release এর আগে ঠিক করা দরকার
1. ✅ ~~`WP_PLUGIN_DIR`~~ → ঠিক করা হয়েছে।
2. ✅ ~~`time()` asset version~~ → ঠিক করা হয়েছে।
3. ✅ ~~readme 2555 শব্দ~~ → এখন 1923 শব্দ।
3b. ❌ **Public repo (faq-and-answers-free) তে কোনো tag নেই** → release এর সময় `v2.5.7` tag push করতে হবে (Guideline 4)।
4. ❌ **Pro-lock CSS** (`.labelPro`, `lockIcon`, `isPro`) → plugin এর দিকে strip করতে হবে (bpl-tools এ হাত দেওয়া যাবে না)।

### Cleanup (করলে ভালো)
5. ⚠️ `StripRemoteFontImportsPlugin` সরানো (bpl-tools 2.0 এ এটা আর লাগে না)।
6. ⚠️ Dashboard blocks list থেকে `isPremium` entry সরানো বা আলাদা "Pro" section এ নেওয়া।
7. ⚠️ `build/*.asset.php` এ ABSPATH guard (শুধু Plugin Check flag করলে)।

### Manual / Release
8. ⏳ Production build + readme commit (`development` branch এ)।
9. ⏳ Plugin Check, WP_DEBUG clean install, wp-admin manual test, WPCS।
10. ⏳ Pro plugin (`faq-and-answers-pro`): `setGoogleFonts` যোগ করা, আর `src/Admin/utils/data.js:244` থেকে `public_key` সরানো।
11. ⏳ Version bump (প্রয়োজনে 2.5.8) → testing → tag → SVN।
12. ⏳ Review team কে reply email: কী কী ঠিক করা হয়েছে তার তালিকা, review ID সহ।
13. ⏳ CI setup (পরে)।

---

> ⚠️ মনে রাখবেন: email এ লেখা আছে *"If more issues of the same nature are found… will not be reviewed again."* তাই Part E এর **1–4 নম্বর** (বিশেষ করে Pro-lock CSS, যেটা trialware এর মতো দেখায়) submit করার আগে অবশ্যই ঠিক করতে হবে।

---

## Update — 7 Dec 2026 (ORG checklist + Detailed Guidelines audit)

পুরো audit Google Doc এ save করা হয়েছে: https://docs.google.com/document/d/10wUSPR_ZcwHzTaFlNWxm5x2COidgvbM6UlJJupuUHuM/edit

- ✅ issue 1 (`WP_PLUGIN_DIR`), 2 (`time()`) আর 3 (readme 1923 শব্দ) এখন solved
- ❌ খোলা: Pro-lock CSS / `isPro` class, public repo তে কোনো version tag নেই
- ⚠️ নোট: template image import এ host allow-list নেই, "Best audio player" wording, cross-promo link, Plugin URI নেই, Tested up to 7.1 নিশ্চিত করতে হবে
