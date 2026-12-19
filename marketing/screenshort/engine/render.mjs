// shots/*.png + listing.html -> ../screenshot-N.png (1600x1200), in WordPress.org order,
// plus ../readme-screenshots.txt with the matching captions. Free features only.
//   node render.mjs        all slides
//   node render.mjs 3 8    only these numbers
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { req, HERE } from './lib.mjs';

const { chromium } = req('playwright');
const SHOTS = path.join(HERE, 'shots');
const OUT = path.resolve(HERE, '..');
const LOGO = pathToFileURL(path.join(HERE, 'icon.svg')).href;

const PAL = {
  orange: ['#ff9a5a', '#ef6a3a', '#cf4b2a'], indigo: ['#3b49ff', '#2a2ae6', '#5a3fd8'],
  royal: ['#2f6bff', '#1f3fe0', '#4f46e5'], teal: ['#19b9a8', '#0f95a0', '#0b6f88'], pink: ['#ff6f9c', '#e8508a', '#a93ba8'],
  sky: ['#45b0ff', '#2a86f2', '#2d5fd8'], violet: ['#9b6bff', '#7044e8', '#4d2ab8'],
  coral: ['#ff7b6b', '#ec5466', '#c23d62'], emerald: ['#33c37c', '#1fa067', '#167a52'], navy: ['#3a4fc7', '#24339a', '#161f63'],
};

function size(file) { const b = readFileSync(file); return { iw: b.readUInt32BE(16), ih: b.readUInt32BE(20) }; }
// crop is in CSS pixels of the 1440-wide captured page.
function shot(ref, crop, extra = {}) {
  const file = path.join(SHOTS, ref + '.png');
  if (!existsSync(file)) throw new Error('missing shot ' + ref);
  const { iw, ih } = size(file);
  const k = iw / 1440;
  return { src: pathToFileURL(file).href, iw, ih, crop: crop ? crop.map((v) => Math.round(v * k)) : undefined, ...extra, _k: k };
}

const S = [];
const add = (title, text, cfg) => S.push({ title, text, cfg });

add('FAQ Block for the Block Editor', 'Add the Awesome FAQ block to any post or page, type your questions and answers, and switch between the seven free themes from the block toolbar.', {
  title: 'FAQ Block for<br>the Block Editor', bg: PAL.indigo, chips: ['<b>✓</b>Native Gutenberg block', '<b>✓</b>Shortcode ready', '<b>✓</b>FAQ schema markup'],
  shot: shot('ed-toolbar', [0, 40, 1160, 820]),
});
add('Seven Free FAQ Themes', 'Default, Theme One, Theme Two, Theme Three, Theme Four, Multi-Column and Vertical Tabs are all included in the free plugin.', {
  title: 'Seven Free FAQ Themes', bg: PAL.teal, cols: 4, tileH: 360, centerLast: true,
  chips: ['Accordion', 'Numbered', 'Image &amp; text', 'Multi-column', 'Vertical tabs'],
  tiles: [
    shot('fe-default', [380, 30, 680, 560], { label: 'Default' }), shot('fe-theme-one', [380, 25, 680, 520], { label: 'Theme One' }), shot('fe-theme-two', [200, 50, 1040, 600], { label: 'Theme Two' }), shot('fe-theme-three', [80, 20, 1280, 600], { label: 'Theme Three' }),
    shot('fe-theme-four', [190, 20, 1060, 620], { label: 'Theme Four' }), shot('fe-multi', [80, 40, 1280, 760], { label: 'Multi-Column' }), shot('fe-vertical', [190, 20, 1060, 500], { label: 'Vertical Tabs' }),
  ],
});
add('Classic Accordion FAQ', 'A clean accordion: visitors click a question to open or close its answer. Colors, typography, spacing and icons are yours to change.', {
  title: 'Classic Accordion FAQ', bg: PAL.royal, chips: ['Open / close icons', 'Smooth animation', 'Responsive'],
  shot: shot('fe-default', [380, 30, 680, 810]), frame: { width: 860 },
});
add('Answers with Images', 'Theme Four shows an image next to each answer. Theme Two numbers every question.', {
  title: 'Answers with Images', bg: PAL.sky,
  shot: shot('fe-theme-four', [190, 20, 1060, 840]), frame: { width: 1100 },
  float: { ...shot('fe-theme-two', [200, 50, 1040, 480]), left: 880, top: 800, width: 640, cap: 'Theme Two: numbered questions' },
});
add('Multi-Column FAQ', 'Show every question and answer at once in a two-column card grid, ideal for short answers.', {
  title: 'Multi-Column FAQ', bg: PAL.emerald, chips: ['Card grid', 'Numbered items', 'Always open'],
  shot: shot('fe-multi', [80, 40, 1280, 820]),
});
add('Vertical Tabs FAQ', 'Questions sit on vertical tabs side by side and the answer opens next to them.', {
  title: 'Vertical Tabs FAQ', bg: PAL.pink, chips: ['Side-by-side tabs', 'Custom colors'],
  shot: shot('fe-vertical', [190, 20, 1060, 500]),
});
add('FAQ Template Library', 'Open the FAQ Template Library from the editor toolbar, browse 30 ready-made FAQ sections by category and import one in a click.', {
  title: 'FAQ Template Library', bg: PAL.violet, chips: ['30 templates', 'Categories &amp; search', 'One-click import'],
  shot: shot('ed-library', [0, 0, 1440, 900]),
});
add('Style Every Part', 'Set typography, colors, background and padding for questions, answers and icons from the block sidebar, with a live preview.', {
  title: 'Style Every Part', bg: PAL.coral, chips: ['Question style', 'Answer style', 'Icon style'],
  shot: shot('ed-style', [0, 0, 1440, 900]),
});
add('FAQ Posts and Shortcodes', 'Build an FAQ under Awesome FAQ and paste its [faq id] shortcode into any page, widget or page builder.', {
  title: 'FAQ Posts &amp; Shortcodes', bg: PAL.navy, chips: ['Reusable FAQs', '[faq id] shortcode', 'Works in any builder'],
  shot: shot('list', [160, 30, 1280, 452]),
});

/* ---------------------------------------------------------- render */
const only = process.argv.slice(2).map(Number);
const exe = path.join(process.env.LOCALAPPDATA, 'ms-playwright/chromium-1217/chrome-win64/chrome.exe');
const browser = await chromium.launch({ executablePath: exe, args: ['--allow-file-access-from-files'] });
const page = await browser.newPage({ viewport: { width: 1600, height: 1200 } });

for (const [i, s] of S.entries()) {
  const n = i + 1;
  if (only.length && !only.includes(n)) continue;
  const cfg = { logo: LOGO, ...s.cfg };
  await page.goto(pathToFileURL(path.join(HERE, 'listing.html')).href + '#' + encodeURIComponent(JSON.stringify(cfg)));
  await page.reload();
  await page.evaluate(() => Promise.all([document.fonts.ready, ...[...document.images].map((im) => im.decode().catch(() => {}))]));
  await page.waitForTimeout(300);
  await page.screenshot({ path: path.join(OUT, `screenshot-${n}.png`) });
  console.log(`screenshot-${n}`, s.title);
}
await browser.close();

writeFileSync(path.join(OUT, 'readme-screenshots.txt'), '== Screenshots ==\n\n' + S.map((s, i) => `${i + 1}. ${s.title}: ${s.text}`).join('\n') + '\n');
