const { open, choose, clickText, waitDl, waitStatus, SHOT } = require('./common.cjs');
const { execSync } = require('child_process');
(async () => {
  const { browser, page, errs } = await open('webm');
  await choose(page, '.page.on .drop', ['clip.webm', 'clip.mp4']);
  await page.waitForFunction(() => document.querySelectorAll('.page.on .fcard img').length === 2, { timeout: 20000 });
  await page.screenshot({ path: SHOT + '/3-webm-before.png' });
  // mp4 は外す
  await page.$$eval('.page.on .fcard', e => e[1].querySelector('button').click());
  const t0 = Date.now();
  await clickText(page, '変換する');
  await new Promise(r => setTimeout(r, 4000));
  await page.screenshot({ path: SHOT + '/3-webm.png' });
  const st = await waitStatus(page, /^✓/, 180000); console.log(st, ((Date.now() - t0) / 1000).toFixed(1) + 's');
  const [f] = await waitDl(1);
  console.log(f, execSync(`ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,pix_fmt -of csv=p=0 "${f}"`).toString().trim().replace(/\n/g, ' | '));
  console.log('info', await page.$eval('.page.on .fcard .small', e => e.textContent));
  console.log('errors', errs);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
