const { open, clickText, waitStatus, fakeDir, listDir, SHOT } = require('./common.cjs');
(async () => {
  const { browser, page, errs } = await open('rename');
  await fakeDir(page, [['IMG_0003.jpg', 'photo2.jpg'], ['IMG_0001.jpg', 'dated.jpg'], ['IMG_0002.JPG', 'photo3.jpg'], ['clip.mp4', 'clip.mp4'], ['memo.txt', 'a.pdf'], ['20231225_001.jpg', 'rot.jpg']]);
  await clickText(page, '📁 フォルダを選ぶ');
  await page.waitForFunction(() => document.querySelectorAll('.page.on .rtable tbody tr').length === 6, { timeout: 10000 });
  await new Promise(r => setTimeout(r, 800));
  await page.select('.page.on select:nth-of-type(1)', 'YYYYMMDD').catch(() => { });
  // 写真と動画だけ
  await page.$$eval('.page.on select', ss => { const s = ss.find(x => [...x.options].some(o => o.value === 'media')); s.value = 'media'; s.dispatchEvent(new Event('change')); });
  const rows = () => page.$$eval('.page.on .rtable tbody tr', r => r.map(x => [...x.cells].map(c => c.textContent).join(' ')));
  console.log((await rows()).join('\n'));
  await page.screenshot({ path: SHOT + '/5-rename.png' });
  await clickText(page, '名前を変更する'); await new Promise(r => setTimeout(r, 300)); await clickText(page, '変更する');
  console.log(await waitStatus(page, /^✓/, 20000));
  console.log('after', (await listDir(page)).join(', '));
  await new Promise(r => setTimeout(r, 500));
  await clickText(page, '↶ 元に戻す');
  console.log(await waitStatus(page, /元の名前/, 20000));
  console.log('undo', (await listDir(page)).join(', '));
  // 置き換え
  await page.$$eval('.page.on .seg button', b => b[1].click());
  await page.$$eval('.page.on input[type=text]', (ii) => { const f = ii.filter(x => x.offsetParent); f[0].value = 'IMG_'; f[0].dispatchEvent(new Event('input')); f[1].value = '写真'; f[1].dispatchEvent(new Event('input')); });
  console.log((await rows()).join('\n'));
  console.log('errors', errs);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
