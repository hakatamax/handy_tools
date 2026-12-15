// 画像の一括縮小・変換（HEIC → JPG など）
import { h, header, card, Job, Saver, dropZone, filesFromDrop, pickFiles, toast, size, stem, seg, isImage, isHeic } from '../ui.js';
import { thumbURL, loadBitmap } from '../media.js';

const PRESETS = [
  ['📱', 'SNS 用', '長い辺 1920px・JPG', 1920, 0, 85],
  ['✉', 'メール添付', '長い辺 1280px・JPG（軽い）', 1280, 0, 80],
  ['🖨', '印刷・保存用', 'サイズそのまま・JPG 高画質', 0, 0, 92],
  ['🍎', 'HEIC → JPG', 'iPhone の写真をそのまま JPG に', 0, 0, 90],
];
const EDGES = [0, 3840, 2560, 1920, 1600, 1280, 1024, 800, 640];
const FMT = [['JPG', 'image/jpeg', '.jpg'], ['PNG', 'image/png', '.png'], ['WebP', 'image/webp', '.webp']];

export default function (root) {
  let items = [], sel = new Set(), preset = 0;
  const saver = new Saver();
  const grid = h('div', { class: 'grid' });
  const gridWrap = h('div', { class: 'scroll grow', style: { padding: '2px' } }, grid);
  dropZone(gridWrap, async (f, hd) => add(await filesFromDrop(f, hd, x => isImage(x.name))));
  const addBtn = h('button', { class: 'btn', onclick: async () => add(await pickFiles('image/*,.heic,.heif')) }, '＋ 写真を追加');
  const clrBtn = h('button', { class: 'btn', onclick: () => { items = []; sel.clear(); render(); } }, 'すべて外す');
  const info = h('span', { class: 'small' });

  const presetEls = PRESETS.map((p, i) => h('div', { class: 'preset', onclick: () => applyPreset(i) },
    h('div', { class: 'row', style: { gap: '6px' } }, h('span', {}, p[0]), h('b', {}, p[1])), h('div', { class: 'small' }, p[2])));
  const edge = h('select', { onchange: () => { presetMark(-1); refreshEst(); } }, ...EDGES.map(e => h('option', { value: e }, e ? `${e} px` : 'そのまま')));
  const fmt = seg(FMT.map(f => f[0]), 0, () => { presetMark(-1); qRow.style.display = fmt.value === 1 ? 'none' : ''; refreshEst(); });
  const qv = h('b', { style: { width: '28px' } });
  const ql = h('input', { type: 'range', min: 40, max: 100, value: 85, class: 'grow', oninput: () => { qv.textContent = ql.value; presetMark(-1); refreshEst(); } });
  const qRow = h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '64px' } }, '画質'), ql, qv);
  const suffix = h('input', { type: 'text', placeholder: '例: _small（空なら同じ名前）', class: 'grow' });
  const go = h('button', { class: 'btn p big', onclick: () => convert() }, '変換する');
  const job = new Job(go, addBtn, clrBtn);
  const est = h('div', { class: 'small' });

  root.append(
    header('画像の一括縮小・変換', 'メールや SNS 用に写真をまとめて小さくしたり、iPhone の HEIC を JPG にしたりします。元の写真はそのまま残ります。'),
    h('div', { class: 'split' },
      h('div', { class: 'card col grow', style: { minHeight: 0 } }, h('div', { class: 'row' }, addBtn, clrBtn, h('span', { class: 'grow' }), info), gridWrap),
      h('div', { class: 'card col scroll', style: { width: '320px', flex: 'none' } },
        h('b', {}, '用途を選ぶ'), ...presetEls,
        h('div', { style: { borderTop: '1px solid var(--line)', margin: '4px 0' } }),
        h('b', {}, '細かい設定'),
        h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '64px' } }, '長い辺'), edge),
        h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '64px' } }, '形式'), fmt), qRow,
        h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '64px' } }, '名前'), suffix),
        h('div', { class: 'small' }, '向きは自動で正しく直します。位置情報などの撮影情報は消えます。'),
        h('div', { style: { borderTop: '1px solid var(--line)', margin: '4px 0' } }),
        est, saver.el, go, job.el)));

  function presetMark(i) { preset = i; presetEls.forEach((e, k) => e.classList.toggle('on', k === i)); }
  function applyPreset(i) {
    const p = PRESETS[i]; edge.value = p[3]; fmt.set(p[4]); ql.value = p[5]; qv.textContent = p[5]; qRow.style.display = '';
    presetMark(i); refreshEst();
  }
  async function add(files) {
    for (const f of files || []) {
      if (!isImage(f.name) || items.some(x => x.file.name === f.name && x.file.size === f.size)) continue;
      const it = { file: f, w: 0, h: 0, out: null };
      it.img = h('div', { class: 'thumb', style: { width: '146px', height: '110px', fontSize: '30px' } }, '🖼');
      it.sz = h('div', { class: 'small' });
      it.el = h('div', { class: 'tile', onclick: e => { if (e.ctrlKey || e.shiftKey || e.metaKey || sel.size) { sel.has(it) ? sel.delete(it) : sel.add(it); } else sel.add(it); mark(); } },
        it.img, h('div', { class: 'nm', title: f.name }, f.name), it.sz);
      items.push(it);
      thumbURL(f, 300).then(u => { if (u) it.img.replaceChildren(h('img', { src: u })); else it.img.textContent = '⚠'; });
      if (!isHeic(f.name)) {
        const im = new Image(); im.src = URL.createObjectURL(f);
        im.decode().then(() => { it.w = im.naturalWidth; it.h = im.naturalHeight; refreshEst(); }).catch(() => { }).finally(() => URL.revokeObjectURL(im.src));
      } else loadBitmap(f, 0).then(b => { it.w = b.width; it.h = b.height; b.close?.(); refreshEst(); }).catch(() => { it.sz.textContent = '読めません'; });
    }
    render();
  }
  function mark() { items.forEach(it => it.el.classList.toggle('sel', sel.has(it))); refreshEst(); }
  function render() {
    grid.replaceChildren(...(items.length ? items.map(x => x.el) : [h('div', { class: 'drop', style: { width: '100%', minHeight: '260px' }, onclick: () => addBtn.click() },
      h('div', { style: { fontSize: '30px' } }, '🖼'), h('div', {}, '写真をここにドロップ（フォルダごとでも OK）'), h('div', { class: 'small' }, 'JPG・PNG・HEIC・WebP など'))]));
    mark();
  }
  const bpp = () => { const q = +ql.value; if (fmt.value === 1) return 1.6; const j = q >= 95 ? 0.75 : q >= 90 ? 0.5 : q >= 85 ? 0.36 : q >= 80 ? 0.3 : q >= 70 ? 0.22 : 0.16; return fmt.value === 2 ? j * 0.7 : j; };
  function target(it) { const e = +edge.value, m = Math.max(it.w, it.h); const s = e && m > e ? e / m : 1; return [Math.round(it.w * s), Math.round(it.h * s)]; }
  function estOf(it) {
    if (!it.w) return null;
    const [w, hh] = target(it); let b = w * hh * bpp();
    if (/\.jpe?g$/i.test(it.file.name) && fmt.value === 0 && w === it.w) b = Math.min(b, it.file.size * 1.05);
    return Math.round(b);
  }
  function refreshEst() {
    let tin = 0, tout = 0, unk = 0;
    const tg = sel.size ? items.filter(x => sel.has(x)) : items;
    for (const it of items) {
      const e = estOf(it);
      it.sz.textContent = `${it.w ? it.w + '×' + it.h + ' ・ ' : ''}${size(it.file.size)}` + (it.out ? ` → ${size(it.out.size)} ✓` : e ? ` → 約 ${size(e)}` : '');
    }
    for (const it of tg) { const e = estOf(it); tin += it.file.size; if (e) tout += e; else unk++; }
    info.textContent = items.length ? `${items.length} 枚` + (sel.size ? ` ・ ${sel.size} 枚選択中（選んだ写真だけ変換します）` : '') : '';
    est.textContent = tg.length ? `${tg.length} 枚 ・ ${size(tin)} → 約 ${size(tout)}${unk ? '（一部計算中）' : ''}` : '写真を追加してください';
  }
  async function convert() {
    const tg = sel.size ? items.filter(x => sel.has(x)) : items;
    if (!tg.length) return toast('写真を追加してください');
    const [, mime, oext] = FMT[fmt.value]; const q = +ql.value / 100, e = +edge.value, sx = suffix.value.trim();
    await job.run(async signal => {
      const outs = []; let ng = [];
      for (const [n, it] of tg.entries()) {
        if (signal.aborted) throw new DOMException('', 'AbortError');
        job.progress(n / tg.length, `${n + 1} / ${tg.length} 枚目: ${it.file.name}`);
        try {
          const bm = await loadBitmap(it.file, 0);
          it.w = bm.width; it.h = bm.height;
          const [w, hh] = target(it);
          const cv = new OffscreenCanvas(w, hh); const g = cv.getContext('2d');
          if (mime === 'image/jpeg') { g.fillStyle = '#fff'; g.fillRect(0, 0, w, hh); }
          g.imageSmoothingEnabled = true; g.imageSmoothingQuality = 'high';
          // 大きく縮めるときは半分ずつ縮めてきれいに
          let src = bm, sw = bm.width, sh = bm.height;
          while (sw / 2 > w * 1.2) {
            const t = new OffscreenCanvas(Math.round(sw / 2), Math.round(sh / 2)); const tg2 = t.getContext('2d');
            tg2.imageSmoothingQuality = 'high'; tg2.drawImage(src, 0, 0, t.width, t.height); src = t; sw = t.width; sh = t.height;
          }
          g.drawImage(src, 0, 0, w, hh); bm.close?.();
          const blob = await cv.convertToBlob({ type: mime, quality: q });
          it.out = blob; outs.push({ name: stem(it.file.name) + sx + oext, blob });
          refreshEst();
        } catch (err) { console.warn(err); ng.push(it.file.name); it.sz.textContent = '✗ 変換できませんでした'; }
        await new Promise(r => setTimeout(r));
      }
      if (!outs.length) throw new Error('変換できた写真がありません。\n' + ng.join('\n'));
      job.progress(-1, '保存しています…');
      const msg = await saver.save(outs, '変換した写真.zip');
      return msg + (ng.length ? `（${ng.length} 枚は失敗: ${ng.slice(0, 3).join('、')}${ng.length > 3 ? ' ほか' : ''}）` : '');
    });
  }
  applyPreset(0); render();
}
