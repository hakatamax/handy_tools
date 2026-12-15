const puppeteer = require('puppeteer-core');
const fs = require('fs'), path = require('path');
const FX = '/home/claude/fx', DL = '/tmp/dl', SHOT = '/tmp/shots';
fs.mkdirSync(DL, { recursive: true }); fs.mkdirSync(SHOT, { recursive: true });
async function open(hash) {
  const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', headless: 'new', env: { ...process.env, LANG: 'C.UTF-8', LC_ALL: 'C.UTF-8' }, args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required', '--window-size=1366,860', '--lang=ja', '--disable-component-update', '--disable-background-networking'], defaultViewport: { width: 1366, height: 860 } });
  const page = await browser.newPage();
  const errs = [];
  page.on('pageerror', e => errs.push('pageerror: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') errs.push('console: ' + m.text()); });
  const cdp = await page.createCDPSession();
  for (const f of fs.readdirSync(DL)) fs.rmSync(path.join(DL, f), { recursive: true });
  const bc = await browser.target().createCDPSession();
  await bc.send('Browser.setDownloadBehavior', { behavior: 'allow', downloadPath: DL, eventsEnabled: true });
  bc.on('Browser.downloadWillBegin', e => console.log('  download:', e.suggestedFilename));
  await page.goto('http://localhost:8765/#' + hash, { waitUntil: 'load', timeout: 60000 });
  await page.waitForSelector('.page.on .hd', { timeout: 30000 });
  return { browser, page, errs };
}
async function choose(page, clickSel, files) {
  const [fc] = await Promise.all([page.waitForFileChooser({ timeout: 5000 }), page.evaluate(s => { const els = [...document.querySelectorAll(s)].filter(e => e.offsetParent); els[0].click(); }, clickSel)]);
  await fc.accept(files.map(f => path.join(FX, f)));
}
async function clickText(page, text, scope = '.page.on') {
  const ok = await page.evaluate((t, s) => { const b = [...document.querySelectorAll(s + ' button, .modal button')].find(x => x.textContent.trim() === t && x.offsetParent); if (b) b.click(); return !!b; }, text, scope);
  if (!ok) throw new Error('button not found: ' + text);
}
async function waitDl(n = 1, ms = 120000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) { const f = fs.readdirSync(DL).filter(x => !x.endsWith('.crdownload')); if (f.length >= n && !fs.readdirSync(DL).some(x => x.endsWith('.crdownload'))) return f.map(x => path.join(DL, x)); await new Promise(r => setTimeout(r, 300)); }
  throw new Error('download timeout');
}
const status = page => page.evaluate(() => document.querySelector('.page.on .status')?.textContent);
async function waitStatus(page, re, ms = 120000) {
  const t0 = Date.now(); let s;
  while (Date.now() - t0 < ms) { s = await status(page); if (re.test(s || '')) return s; if (/^✗/.test(s || '')) throw new Error('status: ' + s); await new Promise(r => setTimeout(r, 300)); }
  throw new Error('status timeout: ' + s);
}
// OPFS に用意したフォルダを showDirectoryPicker の代わりに返す
async function fakeDir(page, files) {
  const data = files.map(([name, src]) => [name, fs.readFileSync(path.join(FX, src)).toString('base64')]);
  await page.evaluate(async data => {
    const root = await navigator.storage.getDirectory();
    for await (const [n] of root.entries()) await root.removeEntry(n, { recursive: true });
    const d = await root.getDirectoryHandle('テスト写真', { create: true });
    for (const [name, b64] of data) {
      let dir = d; const parts = name.split('/');
      for (const p of parts.slice(0, -1)) dir = await dir.getDirectoryHandle(p, { create: true });
      const fh = await dir.getFileHandle(parts.at(-1), { create: true }); const w = await fh.createWritable();
      await w.write(Uint8Array.from(atob(b64), c => c.charCodeAt(0))); await w.close();
    }
    window.showDirectoryPicker = async () => d;
  }, data);
}
async function listDir(page) {
  return page.evaluate(async () => {
    const out = []; const root = await navigator.storage.getDirectory(); const d = await root.getDirectoryHandle('テスト写真');
    async function w(h, p) { for await (const [n, x] of h.entries()) x.kind === 'file' ? out.push(p + n) : await w(x, p + n + '/'); }
    await w(d, ''); return out.sort();
  });
}
module.exports = { open, choose, clickText, waitDl, waitStatus, status, fakeDir, listDir, FX, DL, SHOT };
