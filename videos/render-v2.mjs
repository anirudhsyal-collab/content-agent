// Render v2 story-cut videos: one headless Chrome, frames via DevTools protocol, MP4 via ffmpeg.
// Usage: node render-v2.mjs [n] [--stills]   (n = video number; --stills writes 4 PNG beats only)
// Each page exposes window.render(t) and declares its duration as const D.
import { spawn } from 'node:child_process';
import { mkdirSync, rmSync, writeFileSync, readdirSync, existsSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { tmpdir } from 'node:os';

const DIR = dirname(fileURLToPath(import.meta.url));
const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const FFMPEG = process.env.FFMPEG || ['/usr/local/bin/ffmpeg', '/opt/homebrew/bin/ffmpeg', '/Applications/UniConverter.app/Contents/MacOS/ffmpeg'].find(existsSync);
const FPS = 30, PORT = 9333;
const only = process.argv.find(a => /^\d+$/.test(a));
const stills = process.argv.includes('--stills');

const profile = mkdtempSync(join(tmpdir(), 'li-v2-'));
const chrome = spawn(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, '--window-size=1080,1350', 'about:blank'], { stdio: 'ignore' });
const wait = ms => new Promise(r => setTimeout(r, ms));

let tabs;
for (let i = 0; i < 50; i++) { try { tabs = await (await fetch(`http://127.0.0.1:${PORT}/json`)).json(); if (tabs.length) break; } catch {} await wait(200); }
const ws = new WebSocket(tabs.find(t => t.type === 'page').webSocketDebuggerUrl);
await new Promise(r => ws.addEventListener('open', r));
let id = 0; const pending = new Map();
ws.addEventListener('message', e => { const m = JSON.parse(e.data); if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id); } });
const cdp = (method, params = {}) => new Promise(r => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })); });
const evaluate = async expr => (await cdp('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result?.result?.value;

await cdp('Emulation.setDeviceMetricsOverride', { width: 1080, height: 1350, deviceScaleFactor: 1, mobile: false });
await cdp('Page.enable');

const files = readdirSync(join(DIR, 'v2')).filter(f => /^video-\d+.*\.html$/.test(f)).sort();
for (const f of files) {
  const n = f.match(/^video-(\d+)/)[1];
  if (only && only !== n) continue;
  const base = f.replace(/\.html$/, '');
  await cdp('Page.navigate', { url: `file://${join(DIR, 'v2', f)}?t=0` });
  await wait(600);
  await evaluate('document.fonts.ready.then(()=>true)');
  const D = await evaluate('D');
  const out = join(DIR, 'frames-v2', base); rmSync(out, { recursive: true, force: true }); mkdirSync(out, { recursive: true });
  const times = stills ? (await evaluate('B')).slice(0, 4).map(b => b + 1.9) : Array.from({ length: Math.round(D * FPS) }, (_, i) => i / FPS);
  console.log(`== ${base}  ${D}s  ${times.length} frames`);
  for (let i = 0; i < times.length; i++) {
    await evaluate(`render(${times[i]})`);
    const { result } = await cdp('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(out, String(i).padStart(4, '0') + '.png'), Buffer.from(result.data, 'base64'));
  }
  if (!stills) {
    mkdirSync(join(DIR, 'mp4-v2'), { recursive: true });
    // custom cover for LinkedIn's thumbnail: the end of beat 1, when its figures are complete
    await evaluate(`render(typeof COVER==='number'?COVER:B[1]-.4)`);
    const cov = await cdp('Page.captureScreenshot', { format: 'png' });
    writeFileSync(join(DIR, 'mp4-v2', base + '-cover.png'), Buffer.from(cov.result.data, 'base64'));
    await new Promise((res, rej) => spawn(FFMPEG, ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(out, '%04d.png'), '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '17', '-movflags', '+faststart', join(DIR, 'mp4-v2', base + '.mp4')], { stdio: 'inherit' }).on('exit', c => c ? rej(new Error('ffmpeg ' + c)) : res()));
    console.log(`   -> mp4-v2/${base}.mp4`);
  }
}
ws.close(); chrome.kill(); await new Promise(r => chrome.on("exit", r)); await wait(300);
try { rmSync(profile, { recursive: true, force: true }); } catch {}
