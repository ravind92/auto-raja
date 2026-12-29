// Opens the game in a real browser. If it does not load or gives an error, the deploy stops.
import { chromium } from 'playwright';
import { serve } from './server.mjs';

const { server, url } = await serve();
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 700 } });
const errors = [];
page.on('pageerror', (e) => errors.push('JS error: ' + e.message));
page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
page.on('console', (m) => { if (m.type() === 'error') errors.push('Console: ' + m.text()); if (m.type() === 'warning' && m.text().startsWith('3D off')) errors.push(m.text()); });

let failed = '';
try {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  // browsers that hold sound back show "Tap karo" on the poster first
  await page.waitForFunction(() => !document.querySelector('#load') || document.querySelector('#load.rdy'), null, { timeout: 120000 });
  if (await page.$('#load.rdy')) await page.mouse.click(190, 300);
  await page.waitForSelector('#load', { state: 'detached', timeout: 10000 });
  console.log('ok - loading screen finished');
  await page.click('#play', { timeout: 30000 });
  await page.click('#helpOk', { timeout: 30000 }); // first visit shows the help screen
  await page.waitForSelector('#horn', { state: 'visible', timeout: 60000 });
  console.log('ok - game started');
  await page.waitForTimeout(12000);
  const saved = await page.evaluate(() => localStorage.getItem('autoraja1') !== null);
  if (!saved) errors.push('Progress was not saved');
  // every city must also open in 3D when the game starts there
  for (const level of [6, 11, 16, 21, 26, 31]) {
    await page.goto(url + (url.includes('?') ? '&' : '?') + 'level=' + level, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => !document.querySelector('#load') || document.querySelector('#load.rdy'), null, { timeout: 120000 });
    if (await page.$('#load.rdy')) await page.mouse.click(190, 300);
    await page.waitForSelector('#load', { state: 'detached', timeout: 10000 });
    if (!(await page.isVisible('#gl'))) errors.push('No 3D when starting at level ' + level);
  }
  console.log('ok - every city opens in 3D');
} catch (e) { failed = e.message; }
await browser.close();
server.close();
if (failed || errors.length) { console.error('FAILED', failed, errors.join('\n')); process.exit(1); }
console.log('ok - no errors');
