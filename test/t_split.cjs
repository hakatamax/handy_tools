const { open, choose, clickText, waitDl, waitStatus, SHOT } = require('./common.cjs');
const { execSync } = require('child_process');
(async () => {
  const { browser, page, errs } = await open('split');
  await choose(page, '.page.on .drop', ['clip.mp4']);
  await page.waitForFunction(() => { const v = document.querySelector('.page.on video'); return v && v.duration > 0; }, { timeout: 20000 });
  await page.waitForFunction(() => document.querySelectorAll('.page.on .film img').length === 14, { timeout: 30000 });
  // 再生してみる
  await page.keyboard.press('Space'); await new Promise(r => setTimeout(r, 1500)); await page.keyboard.press('Space');
  const t = await page.$eval('.page.on video', v => v.currentTime); console.log('played to', t.toFixed(2));
  for (const s of [10.6, 21.3]) { await page.$eval('.page.on video', (v, s) => v.currentTime = s, s); await new Promise(r => setTimeout(r, 400)); await page.keyboard.press('s'); }
  const parts = await page.$$eval('.page.on .part', e => e.map(x => x.textContent)); console.log('parts', parts);
  await page.screenshot({ path: SHOT + '/2-split-dbg.png' });
  await page.$eval('.page.on .part:nth-child(2)', e => e.click());
  await page.$eval('.page.on video', v => v.currentTime = 15);
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: SHOT + '/2-split.png' });
  console.log('sum', await page.$eval('.page.on .card .small', e => e.textContent));
  await clickText(page, '書き出す');
  const st = await waitStatus(page, /^✓/, 120000); console.log(st);
  const [f] = await waitDl(1);
  console.log('dl', f);
  execSync(`cd /tmp/dl && rm -rf x && mkdir x && cd x && unzip -q "${f}"`);
  for (const x of require('fs').readdirSync('/tmp/dl/x')) console.log(x, execSync(`ffprobe -v error -show_entries format=duration:stream=codec_name -of csv=p=0 "/tmp/dl/x/${x}"`).toString().trim().replace(/\n/g, ' '));
  console.log('errors', errs);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
