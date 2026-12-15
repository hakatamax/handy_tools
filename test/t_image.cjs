const { open, choose, clickText, waitDl, waitStatus, SHOT } = require('./common.cjs');
const { execSync } = require('child_process');
(async () => {
  const { browser, page, errs } = await open('image');
  await choose(page, '.page.on .grid .drop', ['photo2.jpg', 'photo3.jpg', 'rot.jpg', 'iphone.heic', 'dated.jpg']);
  await page.waitForFunction(() => document.querySelectorAll('.page.on .tile img').length === 5, { timeout: 30000 });
  await page.$$eval('.page.on .preset', e => e[1].click()); // メール 1280
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: SHOT + '/4-image.png' });
  await clickText(page, '変換する');
  console.log(await waitStatus(page, /^✓/, 60000));
  const [f] = await waitDl(1);
  execSync(`cd /tmp/dl && rm -rf x && mkdir x && cd x && unzip -q "${f}"`);
  for (const x of require('fs').readdirSync('/tmp/dl/x').sort()) console.log(x, execSync(`identify -format "%wx%h %b %[EXIF:Orientation]" "/tmp/dl/x/${x}" 2>/dev/null || python3 -c "from PIL import Image;im=Image.open('/tmp/dl/x/${x}');print(im.size)"`).toString().trim());
  console.log('sizes', await page.$$eval('.page.on .tile .small', e => e.map(x => x.textContent)));
  console.log('errors', errs);
  await browser.close();
})().catch(e => { console.error('FAIL', e); process.exit(1); });
