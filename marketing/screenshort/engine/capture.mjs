// Fresh 2x captures for the WordPress.org screenshots -> shots/<key>.png + shots/boxes.json
//   node capture.mjs            all shots
//   node capture.mjs key1 key2  only these
// Front end: the free theme demos on demo.bplugins.com. Admin and editor:
// wordpressdev.local, logged in, with only the seeded FAQs shown.
import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { launch, open, tidy, scrollTo, PAGES, DEMO, HERE } from './lib.mjs';

const OUT = path.join(HERE, 'shots');
mkdirSync(OUT, { recursive: true });
const BOXES = path.join(OUT, 'boxes.json');
const boxes = existsSync(BOXES) ? JSON.parse(readFileSync(BOXES, 'utf8')) : {};

const ADMIN = 'http://wordpressdev.local/wp-admin/';
const ADMIN_CSS = `.notice,.update-nag,.fs-notice,div.error,div.updated{display:none!important}
  .editor-header__toolbar > div:not(.afaqTemplateLibrary) button.bPlTemplatesButton{display:none!important}`;

async function dropNotices(page) {
  await page.evaluate(() => document.querySelectorAll('.fs-notice, .notice, .update-nag, div.error, div.updated').forEach((n) => n.remove()));
}

const SEEDED_ROWS = (PAGES.faq || []).map((f) => f.title);
async function onlySeededRows(page) {
  await page.evaluate((names) => document.querySelectorAll('#the-list tr').forEach((tr) => {
    const t = tr.querySelector('.row-title')?.textContent.trim();
    if (!names.includes(t)) tr.remove();
  }), SEEDED_ROWS);
}

const block = (top = 40, nth = 0) => async (page) => {
  await page.evaluate(([top, nth]) => {
    const el = document.querySelectorAll('.wp-block-faa-faq-and-answers')[nth];
    if (el) window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - top);
  }, [top, nth]);
  await page.waitForTimeout(800);
};
// Open the first item so its answer shows.
const openFirst = async (page) => {
  const q = page.locator('.wp-block-faa-faq-and-answers').first().locator('[class*="question"], [class*="title"], .faq-header, summary, button').first();
  await q.click().catch(() => {});
  await page.waitForTimeout(1200);
};

async function box(page, key, sel, frame) {
  const loc = (frame || page).locator(sel).first();
  const b = await loc.boundingBox().catch(() => null);
  if (b) boxes[key] = [Math.round(b.x), Math.round(b.y), Math.round(b.width), Math.round(b.height)];
  else console.warn('  no box for', key, sel);
}

async function editor(page, url) {
  await page.goto(url, { waitUntil: 'load', timeout: 90000 });
  await page.locator('button.editor-document-tools__inserter-toggle').waitFor({ timeout: 60000 });
  await tidy(page, ADMIN_CSS);
  await page.evaluate(() => { try { wp.data.dispatch('core/preferences').set('core/edit-post', 'welcomeGuide', false); } catch (e) {} });
  await page.waitForTimeout(2500);
}

async function selectFaq(page) {
  await page.evaluate(() => {
    const [id] = wp.data.select('core/block-editor').getBlocksByName('faa/faq-and-answers');
    if (id) wp.data.dispatch('core/block-editor').selectBlock(id);
    wp.data.dispatch('core/edit-post').openGeneralSidebar('edit-post/block');
  });
  await page.waitForTimeout(2500);
}

const SHOTS = {
  /* ---------- front end: free theme demos ---------- */
  'fe-default': { url: DEMO('default'), h: 900, prep: async (p) => { await block(40)(p); await openFirst(p); } },
  'fe-theme-one': { url: DEMO('theme-one'), h: 900, prep: async (p) => { await block(40)(p); await openFirst(p); } },
  'fe-theme-two': { url: DEMO('theme-two'), h: 900, prep: async (p) => { await block(40)(p); await openFirst(p); } },
  'fe-theme-three': { url: DEMO('theme-three'), h: 900, prep: async (p) => { await block(40)(p); await openFirst(p); } },
  'fe-theme-four': { url: DEMO('theme-four'), h: 900, prep: async (p) => { await block(40)(p); await openFirst(p); } },
  'fe-multi': { url: DEMO('multi-column-theme'), h: 900, prep: block(40) },
  'fe-vertical': { url: DEMO('vertical'), h: 900, prep: block(40) },

  /* ---------- wp-admin ---------- */
  'list': {
    url: ADMIN + 'edit.php?post_type=faq_cpt', h: 700, admin: true,
    css: '.subsubsub,.displaying-num{visibility:hidden!important}', prep: async (page) => { await onlySeededRows(page); await box(page, 'list.shortcode', '#the-list tr:first-child td:nth-of-type(2)'); },
  },
  'dash-welcome': { url: ADMIN + 'edit.php?post_type=faq_cpt&page=afaq_dashboard#/welcome', h: 900, admin: true, prep: async (p) => { await p.waitForTimeout(2500); await dropNotices(p); } },
  'dash-demos': { url: ADMIN + 'edit.php?post_type=faq_cpt&page=afaq_dashboard#/demos', h: 900, admin: true, prep: async (p) => { await p.waitForTimeout(3500); await dropNotices(p); } },

  /* ---------- block editor ---------- */
  'ed-toolbar': {
    url: () => PAGES.themeFour.edit, h: 900, editor: true,
    prep: async (page) => { await selectFaq(page); await box(page, 'ed.toolbar', '.block-editor-block-toolbar'); await box(page, 'ed.sidebar', '.interface-complementary-area'); },
  },
  'ed-style': {
    url: () => PAGES.themeOne.edit, h: 900, editor: true,
    prep: async (page) => {
      await selectFaq(page);
      await page.locator('.bPlTabPanel [role="tab"]').nth(1).click().catch(() => {});
      await page.waitForTimeout(1000);
      await page.locator('.block-editor-block-inspector .components-panel__body > h2 button:has-text("Question Style")').first().click().catch(() => {});
      await page.frameLocator('iframe[name="editor-canvas"]').locator('.wp-block-faa-faq-and-answers').first().evaluate((e) => e.scrollIntoView({ block: 'start' })).catch(() => {});
      await page.waitForTimeout(1500);
      await box(page, 'ed.sidebar2', '.interface-complementary-area');
    },
  },
  'ed-library': {
    url: ADMIN + 'post-new.php?post_type=page', h: 900, editor: true,
    prep: async (page) => {
      await page.locator('.afaqTemplateLibrary button').first().click();
      await page.waitForTimeout(9000);
    },
  },
};

const only = process.argv.slice(2);
const { browser, ctx } = await launch({ w: 1440, h: 900, dsf: 2 });
const page = await ctx.newPage();

for (const [key, s] of Object.entries(SHOTS)) {
  if (only.length && !only.includes(key)) continue;
  try {
    await page.setViewportSize({ width: 1440, height: s.h || 900 });
    const url = typeof s.url === 'function' ? s.url() : s.url;
    if (s.editor) await editor(page, url);
    else { await open(page, url); await tidy(page, (s.admin ? ADMIN_CSS : '') + (s.css || '')); }
    if (s.admin || s.editor) await dropNotices(page);
    if (s.prep) await s.prep(page);
    await page.waitForTimeout(700);
    await page.screenshot({ path: path.join(OUT, key + '.png') });
    console.log('ok  ', key);
  } catch (e) {
    console.log('FAIL', key, e.message.split('\n')[0]);
  }
  writeFileSync(BOXES, JSON.stringify(boxes, null, 1));
}
await browser.close();
