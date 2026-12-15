// 重複ファイル探し（中身が同じファイルを組ごとに表示）
import { h, header, card, Job, toast, pickDir, ensureWrite, confirm, natural, size, stem, ext, walk, isImage, isVideo, hasFS, icon, dropZone } from '../ui.js';
import { thumbEl } from '../media.js';

const DUPDIR = '_重複';
async function sha(buf) { return new Uint8Array(await crypto.subtle.digest('SHA-256', buf)); }
const hex = u => [...u].map(b => b.toString(16).padStart(2, '0')).join('');

export default function (root) {
  let dir = null, groups = [], shown = 60;
  const dirLbl = h('span', { class: 'small' }, 'まだフォルダを選んでいません');
  const pick = h('button', { class: 'btn p', onclick: async () => { const d = await pickDir('readwrite'); if (d) { dir = d; dirLbl.textContent = `「${d.name}」`; scan(); } } }, '📁 フォルダを選ぶ');
  const sub = h('input', { type: 'checkbox', checked: true });
  const minSz = h('select', {}, h('option', { value: 1 }, 'すべて'), h('option', { value: 10240, selected: true }, '10 KB 以上'), h('option', { value: 102400 }, '100 KB 以上'), h('option', { value: 1048576 }, '1 MB 以上'));
  const kind = h('select', {}, h('option', { value: 'all' }, 'すべてのファイル'), h('option', { value: 'img' }, '写真だけ'), h('option', { value: 'vid' }, '動画だけ'), h('option', { value: 'media' }, '写真と動画'));
  const again = h('button', { class: 'btn', onclick: () => dir ? scan() : toast('先にフォルダを選んでください') }, 'もう一度探す');
  const keepRule = h('select', { onchange: () => { autoPick(); render(); } }, h('option', { value: 'old' }, '一番古いものを残す'), h('option', { value: 'short' }, '浅い場所・短い名前を残す'), h('option', { value: 'new' }, '一番新しいものを残す'));
  const how = h('select', {}, h('option', { value: 'move' }, `「${DUPDIR}」フォルダに移動（あとで確認して消せる・おすすめ）`), h('option', { value: 'del' }, '完全に削除（ごみ箱には入りません）'));
  const go = h('button', { class: 'btn p', onclick: () => exec() }, '実行');
  const job = new Job(pick, again, go);
  const freeLbl = h('b', { style: { fontSize: '16px', color: '#1e7a3c' } });
  const banner = h('div', { class: 'banner', style: { display: 'none' } }, h('span', { style: { fontSize: '22px' } }, '🧹'), h('div', { class: 'col grow', style: { gap: '2px' } }, freeLbl, h('div', { class: 'small' }, '緑の枠＝残す、赤い点線＝消す。クリックで切り替えます。')), how, go);
  const list = h('div', { class: 'scroll grow' });
  const right = h('div', { class: 'col grow', style: { minHeight: 0 } }, banner, list);
  dropZone(list, async (_, hd) => { const d = hd.find(x => x.kind === 'directory'); if (!d) return toast('フォルダをドロップしてください'); if (await ensureWrite(d)) { dir = d; dirLbl.textContent = `「${d.name}」`; scan(); } });
  root.append(
    header('重複ファイル探し', '中身がまったく同じファイル（名前が違っても）を見つけて、組ごとに並べます。'),
    hasFS ? '' : h('div', { class: 'notice' }, 'この機能は Chrome か Edge でお使いください。'),
    card(h('div', { class: 'col' }, h('div', { class: 'row' }, pick, dirLbl, h('span', { class: 'grow' }), again),
      h('div', { class: 'row' }, h('label', { class: 'row small' }, sub, 'サブフォルダも'), h('span', { class: 'lbl' }, '　大きさ'), minSz, h('span', { class: 'lbl' }, '　種類'), kind,
        h('span', { class: 'grow' }), h('span', { class: 'lbl' }, '残し方'), keepRule), job.el)),
    right);

  async function scan() {
    groups = []; shown = 60; render();
    await job.run(async signal => {
      const all = []; const min = +minSz.value, k = kind.value;
      job.progress(-1, 'ファイルを数えています…');
      for await (const e of walk(dir, '', sub.checked, signal)) {
        if (e.path.startsWith(DUPDIR + '/')) continue;
        if (k === 'img' && !isImage(e.name) || k === 'vid' && !isVideo(e.name) || k === 'media' && !isImage(e.name) && !isVideo(e.name)) continue;
        const f = await e.handle.getFile();
        if (f.size < min) continue;
        all.push({ ...e, file: f, size: f.size, mod: f.lastModified });
        if (all.length % 200 === 0) job.progress(-1, `ファイルを数えています… ${all.length}`);
      }
      // 1) 大きさが同じ
      const bySize = new Map(); for (const x of all) { const a = bySize.get(x.size) || []; a.push(x); bySize.set(x.size, a); }
      let cand = [...bySize.values()].filter(a => a.length > 1);
      // 2) 先頭 64KB
      const total = cand.reduce((s, a) => s + a.length, 0); let n = 0;
      const next = [];
      for (const a of cand) {
        const m = new Map();
        for (const x of a) {
          if (signal.aborted) throw new DOMException('', 'AbortError');
          const key = hex(await sha(await x.file.slice(0, 65536).arrayBuffer()));
          (m.get(key) || m.set(key, []).get(key)).push(x);
          job.progress(++n / Math.max(1, total) * 0.2, `中身を比べています…（${all.length} ファイル中 ${total} 候補）`);
        }
        next.push(...[...m.values()].filter(g => g.length > 1));
      }
      // 3) 全体
      const bytes = next.reduce((s, a) => s + a.length * a[0].size, 0); let done = 0;
      const out = [];
      for (const a of next) {
        const m = new Map();
        for (const x of a) {
          let key;
          if (x.size <= 65536) key = 'small';
          else {
            const parts = [];
            for (let p = 0; p < x.size; p += 8 << 20) {
              if (signal.aborted) throw new DOMException('', 'AbortError');
              const b = await x.file.slice(p, p + (8 << 20)).arrayBuffer();
              parts.push(await sha(b)); done += b.byteLength;
              job.progress(0.2 + 0.8 * done / Math.max(1, bytes), `中身を比べています… ${size(done)} / ${size(bytes)}`);
            }
            const cat = new Uint8Array(parts.length * 32); parts.forEach((u, i) => cat.set(u, i * 32));
            key = hex(await sha(cat));
          }
          (m.get(key) || m.set(key, []).get(key)).push(x);
        }
        out.push(...[...m.values()].filter(g => g.length > 1));
      }
      groups = out.map(files => ({ files, size: files[0].size })).sort((a, b) => b.size * (b.files.length - 1) - a.size * (a.files.length - 1));
      autoPick(); render();
      return groups.length ? `${all.length} ファイルを調べて、${groups.length} 組の重複が見つかりました` : `${all.length} ファイルを調べました。重複はありません 🎉`;
    });
  }
  function autoPick() {
    const r = keepRule.value;
    for (const g of groups) {
      const s = [...g.files].sort((a, b) => r === 'old' ? a.mod - b.mod || a.path.length - b.path.length : r === 'new' ? b.mod - a.mod : (a.path.split('/').length - b.path.split('/').length) || a.name.length - b.name.length || natural(a.path, b.path));
      g.files.forEach(f => f.trash = f !== s[0]);
    }
  }
  function render() {
    const tr = groups.flatMap(g => g.files.filter(f => f.trash));
    const free = tr.reduce((s, f) => s + f.size, 0);
    banner.style.display = groups.length ? '' : 'none';
    freeLbl.textContent = `${groups.length} 組 ・ ${tr.length} 個を消すと ${size(free)} 空きます`;
    if (!groups.length) { list.replaceChildren(h('div', { class: 'empty' }, dir ? '' : '「フォルダを選ぶ」を押すか、ここにフォルダをドロップしてください。\n写真フォルダやダウンロードフォルダがおすすめです。')); list.firstChild.style.whiteSpace = 'pre-line'; return; }
    const els = groups.slice(0, shown).map((g, gi) => {
      const fe = g.files.map(f => {
        const el = h('div', { class: 'dfile' + (f.trash ? ' trash' : ''), title: f.path, onclick: () => {
          if (!f.trash && g.files.filter(x => !x.trash).length === 1) { f.trash = true; const o = g.files.find(x => x !== f); o.trash = false; } else f.trash = !f.trash;
          render();
        } },
          (isImage(f.name) || isVideo(f.name)) ? thumbEl(f.file, 198, 120, 300) : h('div', { class: 'thumb', style: { width: '198px', height: '60px', fontSize: '26px' } }, icon(f.name)),
          h('div', { class: 'row', style: { gap: '4px', flexWrap: 'nowrap' } }, h('span', { class: 'tag ' + (f.trash ? 'bad' : 'ok') }, f.trash ? '消す' : '残す'), h('b', { style: { fontSize: '12px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' } }, f.name)),
          h('div', { class: 'p small' }, '‎' + (f.path.includes('/') ? f.path.slice(0, f.path.lastIndexOf('/')) : '（いちばん上）')),
          h('div', { class: 'small' }, new Date(f.mod).toLocaleString('ja-JP', { dateStyle: 'short', timeStyle: 'short' })));
        return el;
      });
      return h('div', { class: 'dgroup' }, h('div', { class: 'row', style: { marginBottom: '8px' } }, h('b', {}, `${gi + 1}. ${g.files.length} 個が同じ中身`), h('span', { class: 'small' }, `各 ${size(g.size)}`)),
        h('div', { class: 'row', style: { alignItems: 'stretch', marginBottom: '8px' } }, ...fe));
    });
    if (groups.length > shown) els.push(h('div', { class: 'row', style: { justifyContent: 'center', padding: '10px' } }, h('button', { class: 'btn', onclick: () => { shown += 60; render(); } }, `続きを表示（残り ${groups.length - shown} 組）`)));
    list.replaceChildren(...els);
  }
  async function mvTo(e, dest) {
    let name = e.name, k = 2;
    while (true) { try { await dest.getFileHandle(name); name = `${stem(e.name)} (${k++})${ext(e.name) ? e.name.slice(e.name.lastIndexOf('.')) : ''}`; } catch { break; } }
    if (e.handle.move) { await e.handle.move(dest, name); return; }
    const nh = await dest.getFileHandle(name, { create: true }); const w = await nh.createWritable(); await w.write(await e.handle.getFile()); await w.close();
    await e.parent.removeEntry(e.name);
  }
  async function exec() {
    const tr = groups.flatMap(g => g.files.filter(f => f.trash));
    if (!tr.length) return toast('消すファイルがありません');
    const del = how.value === 'del';
    if (!await confirm(del ? '完全に削除しますか？' : `「${DUPDIR}」に移動しますか？`,
      del ? `${tr.length} 個のファイル（${size(tr.reduce((s, f) => s + f.size, 0))}）を完全に削除します。\nブラウザからの削除はごみ箱に入らず、元に戻せません。` : `${tr.length} 個のファイルを「${dir.name}/${DUPDIR}」フォルダに移動します。\n中を確かめてから、そのフォルダごと削除してください。`,
      del ? '完全に削除する' : '移動する', del)) return;
    if (!await ensureWrite(dir)) return toast('フォルダへの書き込みが許可されませんでした');
    await job.run(async signal => {
      const dest = del ? null : await dir.getDirectoryHandle(DUPDIR, { create: true });
      let n = 0, ng = 0;
      for (const f of tr) {
        if (signal.aborted) break;
        try { if (del) await f.parent.removeEntry(f.name); else await mvTo(f, dest); f.gone = true; } catch (e) { console.warn(e); ng++; }
        job.progress(++n / tr.length, `${n} / ${tr.length}`);
      }
      groups = groups.map(g => ({ ...g, files: g.files.filter(f => !f.gone) })).filter(g => g.files.length > 1);
      render();
      return `${n - ng} 個を${del ? '削除' : `「${DUPDIR}」に移動`}しました` + (ng ? `（${ng} 個は失敗）` : '');
    });
  }
  render();
}
