// 画面の切り替え（#pdf など）
import { h } from './ui.js';
const tools = [
  ['pdf', '📄', 'PDF 分割・統合', () => import('./tools/pdf.js')],
  ['split', '🎬', 'MP4 無劣化分割', () => import('./tools/split.js')],
  ['webm', '🔄', 'WebM → MP4', () => import('./tools/webm.js')],
  ['image', '🖼', '画像の縮小・変換', () => import('./tools/image.js')],
  ['rename', '✏', 'ファイル名一括変更', () => import('./tools/rename.js')],
  ['dup', '🔍', '重複ファイル探し', () => import('./tools/dup.js')],
  ['disk', '💽', 'ディスク容量', () => import('./tools/disk.js')],
];
const side = document.getElementById('side'), main = document.getElementById('main');
const foot = side.querySelector('.foot');
const links = {}, pages = {};
for (const [id, ico, name] of tools) {
  links[id] = h('a', { class: 'nav', href: '#' + id, title: name }, h('i', {}, ico), h('span', {}, name));
  side.insertBefore(links[id], foot);
}
let cur = null;
async function show() {
  const id = (location.hash.slice(1) || 'pdf');
  const t = tools.find(x => x[0] === id) || tools[0];
  for (const k in links) links[k].classList.toggle('on', k === t[0]);
  if (cur) cur.classList.remove('on');
  if (!pages[t[0]]) {
    const el = h('section', { class: 'page', id: 'page-' + t[0] });
    main.append(el); pages[t[0]] = el;
    try { (await t[3]()).default(el); }
    catch (e) { console.error(e); el.append(h('div', { class: 'notice' }, '画面を読み込めませんでした: ' + (e.message || e))); }
  }
  cur = pages[t[0]]; cur.classList.add('on');
  document.title = t[2] + ' - 便利ツール';
  window.dispatchEvent(new CustomEvent('toolshow', { detail: t[0] }));
}
window.addEventListener('hashchange', show);
show();
