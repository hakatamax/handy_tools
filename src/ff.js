// ffmpeg.wasm の読み込みと実行（初回だけ約 30MB を読み込む）
let ff = null, loading = null, logs = [], onLog = null;
const base = new URL('vendor/', document.baseURI).href;

export async function getFF(onStatus) {
  if (ff) return ff;
  if (!loading) loading = (async () => {
    onStatus?.('動画処理の部品を読み込んでいます…（初回のみ・約30MB）');
    const { FFmpeg } = await import(/* @vite-ignore */ base + 'ffmpeg/index.js');
    const f = new FFmpeg();
    f.on('log', ({ message }) => { logs.push(message); if (logs.length > 4000) logs.splice(0, 2000); onLog?.(message); });
    await f.load({ coreURL: base + 'core/ffmpeg-core.js', wasmURL: base + 'core/ffmpeg-core.wasm' });
    ff = f; return f;
  })().catch(e => { loading = null; throw e; });
  return loading;
}
function reset() { try { ff?.terminate(); } catch { } ff = null; loading = null; }

let seq = 0;
/** 入力ファイルを /inN にマウント（コピーせずに読む）。パスを返す */
export async function mountFile(f, file) {
  const dir = `/in${++seq}`;
  await f.createDir(dir);
  const safe = 'input' + (file.name.match(/\.[A-Za-z0-9]{1,5}$/)?.[0] || '');
  await f.mount('WORKERFS', { files: [new File([file], safe)] }, dir);
  return { path: `${dir}/${safe}`, dir };
}
export async function unmount(f, m) { try { await f.unmount(m.dir); await f.deleteDir(m.dir); } catch { } }

/** ffmpeg 実行。onTime(秒) で進み具合。signal で中止（中止すると部品を読み直す） */
export async function run(args, { onTime, signal } = {}) {
  const f = await getFF();
  logs = [];
  onLog = onTime ? (m => { const x = m.match(/time=\s*(\d+):(\d+):(\d+(?:\.\d+)?)/); if (x) onTime(+x[1] * 3600 + +x[2] * 60 + +x[3]); }) : null;
  let aborted = false;
  const stop = () => { aborted = true; reset(); };
  signal?.addEventListener('abort', stop, { once: true });
  try {
    const code = await f.exec(args);
    if (aborted) throw new DOMException('中止', 'AbortError');
    return { code, log: logs.join('\n') };
  } catch (e) {
    if (aborted || signal?.aborted) throw new DOMException('中止', 'AbortError');
    throw e;
  } finally { onLog = null; signal?.removeEventListener('abort', stop); }
}
export const lastLines = (log, n = 6) => log.split('\n').filter(l => l.trim() && !/^\s*(frame|size)=/.test(l)).slice(-n).join('\n');

/** 長さ・コーデックなど */
export async function probe(file) {
  const f = await getFF();
  const m = await mountFile(f, file);
  try {
    const { log } = await run(['-hide_banner', '-i', m.path]);
    return parseProbe(log);
  } finally { await unmount(f, m); }
}
export function parseProbe(t) {
  const r = { duration: 0, hasVideo: false, hasAudio: false, width: 0, height: 0, fps: 0, vcodec: null, acodec: null };
  let x = t.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/); if (x) r.duration = +x[1] * 3600 + +x[2] * 60 + +x[3];
  x = t.match(/Stream #\d+:\d+.*?: Video: (\w+)[^\n]*?, (\d{2,5})x(\d{2,5})/); if (x) { r.hasVideo = true; r.vcodec = x[1]; r.width = +x[2]; r.height = +x[3]; }
  x = t.match(/Video: [^\n]*?, ([\d.]+) fps/); if (x) r.fps = +x[1];
  x = t.match(/Stream #\d+:\d+.*?: Audio: (\w+)/); if (x) { r.hasAudio = true; r.acodec = x[1]; }
  return r;
}
export async function readOut(f, path, type) {
  const data = await f.readFile(path);
  try { await f.deleteFile(path); } catch { }
  return new Blob([data], { type });
}
