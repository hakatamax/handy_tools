// ファイル名一括変更（プリセット＋ライブ一覧）
import { h, header, card, Job, toast, seg, pickDir, ensureWrite, confirm, natural, stem, ext, isImage, isVideo, alertBox, hasFS, dropZone } from '../ui.js';
import { exifDate, mp4Date } from '../media.js';

const PRESETS = [
  ['日付_連番', '{日付}_{連番}'],
  ['日付_時刻', '{日付}_{時刻}'],
  ['フォルダ名_連番', '{フォルダ名}_{連番}'],
  ['元の名前_連番', '{元の名前}_{連番}'],
];
const DF = [['20241224', 'YYYYMMDD'], ['2024-12-24', 'YYYY-MM-DD'], ['2024_12_24', 'YYYY_MM_DD'], ['241224', 'YYMMDD']];
const p2 = n => String(n).padStart(2, '0');
function fmtDate(d, f) { const Y = d.getFullYear(); return f.replace('YYYY', Y).replace('YY', String(Y).slice(2)).replace('MM', p2(d.getMonth() + 1)).replace('DD', p2(d.getDate())); }
const fmtTime = d => p2(d.getHours()) + p2(d.getMinutes()) + p2(d.getSeconds());
const BAD = /[\\/:*?"<>|]/;

export default function (root) {
  let dir = null, files = [], plan = [], undoList = null, preset = 0;
  const dirLbl = h('span', { class: 'small' }, 'まだフォルダを選んでいません');
  const pick = h('button', { class: 'btn p', onclick: async () => { const d = await pickDir('readwrite'); if (d) load(d); } }, '📁 フォルダを選ぶ');

  const mode = seg(['付け直す', '置き換え', '前後に追加'], 0, () => { show(); upd(); });
  const pEls = PRESETS.map((p, i) => h('div', { class: 'preset', onclick: () => { preset = i; tpl.value = p[1]; markP(); upd(); } }, h('b', {}, p[0]), h('div', { class: 'small mono ex' })));
  const tpl = h('input', { type: 'text', value: PRESETS[0][1], class: 'grow mono', oninput: () => { preset = PRESETS.findIndex(p => p[1] === tpl.value); markP(); upd(); } });
  const chips = ['{日付}', '{時刻}', '{連番}', '{元の名前}', '{フォルダ名}'].map(t => h('button', { class: 'btn', style: { padding: '3px 8px', fontSize: '12px' }, onclick: () => { const s = tpl.selectionStart ?? tpl.value.length; tpl.value = tpl.value.slice(0, s) + t + tpl.value.slice(tpl.selectionEnd ?? s); tpl.focus(); tpl.oninput(); } }, t));
  const df = h('select', { onchange: () => upd() }, ...DF.map(([l, v]) => h('option', { value: v }, l)));
  const start = h('input', { type: 'number', value: 1, min: 0, style: { width: '70px' }, oninput: () => upd() });
  const digits = h('select', { onchange: () => upd() }, ...[1, 2, 3, 4, 5].map(n => h('option', { value: n, selected: n === 3 }, `${n} 桁`)));
  const order = h('select', { onchange: () => upd() }, h('option', { value: 'date' }, '撮影日時の順'), h('option', { value: 'name' }, '今の名前の順'), h('option', { value: 'mod' }, '更新日時の順'));
  const useShot = h('input', { type: 'checkbox', checked: true, onchange: () => upd() });
  const resetDay = h('input', { type: 'checkbox', onchange: () => upd() });
  const secNew = h('div', { class: 'col' },
    h('div', { class: 'grid', style: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' } }, ...pEls),
    h('div', { class: 'lbl' }, '名前のルール（自由に変えられます）'), h('div', { class: 'row' }, tpl), h('div', { class: 'row', style: { gap: '4px' } }, ...chips),
    h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '70px' } }, '日付の形'), df),
    h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '70px' } }, '連番'), start, h('span', { class: 'small' }, 'から'), digits),
    h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '70px' } }, '番号の順'), order),
    h('label', { class: 'row small' }, useShot, '日付は撮影日時を使う（なければ更新日時）'),
    h('label', { class: 'row small' }, resetDay, '連番を日付ごとに 1 から振り直す'));
  const find = h('input', { type: 'text', class: 'grow', oninput: () => upd() }), repl = h('input', { type: 'text', class: 'grow', oninput: () => upd() });
  const secRep = h('div', { class: 'col' }, h('div', { class: 'lbl' }, '探す文字'), find, h('div', { class: 'lbl' }, '置き換える文字（空なら消す）'), repl);
  const pre = h('input', { type: 'text', class: 'grow', oninput: () => upd() }), post = h('input', { type: 'text', class: 'grow', oninput: () => upd() });
  const secAdd = h('div', { class: 'col' }, h('div', { class: 'lbl' }, '前に付ける'), pre, h('div', { class: 'lbl' }, '後ろに付ける（拡張子の前）'), post, h('div', { class: 'small' }, '{日付} {連番} なども使えます'));
  const filt = h('select', { onchange: () => upd() }, h('option', { value: 'all' }, 'すべてのファイル'), h('option', { value: 'img' }, '写真だけ'), h('option', { value: 'vid' }, '動画だけ'), h('option', { value: 'media' }, '写真と動画'));
  const lower = h('input', { type: 'checkbox', onchange: () => upd() });

  const tbody = h('tbody');
  const table = h('table', { class: 'rtable' }, h('colgroup', {}, h('col', { style: { width: '44%' } }), h('col', { style: { width: '34px' } }), h('col', {}), h('col', { style: { width: '110px' } })),
    h('thead', {}, h('tr', {}, h('th', {}, '今の名前'), h('th', {}, ''), h('th', {}, '新しい名前'), h('th', {}, ''))), tbody);
  const sum = h('span', { class: 'small' });
  const go = h('button', { class: 'btn p big', onclick: () => exec() }, '名前を変更する');
  const undoBtn = h('button', { class: 'btn', disabled: true, onclick: () => undo() }, '↶ 元に戻す');
  const job = new Job(go, undoBtn, pick);

  const left = h('div', { class: 'card col scroll', style: { width: '340px', flex: 'none' } },
    mode, secNew, secRep, secAdd,
    h('div', { style: { borderTop: '1px solid var(--line)', margin: '4px 0' } }),
    h('div', { class: 'row' }, h('span', { class: 'lbl', style: { width: '70px' } }, '対象'), filt),
    h('label', { class: 'row small' }, lower, '拡張子を小文字にそろえる（.JPG → .jpg）'));
  const tableWrap = h('div', { class: 'scroll grow' }, table);
  const right = h('div', { class: 'card col grow', style: { minHeight: 0 } }, h('div', { class: 'row' }, pick, dirLbl), tableWrap);
  dropZone(right, async (_, hd) => { const d = hd.find(x => x.kind === 'directory'); if (!d) return toast('フォルダをドロップしてください'); if (await ensureWrite(d)) load(d); });
  root.append(
    header('ファイル名一括変更', 'フォルダの中のファイル名を、ルールに沿ってまとめて変えます。右の一覧で結果を確かめてから実行できます。'),
    hasFS ? '' : h('div', { class: 'notice' }, 'この機能は Chrome か Edge でお使いください（このブラウザはフォルダの書き換えに対応していません）。'),
    h('div', { class: 'split' }, left, right),
    card(h('div', { class: 'col' }, h('div', { class: 'row' }, go, undoBtn, sum), job.el)));

  function show() { secNew.style.display = mode.value === 0 ? '' : 'none'; secRep.style.display = mode.value === 1 ? '' : 'none'; secAdd.style.display = mode.value === 2 ? '' : 'none'; }
  function markP() { pEls.forEach((e, i) => e.classList.toggle('on', i === preset)); }

  async function load(d) {
    if (d !== dir) { undoList = null; undoBtn.disabled = true; }
    dir = d; files = [];
    dirLbl.textContent = `「${d.name}」を読み込んでいます…`;
    try {
      for await (const [name, hd] of d.entries()) if (hd.kind === 'file') { const f = await hd.getFile(); files.push({ name, handle: hd, file: f, mod: new Date(f.lastModified), shot: undefined }); }
    } catch (e) { return alertBox('読み込めませんでした', e.message); }
    files.sort((a, b) => natural(a.name, b.name));
    dirLbl.textContent = `「${d.name}」 ・ ${files.length} ファイル`;
    upd();
    // 撮影日時を順に読む
    let n = 0;
    for (const f of files) {
      if (dir !== d) return;
      f.shot = /\.jpe?g$/i.test(f.name) ? await exifDate(f.file) : /\.(mp4|mov|m4v)$/i.test(f.name) ? await mp4Date(f.file) : null;
      if (++n % 25 === 0) upd();
    }
    upd();
  }
  const pass = f => { const v = filt.value; return v === 'all' || (v === 'img' && isImage(f.name)) || (v === 'vid' && isVideo(f.name)) || (v === 'media' && (isImage(f.name) || isVideo(f.name))); };
  const dateOf = f => (useShot.checked && f.shot) || f.mod;

  function build() {
    const tg = files.filter(pass);
    if (mode.value === 0 || mode.value === 2) {
      if (order.value === 'date') tg.sort((a, b) => dateOf(a) - dateOf(b) || natural(a.name, b.name));
      else if (order.value === 'mod') tg.sort((a, b) => a.mod - b.mod || natural(a.name, b.name));
    }
    const w = +digits.value, st = Math.max(0, Math.floor(+start.value || 0));
    const fill = (t, f, i, perDay) => t.replace(/\{日付\}/g, fmtDate(dateOf(f), df.value)).replace(/\{時刻\}/g, fmtTime(dateOf(f)))
      .replace(/\{連番\}/g, String((perDay ?? i) + st).padStart(w, '0')).replace(/\{元の名前\}/g, stem(f.name)).replace(/\{フォルダ名\}/g, dir?.name || '');
    const dayCount = new Map();
    const out = tg.map((f, i) => {
      let e = ext(f.name) ? f.name.slice(f.name.lastIndexOf('.')) : ''; if (lower.checked) e = e.toLowerCase();
      let k = null;
      if (resetDay.checked) { const key = fmtDate(dateOf(f), 'YYYYMMDD'); k = dayCount.get(key) || 0; dayCount.set(key, k + 1); }
      let nn;
      if (mode.value === 0) nn = fill(tpl.value, f, i, k) + e;
      else if (mode.value === 1) nn = find.value ? stem(f.name).split(find.value).join(repl.value) + e : stem(f.name) + e;
      else nn = fill(pre.value, f, i, k) + stem(f.name) + fill(post.value, f, i, k) + e;
      return { f, from: f.name, to: nn.trim(), st: '' };
    });
    // 同じ名前の重複・残るファイルとの衝突
    const changing = new Set(out.filter(x => x.to !== x.from).map(x => x.from.toLowerCase()));
    const stay = new Set(files.map(f => f.name.toLowerCase()).filter(n => !changing.has(n)));
    const used = new Set();
    for (const x of out) {
      if (!x.to || x.to === e0(x.to) || BAD.test(x.to)) { x.st = 'bad'; x.msg = !x.to || x.to === e0(x.to) ? '名前が空です' : '使えない文字 \\ / : * ? " < > |'; continue; }
      if (x.to === x.from) { x.st = 'same'; used.add(x.to.toLowerCase()); continue; }
      let n = x.to, k = 2;
      while (used.has(n.toLowerCase()) || (stay.has(n.toLowerCase()) && n.toLowerCase() !== x.from.toLowerCase())) n = `${stem(x.to)} (${k++})${ext(x.to) ? x.to.slice(x.to.lastIndexOf('.')) : ''}`;
      if (n !== x.to) { x.st = 'warn'; x.msg = '同じ名前があるので (2) などを付けます'; x.to = n; }
      used.add(n.toLowerCase());
    }
    return out;
  }
  function e0(n) { return n.slice(n.lastIndexOf('.')).length === n.length ? n : null; }
  function upd() {
    // プリセットの例
    const sample = files.find(pass) || { name: 'IMG_1234.jpg', mod: new Date(2024, 11, 24, 10, 30), shot: null };
    pEls.forEach((el, i) => { el.querySelector('.ex').textContent = PRESETS[i][1].replace('{日付}', fmtDate(dateOf(sample), df.value)).replace('{時刻}', fmtTime(dateOf(sample))).replace('{連番}', String(+start.value || 0).padStart(+digits.value, '0')).replace('{元の名前}', stem(sample.name)).replace('{フォルダ名}', dir?.name || 'フォルダ') + (ext(sample.name) || ''); });
    if (!dir) { tbody.replaceChildren(h('tr', {}, h('td', { colspan: 4, class: 'empty', style: { whiteSpace: 'normal' } }, hasFS ? '「フォルダを選ぶ」を押すか、ここにフォルダをドロップしてください。' : 'Chrome か Edge で開いてください。'))); sum.textContent = ''; return; }
    plan = build();
    const ch = plan.filter(x => x.st !== 'same' && x.st !== 'bad');
    const rows = plan.slice(0, 2000).map(x => h('tr', { class: x.st === 'warn' ? 'warn' : x.st === 'bad' ? 'bad' : '' },
      h('td', { title: x.from }, x.from), h('td', { style: { color: '#9aa4b2', textAlign: 'center', padding: 0, textOverflow: 'clip' } }, '→'),
      h('td', { title: x.to, style: { fontWeight: x.st === 'same' ? 400 : 700, color: x.st === 'same' ? 'var(--muted)' : '' } }, x.st === 'bad' ? '—' : x.to),
      h('td', {}, x.st === 'same' ? h('span', { class: 'small' }, '変更なし') : x.st === 'warn' ? h('span', { class: 'tag warn', title: x.msg }, '同名に (2)') : x.st === 'bad' ? h('span', { class: 'tag bad', title: x.msg }, x.msg.slice(0, 8)) : x.done ? h('span', { class: 'tag ok' }, '✓') : '')));
    if (plan.length > 2000) rows.push(h('tr', {}, h('td', { colspan: 4, class: 'small' }, `ほか ${plan.length - 2000} 件`)));
    if (!plan.length) rows.push(h('tr', {}, h('td', { colspan: 4, class: 'empty' }, '対象のファイルがありません')));
    tbody.replaceChildren(...rows);
    sum.textContent = `${plan.length} ファイル中 ${ch.length} ファイルの名前が変わります` + (plan.some(x => x.st === 'bad') ? '（赤い行は変えられません）' : '');
  }

  async function mv(handle, parent, name) {
    if (handle.move) { await handle.move(name); return handle; }
    const f = await handle.getFile();
    const nh = await parent.getFileHandle(name, { create: true });
    const w = await nh.createWritable(); await w.write(f); await w.close();
    await parent.removeEntry(handle.name);
    return nh;
  }
  async function apply(list, label) {
    // list: [{handle, to}] 2 段階で（入れ替えにも対応）
    const tmp = [];
    for (const [i, x] of list.entries()) { job.progress(i / list.length / 2, label); x.handle = await mv(x.handle, dir, `~rn${Date.now() % 100000}_${i}${ext(x.to)}`); tmp.push(x); }
    for (const [i, x] of tmp.entries()) { job.progress(0.5 + i / list.length / 2, label); x.handle = await mv(x.handle, dir, x.to); }
  }
  async function exec() {
    if (!dir) return toast('先にフォルダを選んでください');
    const ch = plan.filter(x => x.st !== 'same' && x.st !== 'bad');
    if (!ch.length) return toast('名前が変わるファイルがありません');
    if (!await confirm('名前を変更しますか？', `「${dir.name}」の ${ch.length} ファイルの名前を変えます。\n（このあと「元に戻す」で戻せます。画面を閉じると戻せなくなります）`, '変更する')) return;
    if (!await ensureWrite(dir)) return toast('フォルダへの書き込みが許可されませんでした');
    const ok = await job.run(async () => {
      const list = ch.map(x => ({ handle: x.f.handle, to: x.to, from: x.from }));
      try { await apply(list, '名前を変えています…'); }
      catch (e) { throw new Error('途中で失敗しました: ' + e.message + '\n一部のファイルは「~rn」で始まる仮の名前のままかもしれません。'); }
      undoList = list.map(x => ({ handle: x.handle, to: x.from }));
      return `${list.length} ファイルの名前を変えました`;
    }, false);
    undoBtn.disabled = !undoList;
    if (ok) await load(dir).then(() => { undoBtn.disabled = !undoList; });
  }
  async function undo() {
    if (!undoList) return;
    const list = undoList;
    const ok = await job.run(async () => { await apply(list, '元に戻しています…'); undoList = null; return `${list.length} ファイルを元の名前に戻しました`; }, false);
    const keep = undoList; await load(dir); undoList = keep; undoBtn.disabled = !undoList;
  }
  show(); markP(); upd();
}
