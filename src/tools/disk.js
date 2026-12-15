// ディスク容量（選んだフォルダの中をタイル図で）
import { h, header, card, Job, toast, pickDir, size, hasFS, icon, dropZone } from '../ui.js';

const PAL = ['#3b6fd4', '#e07a1f', '#2a9d8f', '#9b5de5', '#d62e5c', '#6a994e', '#b08900', '#3d5a80', '#c05299', '#4f7cac', '#8d6e63', '#00897b'];

/** 正方形に近いタイルで並べる（squarified treemap） */
export function squarify(items, x, y, w, hh) {
  const out = []; const total = items.reduce((s, i) => s + i.v, 0);
  if (!total || w <= 0 || hh <= 0) return out;
  const sc = w * hh / total; let rest = items.map(i => ({ ...i, a: i.v * sc }));
  const worst = (row, len) => { const s = row.reduce((t, r) => t + r.a, 0); let mx = 0; for (const r of row) { const q = Math.max(len * len * r.a / (s * s), s * s / (len * len * r.a)); mx = Math.max(mx, q); } return mx; };
  while (rest.length) {
    const len = Math.min(w, hh); let row = [rest[0]], i = 1;
    while (i < rest.length && worst([...row, rest[i]], len) <= worst(row, len)) row.push(rest[i++]);
    rest = rest.slice(i);
    const s = row.reduce((t, r) => t + r.a, 0);
    if (w >= hh) { const cw = s / hh; let cy = y; for (const r of row) { const rh = r.a / cw; out.push({ ...r, x, y: cy, w: cw, h: rh }); cy += rh; } x += cw; w -= cw; }
    else { const ch = s / w; let cx = x; for (const r of row) { const rw = r.a / ch; out.push({ ...r, x: cx, y, w: rw, h: ch }); cx += rw; } y += ch; hh -= ch; }
  }
  return out;
}

export default function (root) {
  let top = null, cur = null, path = [];
  const pick = h('button', { class: 'btn p', onclick: async () => { const d = await pickDir('read'); if (d) scan(d); } }, '📁 フォルダを選ぶ');
  const upBtn = h('button', { class: 'btn', onclick: () => { if (path.length > 1) { path.pop(); cur = path[path.length - 1]; render(); } } }, '↑ 上へ');
  const crumbs = h('div', { class: 'crumbs grow' });
  const hover = h('div', { class: 'small', style: { minHeight: '18px' } }, '');
  const tm = h('div', { class: 'tm' });
  const listEl = h('div', { class: 'col scroll', style: { gap: '2px' } });
  const job = new Job(pick);
  const tmWrap = h('div', { class: 'card col grow', style: { minHeight: 0, minWidth: 0 } }, h('div', { class: 'row' }, upBtn, crumbs), tm, hover);
  dropZone(tmWrap, async (_, hd) => { const d = hd.find(x => x.kind === 'directory'); if (!d) return toast('フォルダをドロップしてください'); scan(d); });
  root.append(
    header('ディスク容量', 'どのフォルダが容量を食っているかを、大きさに合わせたタイルで表示します。タイルをクリックすると中に入ります。'),
    card(h('div', { class: 'col' }, h('div', { class: 'row' }, pick,
      h('span', { class: 'small grow' }, 'ブラウザの決まりで C: ドライブ直下・Windows フォルダ・ユーザーフォルダ直下は選べません。ドキュメント・ダウンロード・ピクチャなどを選んでください。')), job.el)),
    hasFS ? '' : h('div', { class: 'notice' }, 'この機能は Chrome か Edge でお使いください。'),
    h('div', { class: 'split' }, tmWrap, h('div', { class: 'card col', style: { width: '300px', flex: 'none', minHeight: 0 } }, h('b', {}, '大きい順'), listEl)));

  async function scan(d) {
    top = { name: d.name, size: 0, files: 0, kids: [], dir: true }; cur = top; path = [top];
    let last = 0, nf = 0;
    await job.run(async signal => {
      async function walk(dh, node) {
        for await (const [name, hd] of dh.entries()) {
          if (signal.aborted) throw new DOMException('', 'AbortError');
          if (hd.kind === 'file') {
            let s = 0; try { s = (await hd.getFile()).size; } catch { }
            node.kids.push({ name, size: s, dir: false }); add(node, s); nf++;
          } else {
            const k = { name, size: 0, files: 0, kids: [], dir: true, parent: node }; node.kids.push(k);
            try { await walk(hd, k); } catch (e) { if (e.name === 'AbortError') throw e; k.err = true; }
          }
          if (performance.now() - last > 400) { last = performance.now(); job.progress(-1, `${nf.toLocaleString()} ファイル ・ ${size(top.size)} を調べました…`); render(); }
        }
      }
      function add(node, s) { for (let n = node; n; n = n.parent) { n.size += s; n.files++; } }
      await walk(d, top);
      render();
      return `${nf.toLocaleString()} ファイル ・ 合計 ${size(top.size)}`;
    });
  }
  function entries(node) {
    const kids = node.kids.filter(k => k.size > 0).sort((a, b) => b.size - a.size);
    const lim = node.size * 0.004; const big = [], small = [];
    for (const k of kids) (k.dir || k.size >= lim ? big : small).push(k);
    let out = big.slice(0, 120); const rest = [...big.slice(120), ...small];
    if (rest.length) out.push({ name: `その他 ${rest.length} 個`, size: rest.reduce((s, k) => s + k.size, 0), dir: false, other: true });
    return out;
  }
  function render() {
    crumbs.replaceChildren(...path.flatMap((n, i) => [i ? h('span', { class: 'small' }, '›') : '', h('button', { onclick: () => { path = path.slice(0, i + 1); cur = n; render(); } }, n.name)]));
    upBtn.disabled = path.length <= 1;
    if (!cur) { tm.replaceChildren(h('div', { class: 'empty', style: { position: 'absolute', inset: 0 } }, '「フォルダを選ぶ」を押すか、ここにフォルダをドロップしてください。')); listEl.replaceChildren(); return; }
    const r = tm.getBoundingClientRect(); const W = r.width, H = r.height;
    const es = entries(cur);
    const rects = squarify(es.map((e, i) => ({ e, v: e.size, i })), 0, 0, W, H);
    tm.replaceChildren(...rects.map(({ e, x, y, w, h: hh, i }) => {
      const col = e.other ? '#8a94a3' : e.dir ? PAL[i % PAL.length] : '#a0aab8';
      const el = h('div', { class: 'r', style: { left: x + 2 + 'px', top: y + 2 + 'px', width: Math.max(0, w - 4) + 'px', height: Math.max(0, hh - 4) + 'px', background: col, padding: w < 60 || hh < 34 ? '0' : '' },
        onmouseenter: () => hover.textContent = `${e.dir ? '📁' : icon(e.name)} ${e.name} ・ ${size(e.size)}（${(e.size / cur.size * 100).toFixed(1)}%）` + (e.dir ? ` ・ ${e.files.toLocaleString()} ファイル` : ''),
        onclick: () => { if (e.dir && e.kids.length) { cur = e; path.push(e); render(); } } });
      if (w > 60 && hh > 34) el.append(h('div', { class: 'n' }, (e.dir ? '' : '') + e.name), h('div', { class: 's' }, size(e.size) + (e.dir ? '' : '')));
      // 中身を少しだけ見せる
      if (e.dir && w > 140 && hh > 110) {
        const inner = squarify(entries(e).slice(0, 12).map(k => ({ k, v: k.size })), 8, 46, w - 20, hh - 56);
        for (const c of inner) if (c.w > 28 && c.h > 16) el.append(h('div', { class: 'c', style: { left: c.x + 2 + 'px', top: c.y + 2 + 'px', width: c.w - 4 + 'px', height: c.h - 4 + 'px' } }, c.w > 50 ? c.k.name : ''));
      }
      return el;
    }));
    listEl.replaceChildren(...es.slice(0, 200).map((e, i) => h('div', { style: { padding: '5px 4px', borderBottom: '1px solid var(--line2)', cursor: e.dir ? 'pointer' : 'default' },
      onclick: () => { if (e.dir && e.kids.length) { cur = e; path.push(e); render(); } } },
      h('div', { class: 'row', style: { flexWrap: 'nowrap', gap: '6px' } }, h('span', { style: { width: '10px', height: '10px', borderRadius: '2px', flex: 'none', background: e.other ? '#8a94a3' : e.dir ? PAL[i % PAL.length] : '#a0aab8' } }),
        h('span', { class: 'grow', style: { overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '13px' } }, (e.dir ? '📁 ' : '') + e.name), h('b', { style: { fontSize: '12px' } }, size(e.size))),
      h('div', { class: 'bar', style: { height: '4px', marginTop: '3px' } }, h('b', { style: { width: (e.size / (es[0]?.size || 1) * 100) + '%' } })))));
    hover.textContent = `${cur.name}: ${size(cur.size)} ・ ${cur.files.toLocaleString()} ファイル`;
  }
  new ResizeObserver(() => cur && render()).observe(tm);
  render();
}
