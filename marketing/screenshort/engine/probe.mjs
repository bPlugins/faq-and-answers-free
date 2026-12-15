import { launch, open, tidy, PAGES, HERE } from './lib.mjs';
import path from 'node:path';
const { browser, ctx } = await launch({ w: 1440, h: 900, dsf: 1 });
const page = await ctx.newPage();
for (const k of (process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(PAGES).filter((k) => k !== 'faq'))) {
  await open(page, PAGES[k].url, { settle: 1200 });
  await tidy(page);
  const b = await page.locator('.wp-block-faa-faq-and-answers').first().boundingBox();
  console.log(k, JSON.stringify(b));
  await page.screenshot({ path: path.join(HERE, 'shots', `probe-${k}.png`), fullPage: true });
}
await browser.close();
