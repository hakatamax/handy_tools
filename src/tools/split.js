// MP4 無劣化分割（フィルムストリップで「ここで切る」）
import { h, header, card, Job, Saver, dropZone, filesFromDrop, pickFiles, toast, tfmt, tparse, stem, ext, isVideo } from '../ui.js';
import { videoFrames, mp4Keyframes } from '../media.js';
import { getFF, mountFile, unmount, run, readOut, lastLines } from '../ff.js';

const NFR = 14;
export default function (root) {
  let file = null, url = null, dur = 0, keys = null, cuts = [], off = new Set(), seeking = false;
  const saver = new Saver();
  const video = h('video', { preload: 'auto', playsinline: true, style: { position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'contain', maxWidth: 'none', maxHeight: 'none' } });
  const badge = h('div', { class: 'timebadge' }, '0:00:00.0');
  const empty = h('div', { class: 'drop', style: { position: 'absolute', inset: '0', background: '#f8fafd' }, onclick: async () => load((await pickFiles('video/*,.mp4,.mov,.m4v,.mkv'))[0]) },
    h('div', { style: { fontSize: '34px' } }, '🎬'), h('div', { style: { fontSize: '15px' } }, '動画（MP4 / MOV）をここにドロップ'), h('div', { class: 'small' }, 'またはクリックして選ぶ'));
  const vbox = h('div', { class: 'vbox grow', style: { minHeight: '200px' } }, video, badge, empty);
  dropZone(vbox, async (f, hd) => load((await filesFromDrop(f, hd, x => isVideo(x.name)))[0]));
  video.onclick = () => toggle();

  const film = h('div', { class: 'film' });
  const ov = h('canvas', { class: 'ov', style: { position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', cursor: 'pointer', touchAction: 'none' } });
  const filmWrap = h('div', { style: { position: 'relative' } }, film, ov);
  const parts = h('div', { class: 'parts' });

  const playBtn = h('button', { class: 'btn', style: { width: '74px' }, onclick: () => toggle() }, '▶ 再生');
  const cutBtn = h('button', { class: 'btn p', onclick: () => cut() }, '✂ ここで切る');
  const fileInfo = h('span', { class: 'small' });
  const eqBox = h('input', { type: 'text', value: '10', style: { width: '52px' } });
  const tb = (t, title, fn) => h('button', { class: 'btn', title, onclick: fn }, t);
  const ctrl = h('div', { class: 'row' },
    playBtn, tb('−5秒', '← キー', () => seek(video.currentTime - 5)), tb('+5秒', '→ キー', () => seek(video.currentTime + 5)),
    tb('◀ 前の切れ目', '無劣化で切れる前の位置 ( , キー)', () => stepKey(-1)), tb('次の切れ目 ▶', '無劣化で切れる次の位置 ( . キー)', () => stepKey(1)),
    cutBtn, tb('近くの切れ目を消す', '', removeNear), tb('全部消す', '', () => { cuts = []; off.clear(); update(); }),
    h('span', { class: 'grow' }),
    h('span', { class: 'small' }, '等分割'), eqBox, h('span', { class: 'small' }, '分ごと'), tb('切る', '', equal));
  const help = h('div', { class: 'small' }, h('span', { class: 'kbd' }, 'Space'), ' 再生/停止　', h('span', { class: 'kbd' }, 'S'), ' ここで切る　',
    h('span', { class: 'kbd' }, '←'), h('span', { class: 'kbd' }, '→'), ' 5秒移動　', '・切る位置は再エンコードせずに切れる直前の位置（キーフレーム）に合わせます。下の区間をクリックすると、その区間を書き出さない／書き出すを切り替えます。');

  const expBtn = h('button', { class: 'btn p big', onclick: () => doExport() }, '書き出す');
  const job = new Job(expBtn, cutBtn);
  const sumLbl = h('span', { class: 'small' });
  root.append(
    header('MP4 無劣化分割', '再生しながら「ここで切る」。画質はそのまま（再エンコードなし）で区間ごとに書き出します。', fileInfo),
    h('div', { class: 'card col grow', style: { minHeight: 0 } }, vbox, filmWrap, ctrl, parts, help),
    card(h('div', { class: 'col' }, h('div', { class: 'row' }, expBtn, sumLbl, h('span', { class: 'grow' }), saver.el), job.el)));

  async function load(f) {
    if (!f) return;
    if (!isVideo(f.name)) return toast('動画ファイルを選んでください');
    if (url) URL.revokeObjectURL(url);
    file = f; cuts = []; off.clear(); keys = null; url = URL.createObjectURL(f);
    video.src = url; empty.style.display = 'none';
    film.replaceChildren(...Array.from({ length: NFR }, () => h('div', { class: 'fr' })));
    fileInfo.textContent = `${f.name}（${(f.size / 1048576).toFixed(1)} MB）`;
    await new Promise(r => { video.onloadedmetadata = r; video.onerror = r; });
    dur = video.duration || 0;
    if (!dur || !isFinite(dur) || !video.videoWidth) {
      toast('このブラウザでは再生できない形式です（プレビューなしで切れ目だけ指定できます）', 5000);
    }
    update();
    // フィルム
    const step = dur / NFR;
    videoFrames(f, Array.from({ length: NFR }, (_, i) => Math.min(dur - 0.1, step * i + step / 2)), 200).then(us => {
      if (file !== f) return;
      us.forEach((u, i) => film.children[i]?.replaceChildren(h('img', { src: u })));
    });
    // キーフレーム
    keys = await mp4Keyframes(f);
    if (!keys && file === f) {
      job.progress(-1, '切れる位置を調べています…');
      try {
        const ff = await getFF(t => job.say(t)); const m = await mountFile(ff, f);
        try {
          const { log } = await run(['-hide_banner', '-skip_frame', 'nokey', '-i', m.path, '-map', '0:v:0', '-vf', 'showinfo', '-f', 'null', '-']);
          keys = [...log.matchAll(/pts_time:\s*([\d.]+)/g)].map(x => +x[1]).sort((a, b) => a - b);
          if (!keys.length) keys = null; else if (keys[0] > 0.05) keys.unshift(0);
        } finally { await unmount(ff, m); }
        job.say('');
      } catch (e) { console.warn(e); job.say('切れる位置を調べられませんでした。指定した時刻のまま切ります。'); }
    }
    update();
  }
  function snap(t) {
    if (!keys) return t;
    let lo = 0, hi = keys.length - 1, r = 0;
    while (lo <= hi) { const m = (lo + hi) >> 1; if (keys[m] <= t + 0.001) { r = m; lo = m + 1; } else hi = m - 1; }
    return keys[r];
  }
  function seek(t) { if (!file) return; video.currentTime = Math.max(0, Math.min(dur, t)); draw(); }
  function toggle() { if (!file) return; video.paused ? video.play() : video.pause(); }
  video.onplay = () => playBtn.textContent = '⏸ 停止';
  video.onpause = () => playBtn.textContent = '▶ 再生';
  function stepKey(d) {
    if (!file) return; const t = video.currentTime;
    if (!keys) return seek(t + d * 2);
    video.pause();
    const k = d > 0 ? keys.find(x => x > t + 0.05) : [...keys].reverse().find(x => x < t - 0.05);
    if (k != null) seek(k);
  }
  function cut() {
    if (!file) return toast('先に動画を読み込んでください');
    const t = snap(video.currentTime);
    if (t < 0.3 || t > dur - 0.3) return toast(keys ? 'この位置の直前に切れる場所がありません（少し後ろで試してください）' : '先頭や末尾では切れません');
    if (cuts.some(c => Math.abs(c - t) < 0.05)) return toast(`${tfmt(t, true)} はもう切れ目です`);
    cuts.push(t); cuts.sort((a, b) => a - b);
    // 切った区間の on/off を引き継ぐ
    off = new Set(); update();
    if (Math.abs(t - video.currentTime) > 0.2) toast(`切れる位置 ${tfmt(t, true)} で切りました（${(video.currentTime - t).toFixed(1)} 秒前）`, 3200);
  }
  function removeNear() {
    if (!cuts.length) return;
    const t = video.currentTime; let bi = 0;
    cuts.forEach((c, i) => { if (Math.abs(c - t) < Math.abs(cuts[bi] - t)) bi = i; });
    cuts.splice(bi, 1); off.clear(); update();
  }
  function equal() {
    if (!file) return toast('先に動画を読み込んでください');
    const m = tparse(eqBox.value); const step = (m || 0) * 60;
    if (!(step > 0)) return toast('分を数字で入れてください');
    cuts = []; for (let t = step; t < dur - 1; t += step) { const s = snap(t); if (s > 0.3 && !cuts.some(c => Math.abs(c - s) < 0.05)) cuts.push(s); }
    off.clear(); update();
    toast(`${cuts.length + 1} 区間に分けました`);
  }
  function segs() { const b = [0, ...cuts, dur]; return b.slice(0, -1).map((a, i) => [a, b[i + 1]]); }

  function update() {
    const ss = segs();
    parts.replaceChildren(...(file ? ss.map(([a, b], i) => {
      const el = h('div', { class: 'part' + (off.has(i) ? ' off' : ''), style: { flex: `${Math.max(b - a, dur * 0.025)} 1 0` }, title: `${tfmt(a, true)} 〜 ${tfmt(b, true)}（クリックで書き出す／書き出さない）`,
        onclick: () => { off.has(i) ? off.delete(i) : off.add(i); update(); }, ondblclick: () => seek(a) },
        h('input', { type: 'checkbox', checked: !off.has(i), style: { pointerEvents: 'none' } }), h('span', {}, `${i + 1}  ${tfmt(a)}–${tfmt(b)}`));
      return el;
    }) : []));
    const keep = ss.filter((_, i) => !off.has(i));
    sumLbl.textContent = file ? `${keep.length} 本を書き出し（合計 ${tfmt(keep.reduce((s, [a, b]) => s + b - a, 0))}）` + (keys ? '' : '・切れる位置の情報なし') : '';
    draw();
  }
  function draw() {
    const r = ov.getBoundingClientRect(); const W = Math.max(1, Math.round(r.width * devicePixelRatio)), H = Math.max(1, Math.round(r.height * devicePixelRatio));
    if (ov.width !== W || ov.height !== H) { ov.width = W; ov.height = H; }
    const g = ov.getContext('2d'); g.clearRect(0, 0, W, H);
    badge.textContent = `${tfmt(video.currentTime, true)} / ${tfmt(dur)}`;
    if (!file || !dur) return;
    const x = t => t / dur * W, d = devicePixelRatio;
    // 書き出さない区間を暗く
    segs().forEach(([a, b], i) => { if (off.has(i)) { g.fillStyle = '#ffffffb0'; g.fillRect(x(a), 0, x(b) - x(a), H); } });
    // キーフレームの目盛り
    if (keys && keys.length < W / 3) { g.fillStyle = '#ffffffcc'; for (const k of keys) g.fillRect(x(k) - d / 2, H - 6 * d, d, 6 * d); }
    // 切れ目
    for (const c of cuts) {
      g.fillStyle = '#e03131'; g.fillRect(x(c) - 1.5 * d, -2, 3 * d, H + 4);
      g.beginPath(); g.arc(x(c), 0, 7 * d, 0, Math.PI); g.fill();
      g.fillStyle = '#fff'; g.font = `${9 * d}px sans-serif`; g.textAlign = 'center'; g.fillText('✂', x(c), 6 * d);
    }
    // 再生位置
    const p = x(video.currentTime);
    g.fillStyle = '#1e6fd9'; g.fillRect(p - 1 * d, 0, 2 * d, H);
    g.beginPath(); g.moveTo(p - 6 * d, 0); g.lineTo(p + 6 * d, 0); g.lineTo(p, 8 * d); g.fill();
  }
  video.ontimeupdate = draw;
  (function loop() { if (!video.paused) draw(); requestAnimationFrame(loop); })();
  new ResizeObserver(draw).observe(ov);
  let dragSeek = false;
  const seekAt = e => { const r = ov.getBoundingClientRect(); seek((e.clientX - r.left) / r.width * dur); };
  ov.onpointerdown = e => { if (!file) return; dragSeek = true; ov.setPointerCapture(e.pointerId); seekAt(e); };
  ov.onpointermove = e => { if (dragSeek) seekAt(e); };
  ov.onpointerup = () => dragSeek = false;

  window.addEventListener('keydown', e => {
    if (!root.classList.contains('on') || !file || document.querySelector('.modal')) return;
    if (/INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) && document.activeElement.type !== 'checkbox') return;
    const k = e.key.toLowerCase();
    if (k === ' ') { e.preventDefault(); toggle(); }
    else if (k === 's') { e.preventDefault(); cut(); }
    else if (k === 'arrowleft') { e.preventDefault(); seek(video.currentTime - 5); }
    else if (k === 'arrowright') { e.preventDefault(); seek(video.currentTime + 5); }
    else if (k === ',') stepKey(-1); else if (k === '.') stepKey(1);
  });

  async function doExport() {
    if (!file) return toast('先に動画を読み込んでください');
    const ss = segs().map((s, i) => [...s, i]).filter(s => !off.has(s[2]));
    if (!ss.length) return toast('書き出す区間がありません');
    if (!cuts.length) return toast('「ここで切る」で切れ目を入れてください');
    video.pause();
    const e = ext(file.name), oe = ['.mp4', '.mov', '.m4v', '.mkv'].includes(e) ? e : '.mp4';
    const mime = oe === '.mov' ? 'video/quicktime' : oe === '.mkv' ? 'video/x-matroska' : 'video/mp4';
    await job.run(async signal => {
      const ff = await getFF(t => job.progress(-1, t));
      const total = ss.reduce((s, [a, b]) => s + b - a, 0); let doneT = 0;
      const outs = [];
      const w = Math.max(2, String(segs().length).length);
      for (const [n, [a, b, i]] of ss.entries()) {
        const m = await mountFile(ff, file);
        const name = `${stem(file.name)}_${String(i + 1).padStart(w, '0')}${oe}`;
        const op = '/out' + oe;
        try {
          job.progress(doneT / total, `${n + 1} / ${ss.length} 本目を書き出しています…`);
          const args = ['-hide_banner', '-y', '-ss', a.toFixed(3), '-i', m.path, '-t', (b - a).toFixed(3), '-map', '0:v?', '-map', '0:a?', '-c', 'copy', '-avoid_negative_ts', 'make_zero'];
          if (oe !== '.mkv') args.push('-movflags', '+faststart');
          args.push(op);
          const { code, log } = await run(args, { signal, onTime: t => job.progress((doneT + Math.min(t, b - a)) / total) });
          if (code !== 0) throw new Error(`${n + 1} 本目の書き出しに失敗しました。\n${lastLines(log)}`);
          outs.push({ name, blob: await readOut(ff, op, mime) });
        } finally { await unmount(ff, m); }
        doneT += b - a;
        if (signal.aborted) throw new DOMException('', 'AbortError');
      }
      job.progress(-1, '保存しています…');
      return await saver.save(outs, `${stem(file.name)}_分割.zip`);
    });
  }
  update();
}
