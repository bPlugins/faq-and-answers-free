// Shared helpers: Playwright from the plugin's node_modules, a logged-in
// context for wordpressdev.local, and small page utilities.
import { createRequire } from 'node:module';
import { readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const HERE = path.dirname(fileURLToPath(import.meta.url));
export const req = createRequire(path.resolve(HERE, '../../../../portfolio-block/node_modules/x.js'));
const { chromium } = req('playwright');

export const PAGES = existsSync(path.join(HERE, 'pages.json')) ? JSON.parse(readFileSync(path.join(HERE, 'pages.json'), 'utf8')) : {};
export const DEMO = (slug) => `https://demo.bplugins.com/demo/faq-and-answers-${slug}/`;

export async function launch({ w = 1440, h = 900, dsf = 2 } = {}) {
  const exe = path.join(process.env.LOCALAPPDATA || '', 'ms-playwright/chromium-1217/chrome-win64/chrome.exe');
  const browser = await chromium.launch(existsSync(exe) ? { executablePath: exe } : {});
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dsf });
  const cookies = readFileSync(path.join(HERE, 'cookies.txt'), 'utf8').trim().split('\n').map((l) => {
    const i = l.indexOf('=');
    return { name: l.slice(0, i), value: l.slice(i + 1), domain: 'wordpressdev.local', path: '/' };
  });
  await ctx.addCookies(cookies);
  return { browser, ctx };
}

// Load a page and let images, fonts and block scripts settle.
export async function open(page, url, { settle = 1500 } = {}) {
  await page.goto(url, { waitUntil: 'load', timeout: 60000 }).catch((e) => console.warn('  load:', e.message));
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.evaluate(async () => {
    // Trigger lazy images, then come back to the top.
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
    // An image that never loads would keep decode() pending forever: cap the wait.
    const settled = Promise.all([document.fonts.ready, ...[...document.images].map((i) => (i.complete ? 0 : i.decode().catch(() => {})))]);
    await Promise.race([settled, new Promise((r) => setTimeout(r, 8000))]);
  });
  await page.waitForTimeout(settle);
}

// Hide things that should never be in a screenshot.
export async function tidy(page, extraCss = '') {
  await page.addStyleTag({ content: `
    #wpadminbar{display:none!important} html{margin-top:0!important}
    *:focus,*:focus-visible{outline:none!important}
    .cky-consent-container,.cky-overlay,#cookie-notice,.cmplz-cookiebanner,#moove_gdpr_cookie_info_bar{display:none!important}
    ${extraCss}` }).catch(() => {});
}

// Scroll so an element's top sits `top` px below the viewport top.
export async function scrollTo(page, selector, top = 40) {
  return page.evaluate(([sel, top]) => {
    const el = document.querySelector(sel);
    if (!el) return null;
    const r = el.getBoundingClientRect();
    window.scrollTo(0, window.scrollY + r.top - top);
    const b = el.getBoundingClientRect();
    return { x: b.x, y: b.y, w: b.width, h: b.height };
  }, [selector, top]);
}
