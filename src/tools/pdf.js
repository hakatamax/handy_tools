// PDF 分割・統合（ページ作業台）
import { h, header, card, Job, Saver, dropZone, filesFromDrop, pickFiles, toast, modal, stem, alertBox } from '../ui.js';

let pdfjsP = null;
function pdfjs() {
  if (!pdfjsP) pdfjsP = import(/* webpackIgnore: true */ new URL('vendor/pdfjs/pdf.min.mjs', document.baseURI).href).then(m => {
    m.GlobalWorkerOptions.workerSrc = new URL('vendor/pdfjs/pdf.worker.min.mjs', document.baseURI).href; return m;
  });
  return pdfjsP;
}
const COLORS = ['#1e6fd9', '#e07a1f', '#2a9d8f', '#9b5de5', '#d62e5c', '#6a994e', '#b08900', '#3d5a80'];

/** "1-3,5,8-" → 0 始まりの番号 */
export function parseRanges(s, n) {
  const out = [];
  s = (s || '').replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/[－〜～ー]/g, '-').replace(/[、，]/g, ',');
  for (const part of s.split(',').map(x => x.trim()).filter(Boolean)) {
    const m = part.match(/^(\d*)\s*-\s*(\d*)$/);
    if (m) {
      const a = m[1] ? +m[1] : 1, b = m[2] ? +m[2] : n;
      if (a < 1 || b > n || a > b) throw new Error(`「${part}」はページの範囲外です（1〜${n}）`);
      for (let i = a; i <= b; i++) out.push(i - 1);
    } else if (/^\d+$/.test(part)) {
      const a = +part; if (a < 1 || a > n) throw new Error(`「${part}」はページの範囲外です（1〜${n}）`); out.push(a - 1);
    } else throw new Error(`「${part}」が読めません。例: 1-3,5,8-`);
  }
  return out;
}

export default function (root) {
  let sources = [], pages = [], sel = new Set(), anchor = null, hist = [], seq = 0;
  const saver = new Saver();
  const thumbs = new Map(); // key → Promise<dataURL>

  const srcList = h('div', { class: 'col scroll', style: { gap: '6px' } });
  const drop = h('div', { class: 'drop', style: { minHeight: '90px' }, onclick: async () => add(await pickFiles('.pdf,application/pdf')) },
    h('div', { style: { fontSize: '26px' } }, '📄'), h('div', {}, 'PDF をここにドロップ'), h('div', { class: 'small' }, 'またはクリックして選ぶ'));
  dropZone(drop, async (f, hd) => add(await filesFromDrop(f, hd, x => /\.pdf$/i.test(x.name))));
  const clearBtn = h('button', { class: 'btn', onclick: () => { if (!sources.length) return; snap(); sources = []; pages = []; sel.clear(); render(); } }, 'すべて外す');

  const grid = h('div', { class: 'pages', tabindex: 0 });
  const gridWrap = h('div', { class: 'scroll grow', style: { padding: '6px 4px' } }, grid);
  dropZone(gridWrap, async (f, hd) => add(await filesFromDrop(f, hd, x => /\.pdf$/i.test(x.name))));
  const info = h('span', { class: 'small' });
  const rangeBox = h('input', { type: 'text', placeholder: '例: 1-3,5,8-', style: { width: '130px' }, onkeydown: e => { if (e.key === 'Enter') selRange(); } });

  const tb = (t, title, fn) => h('button', { class: 'btn', title, onclick: fn }, t);
  const toolbar = h('div', { class: 'row' },
    tb('↺', '左に回す', () => rotate(-90)), tb('↻', '右に回す', () => rotate(90)), tb('🗑 外す', '選んだページを外す (Delete)', del),
    tb('↶ 元に戻す', 'Ctrl+Z', undo),
    h('span', { style: { width: '10px' } }),
    tb('全選択', 'Ctrl+A', () => { sel = new Set(pages); render(); }), tb('選択解除', '', () => { sel.clear(); render(); }),
    h('span', { class: 'small' }, 'ページ指定'), rangeBox, tb('選ぶ', '', selRange),
    h('span', { class: 'grow' }), info);

  const nBox = h('input', { type: 'number', value: 1, min: 1, style: { width: '64px' } });
  const bAll = h('button', { class: 'btn p', onclick: () => out('all') }, '1つのPDFとして保存');
  const bSel = h('button', { class: 'btn', onclick: () => out('sel') }, '選んだページだけ保存');
  const bEach = h('button', { class: 'btn', onclick: () => out('each') }, '分けて保存');
  const job = new Job(bAll, bSel, bEach);

  root.append(
    header('PDF 分割・統合', 'PDF を読み込むと全ページが並びます。ドラッグで並べ替え、選んで回転・削除して保存します。'),
    h('div', { class: 'split' },
      card(h('div', { class: 'col', style: { width: '230px', height: '100%' } },
        h('div', { class: 'row' }, h('b', { class: 'grow' }, '読み込んだ PDF'), clearBtn), drop, srcList)),
      h('div', { class: 'card col grow', style: { padding: '10px 12px' } }, toolbar, gridWrap)),
    card(h('div', { class: 'col' },
      h('div', { class: 'row' }, bAll, bSel, h('span', { style: { width: '12px' } }), bEach, nBox, h('span', { class: 'small' }, 'ページずつ（選択中があればその中だけ）'),
        h('span', { class: 'grow' }), saver.el),
      job.el)));

  async function add(files) {
    if (!files?.length) return;
    const lib = await pdfjs().catch(e => { alertBox('PDF の部品を読み込めませんでした', e.message); return null; });
    if (!lib) return;
    snap();
    for (const file of files) {
      try {
        const bytes = new Uint8Array(await file.arrayBuffer());
        const doc = await lib.getDocument({ data: bytes.slice() }).promise;
        const s = { id: ++seq, name: file.name, bytes, doc, n: doc.numPages, color: COLORS[(seq - 1) % COLORS.length] };
        sources.push(s);
        for (let i = 0; i < s.n; i++) pages.push({ src: s, idx: i, rot: 0, k: Math.random() });
      } catch (e) {
        toast(`${file.name} を開けません${e?.name === 'PasswordException' ? '（パスワード付き）' : ''}`, 4000);
      }
    }
    render();
  }

  function snap() { hist.push({ sources: [...sources], pages: pages.map(p => ({ ...p })) }); if (hist.length > 50) hist.shift(); }
  function undo() {
    const s = hist.pop(); if (!s) return toast('元に戻せる操作はありません');
    sources = s.sources; const map = new Map(); pages = s.pages; sel.clear(); render();
  }
  function selected() { return pages.filter(p => sel.has(p)); }
  function rotate(d) { const s = selected(); if (!s.length) return toast('ページを選んでください'); snap(); s.forEach(p => p.rot = ((p.rot + d) % 360 + 360) % 360); render(); }
  function del() {
    const s = selected(); if (!s.length) return toast('ページを選んでください'); snap();
    pages = pages.filter(p => !sel.has(p)); sel.clear();
    sources = sources.filter(x => pages.some(p => p.src === x)); render();
  }
  function selRange() {
    try { const idx = parseRanges(rangeBox.value, pages.length); sel = new Set(idx.map(i => pages[i])); render(); }
    catch (e) { toast(e.message, 3500); }
  }

  function thumb(p) {
    const key = p.src.id + ':' + p.idx;
    if (!thumbs.has(key)) thumbs.set(key, (async () => {
      const pg = await p.src.doc.getPage(p.idx + 1);
      const v1 = pg.getViewport({ scale: 1 });
      const sc = Math.min(208 / v1.width, 276 / v1.height);
      const vp = pg.getViewport({ scale: sc });
      const cv = document.createElement('canvas'); cv.width = Math.ceil(vp.width); cv.height = Math.ceil(vp.height);
      await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
      return cv.toDataURL('image/jpeg', 0.8);
    })());
    return thumbs.get(key);
  }
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target);
    const p = e.target._p, img = e.target.querySelector('img');
    thumb(p).then(u => img.src = u).catch(() => { img.alt = '×'; });
  }), { root: gridWrap, rootMargin: '300px' });

  let dragging = null, marker = h('div', { class: 'marker' }), dropAt = -1;
  function render() {
    srcList.replaceChildren(...sources.map(s => {
      const cnt = pages.filter(p => p.src === s).length;
      return h('div', { class: 'srcc', style: { borderLeftColor: s.color }, title: 'クリックでこの PDF のページを選ぶ', onclick: () => { sel = new Set(pages.filter(p => p.src === s)); render(); } },
        h('div', { class: 'grow' }, h('div', { style: { fontWeight: 700, wordBreak: 'break-all', fontSize: '13px' } }, s.name),
          h('div', { class: 'small' }, `${s.n} ページ` + (cnt !== s.n ? `（使用 ${cnt}）` : ''))),
        h('button', { class: 'btn ghost', title: 'この PDF を外す', style: { padding: '0 6px' }, onclick: e => { e.stopPropagation(); snap(); pages = pages.filter(p => p.src !== s); sources = sources.filter(x => x !== s); sel.clear(); render(); } }, '✕'));
    }));
    if (!pages.length) {
      grid.replaceChildren(h('div', { class: 'empty', style: { width: '100%', whiteSpace: 'pre-line' } }, 'まだページがありません。左に PDF をドロップしてください。\n複数の PDF を入れると、つなげて1つにできます。'));
    } else grid.replaceChildren(...pages.map((p, i) => {
      const img = h('img', { draggable: false, style: { transform: `rotate(${p.rot}deg)`, maxWidth: p.rot % 180 ? '138px' : '104px', maxHeight: p.rot % 180 ? '104px' : '138px' } });
      const el = h('div', { class: 'pg' + (sel.has(p) ? ' sel' : ''), draggable: true },
        h('div', { class: 'paper', style: { borderTopColor: p.src.color } }, img),
        h('div', { class: 'num' }, `${i + 1}` + (sources.length > 1 ? `  (${p.src.name.slice(0, 10)} p${p.idx + 1})` : (p.idx !== i ? `  (元 p${p.idx + 1})` : ''))));
      el._p = p; io.observe(el);
      el.onclick = e => click(p, e);
      el.ondblclick = () => preview(p);
      el.ondragstart = e => { if (!sel.has(p)) { sel = new Set([p]); markSel(); } dragging = selected(); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/x-page', '1'); setTimeout(() => { if (dragging) grid.querySelectorAll('.pg.sel').forEach(x => x.classList.add('drag')); }, 0); };
      el.ondragend = () => { dragging = null; marker.remove(); grid.querySelectorAll('.drag').forEach(x => x.classList.remove('drag')); };
      el.ondragover = e => {
        if (!dragging) return; e.preventDefault(); e.stopPropagation();
        const r = el.getBoundingClientRect(); const after = e.clientX > r.left + r.width / 2;
        dropAt = i + (after ? 1 : 0);
        after ? el.after(marker) : el.before(marker);
      };
      el.ondrop = e => { if (!dragging) return; e.preventDefault(); e.stopPropagation(); doMove(); };
      return el;
    }));
    const s = sel.size;
    info.textContent = pages.length ? `${pages.length} ページ` + (s ? ` ・ ${s} ページ選択中` : '') : '';
  }
  grid.addEventListener('dragover', e => { if (dragging) e.preventDefault(); });
  grid.addEventListener('drop', e => { if (dragging) { e.preventDefault(); if (e.target === grid) dropAt = pages.length; doMove(); } });
  function doMove() {
    const mv = dragging; if (!mv?.length || dropAt < 0) return;
    snap();
    const before = pages.slice(0, dropAt).filter(p => !mv.includes(p));
    const after = pages.slice(dropAt).filter(p => !mv.includes(p));
    pages = [...before, ...mv, ...after]; dragging = null; dropAt = -1; marker.remove(); render();
  }
  function markSel() { grid.querySelectorAll('.pg').forEach(el => el.classList.toggle('sel', sel.has(el._p))); const s = sel.size; info.textContent = `${pages.length} ページ` + (s ? ` ・ ${s} ページ選択中` : ''); }
  function click(p, e) {
    if (e.shiftKey && anchor && pages.includes(anchor)) {
      const a = pages.indexOf(anchor), b = pages.indexOf(p);
      if (!(e.ctrlKey || e.metaKey)) sel.clear();
      for (let i = Math.min(a, b); i <= Math.max(a, b); i++) sel.add(pages[i]);
    } else if (e.ctrlKey || e.metaKey) { sel.has(p) ? sel.delete(p) : sel.add(p); anchor = p; }
    else { sel = new Set([p]); anchor = p; }
    markSel(); grid.focus({ preventScroll: true });
  }
  async function preview(p) {
    const pg = await p.src.doc.getPage(p.idx + 1);
    const v1 = pg.getViewport({ scale: 1, rotation: (pg.rotate + p.rot) % 360 });
    const sc = Math.min((innerWidth * 0.8) / v1.width, (innerHeight * 0.75) / v1.height) * devicePixelRatio;
    const vp = pg.getViewport({ scale: sc, rotation: (pg.rotate + p.rot) % 360 });
    const cv = h('canvas', { width: Math.ceil(vp.width), height: Math.ceil(vp.height), style: { width: vp.width / devicePixelRatio + 'px', display: 'block', boxShadow: '0 1px 4px #0003' } });
    await pg.render({ canvasContext: cv.getContext('2d'), viewport: vp }).promise;
    const box = h('div', { style: { maxHeight: '78vh', overflow: 'auto' } }, cv);
    const m = modal(`${pages.indexOf(p) + 1} ページ目（${p.src.name} の p${p.idx + 1}）`, box, [['閉じる', true, 'p']]);
    const mb = document.querySelector('.modal .box:last-child'); if (mb) mb.style.maxWidth = 'none', mb.style.width = 'auto';
    await m;
  }
  root.addEventListener('keydown', e => {
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName)) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); }
    else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') { e.preventDefault(); sel = new Set(pages); markSel(); }
    else if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); del(); }
  });
  root.tabIndex = -1;

  async function out(mode) {
    if (!pages.length) return toast('先に PDF を読み込んでください');
    let list = mode === 'sel' ? selected() : pages;
    if (mode === 'sel' && !list.length) return toast('保存するページを選んでください');
    if (mode === 'each' && sel.size) list = selected();
    const n = Math.max(1, Math.floor(+nBox.value || 1));
    const base = sources.length === 1 ? stem(sources[0].name) : '結合';
    await job.run(async signal => {
      const { PDFDocument, degrees } = await import('pdf-lib');
      const loaded = new Map();
      const srcDoc = async s => { if (!loaded.has(s)) loaded.set(s, await PDFDocument.load(s.bytes, { ignoreEncryption: true })); return loaded.get(s); };
      const groups = mode === 'each' ? Array.from({ length: Math.ceil(list.length / n) }, (_, g) => list.slice(g * n, g * n + n)) : [list];
      const files = []; let done = 0;
      for (const [gi, grp] of groups.entries()) {
        if (signal.aborted) throw new DOMException('', 'AbortError');
        const doc = await PDFDocument.create();
        for (const p of grp) {
          const sd = await srcDoc(p.src);
          const [cp] = await doc.copyPages(sd, [p.idx]);
          if (p.rot) cp.setRotation(degrees(((cp.getRotation().angle || 0) + p.rot) % 360));
          doc.addPage(cp);
          job.progress(++done / list.length, `${done} / ${list.length} ページ`);
        }
        const bytes = await doc.save();
        let name;
        if (mode === 'all') name = `${base}${sources.length === 1 && pages.length === sources[0].n ? '_保存' : '_編集'}.pdf`;
        else if (mode === 'sel') name = `${base}_抜き出し.pdf`;
        else {
          const first = list.indexOf(grp[0]) + 1, last = list.indexOf(grp[grp.length - 1]) + 1;
          const w = String(list.length).length;
          name = n === 1 ? `${base}_p${String(first).padStart(w, '0')}.pdf` : `${base}_p${String(first).padStart(w, '0')}-${String(last).padStart(w, '0')}.pdf`;
        }
        files.push({ name, blob: new Blob([bytes], { type: 'application/pdf' }) });
      }
      job.progress(-1, '保存しています…');
      return await saver.save(files, `${base}_分割.zip`);
    });
  }
  render();
}
