const { open, clickText, waitStatus, fakeDir, listDir, SHOT } = require('./common.cjs');
(async () => {
  const { browser, page, errs } = await open('dup');
  await fakeDir(page, [['IMG_0001.jpg', 'photo1.jpg'], ['バックアップ/IMG_0001.jpg', 'photo1.jpg'], ['バックアップ/コピー/写真.jpg', 'photo1_copy.jpg'], ['photo2.jpg', 'photo2.jpg'], ['old/photo2 (1).jpg', 'photo2.jpg'], ['clip.mp4', 'clip.mp4'], ['動画/clip.mp4', 'clip.mp4'], ['photo3.jpg', 'photo3.jpg'], ['a.pdf', 'a.pdf']]);
  await clickText(page, '📁 フォルダを選ぶ');
  console.log(await waitStatus(page, /^✓/, 30000));
  await page.waitForFunction(() => [...document.querySelectorAll('.page.on .dfile img')].length >= 5, { timeout: 15000 }).catch(() => console.log('thumbs timeout'));
  console.log(await page.$eval('.page.on .banner b', e => e.textContent));
  console.log((await page.$$eval('.page.on .dgroup', g => g.map(x => x.querySelector('b').textContent + ' : ' + [...x.querySelectorAll('.dfile')].map(f => f.querySelector('.tag').textContent + ' ' + f.title).join(' / ')))).join('\n'));
  await page.screenshot({ path: SHOT + '/6-dup.png' });
  await clickText(page, '実行'); await new Promise(r => setTimeout(r, 300)); await clickText(page, '移動する');
  console.log(await waitStatus(page, /移動しました/, 20000));
  console.log('after', (await listDir(page)).join(', '));
  console.log('errors', errs);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
