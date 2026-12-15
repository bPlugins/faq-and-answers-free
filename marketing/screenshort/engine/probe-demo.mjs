import { launch, open, tidy, HERE } from './lib.mjs';
import path from 'node:path';
const slugs = ['default', 'theme-one', 'theme-two', 'theme-three', 'theme-four', 'multi-column-theme', 'vertical'];
const { browser, ctx } = await launch({ w: 1440, h: 900, dsf: 1 });
const page = await ctx.newPage();
for (const s of (process.argv.slice(2).length ? process.argv.slice(2) : slugs)) {
  await open(page, `https://demo.bplugins.com/demo/faq-and-answers-${s}/`, { settle: 1500 });
  await tidy(page);
  const n = await page.locator('.wp-block-faa-faq-and-answers').count();
  const b = await page.locator('.wp-block-faa-faq-and-answers').first().boundingBox();
  console.log(s, n, JSON.stringify(b));
  await page.screenshot({ path: path.join(HERE, 'shots', `demo-${s}.png`), fullPage: false });
}
await browser.close();
