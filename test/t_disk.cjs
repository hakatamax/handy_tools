const { open, clickText, waitStatus, fakeDir, SHOT } = require('./common.cjs');
(async () => {
  const { browser, page, errs } = await open('disk');
  await fakeDir(page, [['動画/clip.mp4', 'clip.mp4'], ['動画/2024/clip2.mp4', 'clip.mp4'], ['動画/2024/clip3.mp4', 'clip.mp4'], ['写真/photo1.jpg', 'photo1.jpg'], ['写真/photo2.jpg', 'photo2.jpg'], ['写真/旅行/photo3.jpg', 'photo3.jpg'], ['写真/旅行/iphone.heic', 'iphone.heic'], ['書類/a.pdf', 'a.pdf'], ['書類/b.pdf', 'b.pdf'], ['clip.webm', 'clip.webm'], ['memo.jpg', 'rot.jpg']]);
  await clickText(page, '📁 フォルダを選ぶ');
  console.log(await waitStatus(page, /^✓/, 30000));
  console.log((await page.$$eval('.page.on .tm .r', r => r.map(x => x.textContent))).join(' | '));
  await page.screenshot({ path: SHOT + '/7-disk.png' });
  await page.$$eval('.page.on .tm .r', r => r[0].click());
  console.log('in:', (await page.$$eval('.page.on .crumbs button', r => r.map(x => x.textContent))).join(' > '), '|', (await page.$$eval('.page.on .tm .r', r => r.map(x => x.textContent))).join(' | '));
  console.log('errors', errs);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
