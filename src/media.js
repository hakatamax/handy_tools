// サムネイル・動画のキーフレーム・撮影日時
import { isVideo, isHeic, isImage } from './ui.js';

let heifLib = null;
async function heif() {
  if (!heifLib) heifLib = (await import('./heif.js')).default;
  return heifLib;
}
/** HEIC → ImageBitmap */
export async function decodeHeic(file) {
  const lib = await heif();
  const dec = new lib.HeifDecoder();
  const imgs = dec.decode(new Uint8Array(await file.arrayBuffer()));
  if (!imgs?.length) throw new Error(`${file.name} を読めませんでした（HEIC）`);
  const im = imgs[0]; const w = im.get_width(), hh = im.get_height();
  const data = new ImageData(w, hh);
  await new Promise((res, rej) => im.display(data, d => d ? res() : rej(new Error('HEIC の変換に失敗しました'))));
  try { im.free?.(); } catch { }
  return createImageBitmap(data);
}
/** 画像を ImageBitmap に（向きは EXIF どおり） */
export async function loadBitmap(file, maxEdge = 0) {
  if (isHeic(file.name)) {
    const bm = await decodeHeic(file);
    if (!maxEdge || Math.max(bm.width, bm.height) <= maxEdge) return bm;
    const s = maxEdge / Math.max(bm.width, bm.height);
    return createImageBitmap(bm, { resizeWidth: Math.round(bm.width * s), resizeHeight: Math.round(bm.height * s), resizeQuality: 'high' });
  }
  const bm = await createImageBitmap(file, { imageOrientation: 'from-image' });
  if (!maxEdge || Math.max(bm.width, bm.height) <= maxEdge) return bm;
  const s = maxEdge / Math.max(bm.width, bm.height);
  const r = await createImageBitmap(bm, { resizeWidth: Math.round(bm.width * s), resizeHeight: Math.round(bm.height * s), resizeQuality: 'medium' });
  bm.close(); return r;
}

/** 動画の1コマ（秒）を画像URLで */
export function videoFrames(file, times, width = 160) {
  return new Promise(resolve => {
    const v = document.createElement('video');
    v.muted = true; v.preload = 'auto'; v.src = URL.createObjectURL(file);
    const out = []; let i = 0;
    const cv = document.createElement('canvas');
    const done = () => { URL.revokeObjectURL(v.src); v.removeAttribute('src'); v.load(); resolve(out); };
    v.onerror = done;
    v.onloadedmetadata = () => {
      const ts = typeof times === 'function' ? times(v.duration) : times;
      const next = () => { if (i >= ts.length) return done(); v.currentTime = Math.min(ts[i], Math.max(0, v.duration - 0.05)); };
      v.onseeked = () => {
        const s = width / (v.videoWidth || width);
        cv.width = width; cv.height = Math.max(1, Math.round((v.videoHeight || width * 0.56) * s));
        cv.getContext('2d').drawImage(v, 0, 0, cv.width, cv.height);
        out.push(cv.toDataURL('image/jpeg', 0.75)); i++; next();
      };
      next();
    };
    setTimeout(() => { if (out.length < 1) done(); }, 20000);
  });
}

const thumbCache = new Map();
const queue = []; let active = 0;
function pump() {
  while (active < 4 && queue.length) {
    const job = queue.shift(); active++;
    job().finally(() => { active--; pump(); });
  }
}
/** ファイルのサムネイル URL（画像・HEIC・動画）。作れなければ null */
export function thumbURL(file, px = 300) {
  const key = file.name + '|' + file.size + '|' + file.lastModified + '|' + px;
  if (thumbCache.has(key)) return thumbCache.get(key);
  const p = new Promise(res => {
    queue.push(async () => {
      try {
        if (isVideo(file.name)) { const [u] = await videoFrames(file, d => [Math.min(d * 0.1, 30)], px); return res(u || null); }
        if (!isImage(file.name)) return res(null);
        const bm = await loadBitmap(file, px);
        const cv = document.createElement('canvas'); cv.width = bm.width; cv.height = bm.height;
        cv.getContext('2d').drawImage(bm, 0, 0); bm.close?.();
        res(await new Promise(r => cv.toBlob(b => r(b ? URL.createObjectURL(b) : null), 'image/jpeg', 0.8)));
      } catch { res(null); }
    });
    pump();
  });
  thumbCache.set(key, p);
  if (thumbCache.size > 3000) thumbCache.delete(thumbCache.keys().next().value);
  return p;
}
export function thumbEl(file, w, hgt, px = 300) {
  const ico = isVideo(file.name) ? '🎬' : isImage(file.name) ? '🖼' : '📄';
  const el = document.createElement('div'); el.className = 'thumb'; el.style.width = w + 'px'; el.style.height = hgt + 'px';
  el.style.fontSize = Math.min(w, hgt) * 0.35 + 'px'; el.textContent = ico;
  if (isVideo(file.name) || isImage(file.name)) thumbURL(file, px).then(u => { if (u) { el.textContent = ''; const i = new Image(); i.src = u; el.append(i); } });
  return el;
}

// ---------- MP4 / MOV の中身を読む ----------
async function readBytes(file, start, len) { return new DataView(await file.slice(start, start + len).arrayBuffer()); }
async function topBoxes(file) {
  const boxes = []; let pos = 0;
  while (pos + 8 <= file.size && boxes.length < 1000) {
    const dv = await readBytes(file, pos, 16);
    let size = dv.getUint32(0); const type = String.fromCharCode(dv.getUint8(4), dv.getUint8(5), dv.getUint8(6), dv.getUint8(7));
    let hdr = 8;
    if (size === 1) { size = Number(dv.getBigUint64(8)); hdr = 16; } else if (size === 0) size = file.size - pos;
    if (size < hdr) break;
    boxes.push({ type, start: pos, size, hdr }); pos += size;
  }
  return boxes;
}
function children(dv, start, end) {
  const out = []; let p = start;
  while (p + 8 <= end) {
    let size = dv.getUint32(p); const type = String.fromCharCode(dv.getUint8(p + 4), dv.getUint8(p + 5), dv.getUint8(p + 6), dv.getUint8(p + 7));
    let hdr = 8; if (size === 1) { size = Number(dv.getBigUint64(p + 8)); hdr = 16; } else if (size === 0) size = end - p;
    if (size < hdr || p + size > end) break;
    out.push({ type, start: p + hdr, end: p + size }); p += size;
  }
  return out;
}
const find = (dv, box, path) => {
  let cur = [box];
  for (const t of path) { const n = cur.length ? children(dv, cur[0].start, cur[0].end).filter(b => b.type === t) : []; if (!n.length) return null; cur = n; }
  return cur[0];
};
async function readMoov(file) {
  const boxes = await topBoxes(file);
  const moov = boxes.find(b => b.type === 'moov');
  if (!moov || moov.size > 200e6) return null;
  const dv = new DataView(await file.slice(moov.start, moov.start + moov.size).arrayBuffer());
  return { dv, moov: { start: moov.hdr, end: moov.size }, frag: boxes.some(b => b.type === 'moof') };
}
/** キーフレーム（無劣化で切れる位置）の秒の一覧。MP4/MOV 以外や読めないときは null */
export async function mp4Keyframes(file) {
  try {
    const r = await readMoov(file); if (!r || r.frag) return null;
    const { dv, moov } = r;
    for (const trak of children(dv, moov.start, moov.end).filter(b => b.type === 'trak')) {
      const hdlr = find(dv, trak, ['mdia', 'hdlr']); if (!hdlr) continue;
      const ht = String.fromCharCode(dv.getUint8(hdlr.start + 8), dv.getUint8(hdlr.start + 9), dv.getUint8(hdlr.start + 10), dv.getUint8(hdlr.start + 11));
      if (ht !== 'vide') continue;
      const mdhd = find(dv, trak, ['mdia', 'mdhd']);
      const ver = dv.getUint8(mdhd.start);
      const timescale = dv.getUint32(mdhd.start + (ver === 1 ? 20 : 12));
      const stbl = find(dv, trak, ['mdia', 'minf', 'stbl']);
      const kids = children(dv, stbl.start, stbl.end);
      const stts = kids.find(b => b.type === 'stts'), stss = kids.find(b => b.type === 'stss'), ctts = kids.find(b => b.type === 'ctts');
      // サンプルごとの時刻
      const times = []; let t = 0;
      const n = dv.getUint32(stts.start + 4);
      for (let i = 0; i < n; i++) { const c = dv.getUint32(stts.start + 8 + i * 8), d = dv.getUint32(stts.start + 12 + i * 8); for (let k = 0; k < c; k++) { times.push(t); t += d; } }
      if (ctts) {
        const cv = dv.getUint8(ctts.start); const cn = dv.getUint32(ctts.start + 4); let idx = 0;
        for (let i = 0; i < cn; i++) { const c = dv.getUint32(ctts.start + 8 + i * 8); const o = cv === 1 ? dv.getInt32(ctts.start + 12 + i * 8) : dv.getUint32(ctts.start + 12 + i * 8); for (let k = 0; k < c && idx < times.length; k++) times[idx++] += o; }
      }
      // 編集リストの開始ずれ
      let shift = 0;
      const elst = find(dv, trak, ['edts', 'elst']);
      if (elst) {
        const ev = dv.getUint8(elst.start); const en = dv.getUint32(elst.start + 4);
        for (let i = 0; i < en; i++) {
          const mt = ev === 1 ? Number(dv.getBigInt64(elst.start + 8 + i * 20 + 8)) : dv.getInt32(elst.start + 8 + i * 12 + 4);
          if (mt >= 0) { shift = mt; break; }
        }
      }
      let keys;
      if (stss) { const kn = dv.getUint32(stss.start + 4); keys = []; for (let i = 0; i < kn; i++) keys.push(dv.getUint32(stss.start + 8 + i * 4) - 1); }
      else keys = times.map((_, i) => i);
      const secs = keys.filter(k => k < times.length).map(k => Math.max(0, (times[k] - shift) / timescale)).sort((a, b) => a - b);
      if (!secs.length || secs[0] > 0.05) secs.unshift(0);
      return secs;
    }
  } catch (e) { console.warn('keyframes', e); }
  return null;
}
/** MP4/MOV の作成日時 */
export async function mp4Date(file) {
  try {
    const r = await readMoov(file); if (!r) return null;
    const mvhd = find(r.dv, r.moov, ['mvhd']); if (!mvhd) return null;
    const v = r.dv.getUint8(mvhd.start);
    const secs = v === 1 ? Number(r.dv.getBigUint64(mvhd.start + 4)) : r.dv.getUint32(mvhd.start + 4);
    if (secs < 100000) return null;
    const d = new Date((secs - 2082844800) * 1000);
    return d.getFullYear() > 1971 ? d : null;
  } catch { return null; }
}
/** JPEG の撮影日時（EXIF DateTimeOriginal） */
export async function exifDate(file) {
  try {
    const head = new DataView(await file.slice(0, 256 * 1024).arrayBuffer());
    if (head.getUint16(0) !== 0xFFD8) return null;
    let p = 2;
    while (p + 4 < head.byteLength) {
      const marker = head.getUint16(p), len = head.getUint16(p + 2);
      if (marker === 0xFFE1 && head.getUint32(p + 4) === 0x45786966) {
        const t = p + 10; const le = head.getUint16(t) === 0x4949;
        const u16 = o => head.getUint16(t + o, le), u32 = o => head.getUint32(t + o, le);
        const str = (o, n) => { let s = ''; for (let i = 0; i < n - 1; i++) s += String.fromCharCode(head.getUint8(t + o + i)); return s; };
        let found = null, ifd0dt = null;
        const readIfd = (off, sub) => {
          const n = u16(off);
          for (let i = 0; i < n; i++) {
            const e = off + 2 + i * 12, tag = u16(e), cnt = u32(e + 4), val = u32(e + 8);
            if (tag === 0x8769 && !sub) readIfd(val, true);
            else if (tag === 0x9003) found = str(val, cnt);
            else if (tag === 0x0132) ifd0dt = str(val, cnt);
          }
        };
        readIfd(u32(4), false);
        const s = found || ifd0dt;
        const m = s?.match(/(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);
        if (m && +m[1] > 1971) return new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +m[6]);
        return null;
      }
      if ((marker & 0xFF00) !== 0xFF00) break;
      p += 2 + len;
    }
  } catch { }
  return null;
}
