import { chromium } from '@playwright/test';
const b = await chromium.launch({ channel: 'chrome' });
const out = '/tmp/proto';
const names = process.argv.slice(2);
for (const n of names) {
  const p = await (
    await b.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
    })
  ).newPage();
  await p.goto(`file://${process.cwd()}/design/prototypes/${n}.html`);
  await p.waitForTimeout(500);
  await p.screenshot({ path: `${out}/${n}.png` });
  const m = await p.evaluate(() => {
    const H = innerHeight;
    const card = document.querySelector('.card');
    const tiles = [...document.querySelectorAll('.tile')];
    return {
      header: Math.round(document.querySelector('.top')?.getBoundingClientRect().height || 0),
      firstDish: card ? Math.round(card.getBoundingClientRect().top) : null,
      dishesFull: [...document.querySelectorAll('.card')].filter(
        (c) => c.getBoundingClientRect().bottom <= H,
      ).length,
      tilesFull: tiles.filter((t) => t.getBoundingClientRect().bottom <= H).length,
      overflow: document.documentElement.scrollWidth - innerWidth,
    };
  });
  console.log(n, JSON.stringify(m));
  await p.context().close();
}
await b.close();
