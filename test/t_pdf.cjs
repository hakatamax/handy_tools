const { open, choose, clickText, waitDl, waitStatus, SHOT } = require('./common.cjs');
const { PDFDocument } = require('pdf-lib'); const fs = require('fs');
(async () => {
  const { browser, page, errs } = await open('pdf');
  await choose(page, '.page.on .drop', ['a.pdf', 'b.pdf']);
  await page.waitForFunction(() => document.querySelectorAll('.page.on .pg').length === 5 && [...document.querySelectorAll('.page.on .pg img')].every(i => i.src), { timeout: 20000 });
  console.log('pages', await page.$$eval('.page.on .pg', e => e.length));
  // ページ1を選んで右回転、ページ5(b p2)を先頭にドラッグ
  const pgs = await page.$$('.page.on .pg');
  await pgs[0].click(); await clickText(page, '↻');
  await (await page.$$('.page.on .pg'))[4].click();
  await page.evaluate(() => {
    const els = [...document.querySelectorAll('.page.on .pg')]; const src = els[4], dst = els[0];
    const dt = new DataTransfer(); const r = dst.getBoundingClientRect();
    src.dispatchEvent(new DragEvent('dragstart', { bubbles: true, dataTransfer: dt }));
    dst.dispatchEvent(new DragEvent('dragover', { bubbles: true, cancelable: true, dataTransfer: dt, clientX: r.left + 5, clientY: r.top + 20 }));
    dst.dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer: dt, clientX: r.left + 5, clientY: r.top + 20 }));
    src.dispatchEvent(new DragEvent('dragend', { bubbles: true, dataTransfer: dt }));
  });
  await new Promise(r => setTimeout(r, 300));
  const order = await page.$$eval('.page.on .pg .num', e => e.map(x => x.textContent));
  console.log('order', order.join(' | '));
  await page.click('.page.on .pg:nth-child(2)');
  await page.screenshot({ path: SHOT + '/1-pdf.png' });
  await clickText(page, '1つのPDFとして保存');
  await waitStatus(page, /^✓/); const [f] = await waitDl(1);
  const d = await PDFDocument.load(fs.readFileSync(f));
  console.log('saved', f.split('/').pop(), d.getPageCount(), 'rot', d.getPages().map(p => p.getRotation().angle).join(','));
  // undo（回転・並べ替え） → 2回
  await page.keyboard.down('Control'); await page.keyboard.press('z'); await page.keyboard.up('Control');
  console.log('after undo', (await page.$$eval('.page.on .pg .num', e => e.map(x => x.textContent))).join(' | '));
  // 範囲指定で抜き出し
  await page.type('.page.on input[placeholder^="例: 1-3"]', '2-3');
  await clickText(page, '選ぶ'); await clickText(page, '選んだページだけ保存');
  await waitStatus(page, /抜き出し/); 
  console.log('errors', errs);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
