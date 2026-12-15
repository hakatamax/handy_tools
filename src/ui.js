// 画面部品と共通処理
export function h(tag, attrs = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'html') el.innerHTML = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const k of kids.flat()) if (k != null && k !== false) el.append(k.nodeType ? k : document.createTextNode(String(k)));
  return el;
}
export const $ = (sel, root = document) => root.querySelector(sel);

export function size(b) {
  if (b == null) return '';
  const u = ['B', 'KB', 'MB', 'GB', 'TB']; let i = 0, v = b;
  while (v >= 1024 && i < u.length - 1) { v /= 1024; i++; }
  return i === 0 ? `${b} B` : `${v.toFixed(1)} ${u[i]}`;
}
export function tfmt(sec, ms = false) {
  if (!(sec >= 0)) sec = 0;
  const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = Math.floor(sec % 60);
  let r = `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  if (ms) { const f = Math.round((sec % 1) * 10); r += '.' + (f === 10 ? 9 : f); }
  return r;
}
export function tparse(s) {
  if (!s) return null;
  s = s.trim().replace(/：/g, ':').replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0));
  const jp = s.match(/^(?:(\d+)時間)?(?:(\d+)分)?(?:(\d+(?:\.\d+)?)秒)?$/);
  if (jp && jp[0]) return (+jp[1] || 0) * 3600 + (+jp[2] || 0) * 60 + (+jp[3] || 0);
  const p = s.split(':'); if (p.length > 3) return null;
  let t = 0; for (const x of p) { const v = parseFloat(x); if (isNaN(v) || v < 0) return null; t = t * 60 + v; }
  return t;
}
export const natural = new Intl.Collator('ja', { numeric: true, sensitivity: 'base' }).compare;
export const sleep = ms => new Promise(r => setTimeout(r, ms));
export const ext = name => { const i = name.lastIndexOf('.'); return i > 0 ? name.slice(i).toLowerCase() : ''; };
export const stem = name => { const i = name.lastIndexOf('.'); return i > 0 ? name.slice(0, i) : name; };

export function toast(msg, ms = 2600) {
  const t = h('div', { class: 'toast' }, msg); document.body.append(t); setTimeout(() => t.remove(), ms);
}
export function modal(title, body, buttons) {
  return new Promise(res => {
    const close = v => { m.remove(); res(v); };
    const m = h('div', { class: 'modal', onclick: e => { if (e.target === m) close(null); } },
      h('div', { class: 'box col' }, h('b', { style: { fontSize: '16px' } }, title),
        typeof body === 'string' ? h('div', { style: { whiteSpace: 'pre-wrap', lineHeight: '1.6' } }, body) : body,
        h('div', { class: 'row', style: { justifyContent: 'flex-end', marginTop: '8px' } },
          buttons.map(([label, val, cls]) => h('button', { class: 'btn ' + (cls || ''), onclick: () => close(val) }, label)))));
    document.body.append(m);
  });
}
export const confirm = (title, msg, yes = 'はい', danger = false) => modal(title, msg, [['キャンセル', false], [yes, true, danger ? 'd' : 'p']]).then(v => !!v);
export const alertBox = (title, msg) => modal(title, msg, [['OK', true, 'p']]);

export function seg(items, sel, onChange) {
  const el = h('div', { class: 'seg' });
  const btns = items.map((t, i) => h('button', { type: 'button', onclick: () => { if (el.value === i) return; set(i); onChange?.(i); } }, t));
  function set(i) { el.value = i; btns.forEach((b, k) => b.classList.toggle('on', k === i)); }
  el.append(...btns); el.set = set; set(sel);
  return el;
}

/** ドロップ受け付け。onFiles(files, items) */
export function dropZone(el, onDrop) {
  el.addEventListener('dragover', e => { e.preventDefault(); el.classList.add('over'); });
  el.addEventListener('dragleave', () => el.classList.remove('over'));
  el.addEventListener('drop', async e => {
    e.preventDefault(); el.classList.remove('over');
    const items = [...(e.dataTransfer.items || [])];
    // フォルダや FileSystemHandle を取れるなら取る（Chrome/Edge）
    const handles = [];
    for (const it of items) if (it.kind === 'file' && it.getAsFileSystemHandle) handles.push(it.getAsFileSystemHandle());
    const files = [...(e.dataTransfer.files || [])];
    onDrop(files, handles.length ? (await Promise.all(handles)).filter(Boolean) : []);
  });
}

/** フォルダ内のファイルを再帰で集める（FileSystemDirectoryHandle） */
export async function* walk(dir, path = '', recursive = true, signal) {
  for await (const [name, hd] of dir.entries()) {
    if (signal?.aborted) throw new DOMException('中止', 'AbortError');
    if (hd.kind === 'file') yield { handle: hd, parent: dir, path: path + name, name };
    else if (recursive) yield* walk(hd, path + name + '/', recursive, signal);
  }
}
export async function filesFromDrop(files, handles, filter) {
  const out = [];
  if (handles.length) {
    for (const hd of handles) {
      if (hd.kind === 'file') out.push(await hd.getFile());
      else for await (const f of walk(hd, '', false)) out.push(await f.handle.getFile());
    }
  } else out.push(...files);
  return out.filter(f => !filter || filter(f));
}

export const hasFS = 'showDirectoryPicker' in window;
export async function pickDir(mode = 'readwrite') {
  if (!hasFS) { await alertBox('このブラウザでは使えません', 'フォルダを扱う機能は Chrome か Edge でお使いください。'); return null; }
  try { return await window.showDirectoryPicker({ mode }); } catch (e) { if (e.name !== 'AbortError') alertBox('フォルダを開けません', friendlyFsError(e)); return null; }
}
export function friendlyFsError(e) {
  if (e?.name === 'SecurityError' || /system|blocked|contains system files/i.test(e?.message || ''))
    return 'このフォルダはブラウザの決まりで選べません（C: ドライブ直下・Windows フォルダ・ユーザーフォルダ直下など）。\nその中のフォルダ（ドキュメント・ダウンロード・ピクチャなど）を選んでください。';
  return e?.message || String(e);
}
export async function pickFiles(accept, multiple = true) {
  return new Promise(res => {
    const i = h('input', { type: 'file', accept, multiple });
    i.onchange = () => res([...i.files]);
    i.click();
  });
}
export async function ensureWrite(handle) {
  if (!handle.queryPermission) return true;
  if ((await handle.queryPermission?.({ mode: 'readwrite' })) === 'granted') return true;
  return (await handle.requestPermission?.({ mode: 'readwrite' })) === 'granted';
}

/** 保存先：フォルダを選べばそこへ書く。選ばなければダウンロード（複数なら zip にまとめる） */
export class Saver {
  constructor(defaultLabel = 'ダウンロードフォルダ') {
    this.dir = null; this.defaultLabel = defaultLabel;
    this.label = h('span', { class: 'small' }, defaultLabel + 'に保存');
    this.btn = h('button', { class: 'btn', onclick: () => this.choose() }, '📁 保存先を選ぶ');
    this.el = h('span', { class: 'row' }, this.btn, this.label);
    if (!hasFS) this.btn.style.display = 'none';
  }
  async choose() { const d = await pickDir('readwrite'); if (d) { this.dir = d; this.label.textContent = `「${d.name}」フォルダに保存`; } }
  async uniqueName(name) {
    if (!this.dir) return name;
    let n = name, k = 2;
    while (true) { try { await this.dir.getFileHandle(n); n = `${stem(name)} (${k++})${ext(name)}`; } catch { return n; } }
  }
  /** files: [{name, blob}] 。zipName は複数をダウンロードするときの名前 */
  async save(files, zipName = 'まとめ.zip') {
    if (this.dir) {
      for (const f of files) {
        const name = await this.uniqueName(f.name);
        const fh = await this.dir.getFileHandle(name, { create: true });
        const w = await fh.createWritable(); await w.write(f.blob); await w.close();
      }
      return `「${this.dir.name}」フォルダに ${files.length} 個保存しました`;
    }
    if (files.length === 1) { download(files[0].blob, files[0].name); return `${files[0].name} をダウンロードしました`; }
    const { zipSync } = await import('fflate');
    const entries = {};
    for (const f of files) { let n = f.name, k = 2; while (entries[n]) n = `${stem(f.name)} (${k++})${ext(f.name)}`; entries[n] = [new Uint8Array(await f.blob.arrayBuffer()), { level: 0 }]; }
    download(new Blob([zipSync(entries)], { type: 'application/zip' }), zipName);
    return `${files.length} 個を ${zipName} にまとめてダウンロードしました`;
  }
}
export function download(blob, name) {
  const a = h('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}

/** 進み具合＋状態表示＋中止ボタン */
export class Job {
  constructor(...lock) {
    this.lock = lock; this.busy = false;
    this.bar = h('div', { class: 'bar', style: { display: 'none' } }, h('b'));
    this.status = h('div', { class: 'status' });
    this.cancelBtn = h('button', { class: 'btn', style: { display: 'none' }, onclick: () => this.ctrl?.abort() }, '中止');
    this.el = h('div', { class: 'col', style: { gap: '6px' } }, this.bar, h('div', { class: 'row' }, h('div', { class: 'grow' }, this.status), this.cancelBtn));
  }
  progress(f, text) {
    this.bar.classList.toggle('ind', f < 0);
    if (f >= 0) this.bar.firstChild.style.width = `${Math.min(100, f * 100)}%`;
    if (text != null) { this.status.textContent = text; this.status.className = 'status'; }
  }
  say(text, kind = '') { this.status.textContent = text; this.status.className = 'status ' + kind; }
  async run(work, cancellable = true) {
    if (this.busy) return; this.busy = true;
    this.ctrl = new AbortController();
    this.lock.forEach(b => b.disabled = true);
    this.bar.style.display = ''; this.progress(-1, '処理しています…');
    this.cancelBtn.style.display = cancellable ? '' : 'none';
    try {
      const msg = await work(this.ctrl.signal);
      this.bar.classList.remove('ind'); this.bar.firstChild.style.width = '100%';
      this.say('✓ ' + (msg || '完了しました'), 'ok');
      return true;
    } catch (e) {
      this.bar.style.display = 'none';
      if (e?.name === 'AbortError' || this.ctrl.signal.aborted) this.say('中止しました。');
      else {
        console.error(e);
        const m = e?.message || String(e);
        this.say('✗ ' + m.split('\n')[0], 'bad');
        if (m.includes('\n')) alertBox('エラー', m);
      }
      return false;
    } finally {
      this.busy = false; this.cancelBtn.style.display = 'none';
      this.lock.forEach(b => b.disabled = false);
    }
  }
}

export function card(...kids) { return h('div', { class: 'card' }, ...kids); }
export function header(title, sub, ...right) {
  const s = h('div', { class: 'sub' }, sub);
  const el = h('div', { class: 'hd' }, h('div', { class: 'col', style: { gap: '2px' } }, h('h1', {}, title), s), h('div', { class: 'row' }, ...right));
  el.sub = s; return el;
}
export function icon(name) {
  const e = ext(name);
  if (/\.(mp4|mov|m4v|mkv|webm|avi|ts|mts|m2ts|wmv|3gp)$/.test(e)) return '🎬';
  if (/\.(jpe?g|png|gif|bmp|webp|heic|heif|avif|tiff?)$/.test(e)) return '🖼';
  if (e === '.pdf') return '📄';
  if (/\.(zip|7z|rar|lzh)$/.test(e)) return '🗜';
  if (/\.(mp3|m4a|wav|flac|aac|ogg)$/.test(e)) return '🎵';
  if (/\.(xlsx?|csv)$/.test(e)) return '📊';
  return '📄';
}
export const isVideo = n => /\.(mp4|mov|m4v|mkv|webm|avi|ts|mts|m2ts|wmv|3gp)$/i.test(n);
export const isImage = n => /\.(jpe?g|png|gif|bmp|webp|heic|heif|avif)$/i.test(n);
export const isHeic = n => /\.(heic|heif)$/i.test(n);
