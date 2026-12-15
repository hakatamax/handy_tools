// WebM → MP4（H.264 + AAC）
import { h, header, card, Job, Saver, dropZone, filesFromDrop, pickFiles, toast, tfmt, size, stem, seg, isVideo } from '../ui.js';
import { videoFrames } from '../media.js';
import { getFF, mountFile, unmount, run, readOut, lastLines, parseProbe } from '../ff.js';

const Q = [['高画質', 18, '192k', 1.0], ['標準', 21, '128k', 0.6], ['小さめ', 26, '128k', 0.32]];
export default function (root) {
  let items = []; // {file, el, bar, tag, info, dur, w, h, st, out}
  const saver = new Saver();
  const list = h('div', { class: 'col scroll grow', style: { gap: '8px' } });
  const drop = h('div', { class: 'drop', style: { minHeight: '84px' }, onclick: async () => add(await pickFiles('.webm,.mkv,.mov,.avi,.wmv,.flv,.ts,video/*')) },
    h('div', {}, '🔄 WebM（ほかの動画も可）をここにドロップ'), h('div', { class: 'small' }, 'またはクリックして選ぶ・複数まとめて OK'));
  dropZone(drop, async (f, hd) => add(await filesFromDrop(f, hd, x => isVideo(x.name))));
  const est = h('span', { class: 'small' });
  const q = seg(Q.map(x => x[0]), 1, () => refresh());
  const go = h('button', { class: 'btn p big', onclick: () => convert() }, '変換する');
  const clr = h('button', { class: 'btn', onclick: () => { if (job.busy) return; items = []; refresh(); } }, 'リストを空にする');
  const job = new Job(go, clr);
  root.append(
    header('WebM → MP4 変換', 'どのパソコン・スマホでも再生しやすい MP4（H.264 + AAC）に変換します。ブラウザ内で変換するため、時間がかかります（目安: 動画の長さの 1〜3 倍）。'),
    drop,
    h('div', { class: 'card col grow', style: { minHeight: 0 } }, h('div', { class: 'row' }, h('b', { class: 'grow' }, '変換する動画'), clr), list),
    card(h('div', { class: 'col' }, h('div', { class: 'row' }, h('span', { class: 'lbl' }, '画質'), q, est, h('span', { class: 'grow' }), saver.el, go), job.el)));

  async function add(files) {
    for (const f of files || []) {
      if (items.some(x => x.file.name === f.name && x.file.size === f.size)) continue;
      const it = { file: f, st: 'wait', dur: 0 };
      it.bar = h('div', { class: 'bar', style: { width: '100%' } }, h('b'));
      it.tag = h('span', { class: 'tag' }, '待機中');
      it.info = h('div', { class: 'small' }, `${size(f.size)}`);
      it.thumb = h('div', { class: 'thumb', style: { width: '128px', height: '72px', position: 'relative', fontSize: '24px' } }, '🎬');
      it.durTag = h('span', { class: 'timebadge', style: { fontSize: '11px', left: 'auto', right: '4px', bottom: '4px', padding: '1px 5px' } });
      it.act = h('button', { class: 'btn ghost', title: 'リストから外す', onclick: () => { if (it.st === 'run') return; items = items.filter(x => x !== it); refresh(); } }, '✕');
      it.el = h('div', { class: 'fcard' }, it.thumb, h('div', { class: 'col grow', style: { gap: '4px' } },
        h('div', { class: 'row' }, h('b', { class: 'grow', style: { wordBreak: 'break-all' } }, f.name), it.tag), it.info, it.bar), it.act);
      items.push(it);
      // 長さとサムネイル（ブラウザで読める場合）
      const v = h('video', { preload: 'metadata', muted: true, src: URL.createObjectURL(f) });
      v.onloadedmetadata = () => {
        it.dur = isFinite(v.duration) ? v.duration : 0; it.w = v.videoWidth; it.h = v.videoHeight;
        if (!it.dur) { v.currentTime = 1e9; v.ontimeupdate = () => { v.ontimeupdate = null; it.dur = v.duration; describe(it); URL.revokeObjectURL(v.src); }; } else URL.revokeObjectURL(v.src);
        describe(it);
      };
      v.onerror = () => { it.info.textContent = size(f.size) + ' ・ ブラウザでは中身を表示できません（変換はできる場合があります）'; };
      videoFrames(f, d => [isFinite(d) && d > 0 ? Math.min(d * 0.1, 10) : 0.5], 256).then(([u]) => { if (u) { it.thumb.replaceChildren(h('img', { src: u }), it.durTag); } else it.thumb.append(it.durTag); });
    }
    refresh();
  }
  function describe(it) {
    it.durTag.textContent = it.dur ? tfmt(it.dur) : '';
    const parts = [size(it.file.size)]; if (it.dur) parts.unshift(tfmt(it.dur)); if (it.w) parts.push(`${it.w}×${it.h}`);
    if (it.out) parts.push(`→ ${size(it.out.size)}`);
    else if (it.dur && it.w) parts.push(`変換後の目安 約 ${size(estimate(it))}`);
    it.info.textContent = parts.join(' ・ ');
    refreshEst();
  }
  function estimate(it) {
    const px = (it.w || 1280) * (it.h || 720);
    const vbps = px * 30 * 0.1 * Q[q.value][3]; // H.264 のおおよそ
    return Math.round((vbps + parseInt(Q[q.value][2]) * 1000) / 8 * it.dur);
  }
  function refreshEst() {
    const known = items.filter(x => x.dur && x.w && x.st !== 'done');
    est.textContent = known.length ? `合計の目安 約 ${size(known.reduce((s, x) => s + estimate(x), 0))}（内容によって大きく変わります）` : '';
  }
  function refresh() {
    list.replaceChildren(...(items.length ? items.map(x => x.el) : [h('div', { class: 'empty' }, 'まだ動画がありません')]));
    items.forEach(it => describe(it));
    refreshEst();
  }
  function setTag(it, text, cls) { it.tag.textContent = text; it.tag.className = 'tag ' + (cls || ''); }

  async function convert() {
    const todo = items.filter(x => x.st !== 'done');
    if (!todo.length) return toast(items.length ? 'すべて変換済みです' : '動画を追加してください');
    const [, crf, ab] = Q[q.value];
    await job.run(async signal => {
      const ff = await getFF(t => job.progress(-1, t));
      let ok = 0, ng = 0;
      for (const [n, it] of todo.entries()) {
        if (signal.aborted) break;
        it.st = 'run'; setTag(it, '変換中', 'blue');
        const m = await mountFile(ff, it.file);
        const t0 = performance.now();
        try {
          if (!it.dur) { const { log } = await run(['-hide_banner', '-i', m.path]); const p = parseProbe(log); it.dur = p.duration; it.w = p.width; it.h = p.height; describe(it); }
          const op = `/conv${n}.mp4`;
          const { code, log } = await run(['-hide_banner', '-y', '-i', m.path, '-map', '0:v:0?', '-map', '0:a:0?',
            '-c:v', 'libx264', '-preset', 'veryfast', '-crf', String(crf), '-pix_fmt', 'yuv420p', '-vf', 'scale=trunc(iw/2)*2:trunc(ih/2)*2',
            '-c:a', 'aac', '-b:a', ab, '-movflags', '+faststart', op], {
            signal, onTime: t => {
              const f = it.dur ? Math.min(1, t / it.dur) : 0;
              it.bar.firstChild.style.width = f * 100 + '%';
              const el = (performance.now() - t0) / 1000, left = f > 0.02 ? el / f - el : 0;
              setTag(it, `変換中 ${Math.round(f * 100)}%` + (left ? ` ・ 残り約 ${left > 90 ? Math.round(left / 60) + ' 分' : Math.round(left) + ' 秒'}` : ''), 'blue');
              job.progress((n + f) / todo.length, `${n + 1} / ${todo.length} 本目を変換しています…`);
            }
          });
          if (code !== 0) throw new Error(lastLines(log, 4));
          it.out = await readOut(ff, op, 'video/mp4');
          const name = stem(it.file.name) + '.mp4';
          await saver.save([{ name, blob: it.out }], name);
          it.st = 'done'; it.bar.firstChild.style.width = '100%'; setTag(it, '✓ 完了', 'ok'); describe(it); ok++;
        } catch (e) {
          if (e?.name === 'AbortError' || signal.aborted) { it.st = 'wait'; setTag(it, '中止', ''); it.bar.firstChild.style.width = '0'; throw e; }
          it.st = 'err'; setTag(it, '✗ 失敗', 'bad'); it.info.textContent = (e.message || String(e)).split('\n').slice(-2).join(' '); ng++;
        } finally { await unmount(ff, m).catch(() => { }); }
      }
      return `${ok} 本を変換しました` + (ng ? `（${ng} 本は失敗）` : '') + (saver.dir ? '' : '。ダウンロードフォルダを見てください');
    });
  }
  refresh();
}
