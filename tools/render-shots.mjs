// Capture the four bounty screenshots from the real game in headless
// Chromium (DevTools protocol over a pipe), 1280x800, hide-scrollbars.
// Run: node tools/render-shots.mjs
import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HOME = homedir();
const repo = join(dirname(fileURLToPath(import.meta.url)), '..');
const profile = join(HOME, 'workspace/browser/pmp-shots-profile');
mkdirSync(profile, { recursive: true });
mkdirSync(join(repo, 'screenshots'), { recursive: true });

const server = spawn('node', ['serve.ts', '--port', '8947'], { cwd: repo, stdio: 'ignore' });
const shim = spawn('python3', ['tools/local-shim.py', join(HOME, 'temporary/proxy-pmp.sock')],
  { cwd: repo, stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 700));

const chrome = spawn('/opt/hatch/bin/hatch-chromium-sandbox', [
  `--hatch-sandbox-proxy=socks5:${join(HOME, 'temporary/proxy-pmp.sock')}`,
  `--user-data-dir=${profile}`,
  '--headless=new', '--disable-gpu', '--no-sandbox', '--disable-dev-shm-usage',
  '--hide-scrollbars', '--force-device-scale-factor=1',
  '--window-size=1280,800', '--allow-file-access-from-files', '--remote-debugging-pipe', 'about:blank',
], { stdio: ['ignore', 'pipe', 'pipe', 'pipe', 'pipe'] });

const writeFd = chrome.stdio[3], readFd = chrome.stdio[4];
let buffer = Buffer.alloc(0), nextId = 1;
const pending = new Map(), waiters = [], problems = [];
readFd.on('data', (chunk) => {
  buffer = Buffer.concat([buffer, chunk]);
  let at;
  while ((at = buffer.indexOf(0)) >= 0) {
    const raw = buffer.subarray(0, at).toString('utf8');
    buffer = buffer.subarray(at + 1);
    if (!raw) continue;
    const msg = JSON.parse(raw);
    if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    else if (msg.method === 'Runtime.exceptionThrown') problems.push(`exception: ${msg.params.exceptionDetails?.exception?.description || ''}`);
    else if (msg.method === 'Log.entryAdded' && msg.params.entry.level === 'error') problems.push(`log: ${msg.params.entry.text}`);
    for (let i = waiters.length - 1; i >= 0; i--) {
      if (waiters[i].method === msg.method && waiters[i].sessionId === msg.sessionId) {
        waiters[i].resolve(msg); waiters.splice(i, 1);
      }
    }
  }
});
const send = (method, params = {}, sessionId = undefined) => {
  const id = nextId++;
  return new Promise((resolve) => {
    pending.set(id, resolve);
    writeFd.write(`${JSON.stringify({ id, method, params, sessionId })}\0`);
  });
};
const waitEvent = (method, sessionId) => new Promise((resolve) => waiters.push({ method, sessionId, resolve }));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const targets = await send('Target.getTargets');
let targetId = targets.result.targetInfos.find((t) => t.type === 'page')?.targetId;
if (!targetId) targetId = (await send('Target.createTarget', { url: 'about:blank' })).result.targetId;
const { sessionId } = (await send('Target.attachToTarget', { targetId, flatten: true })).result;
await send('Page.enable', {}, sessionId);
await send('Runtime.enable', {}, sessionId);
await send('Log.enable', {}, sessionId);
await send('Emulation.setDeviceMetricsOverride',
  { width: 1280, height: 800, deviceScaleFactor: 1, mobile: false }, sessionId);

const shots = [
  ['1-cover.jpg', 'cover'], ['2-loupe.jpg', 'loupe'],
  ['3-deduction.jpg', 'deduction'], ['4-gallery.jpg', 'gallery'],
];
for (const [name, shot] of shots) {
  const loaded = waitEvent('Page.loadEventFired', sessionId);
  await send('Page.navigate', { url: `http://pmp.local:8947/index.html?shot=${shot}` }, sessionId);
  await Promise.race([loaded, sleep(10000)]);
  await sleep(800);
  const info = await send('Runtime.evaluate', {
    expression: "JSON.stringify({w:innerWidth,h:innerHeight,left:document.getElementById('leftNum').textContent,msg:document.getElementById('msg').textContent})",
    returnByValue: true,
  }, sessionId);
  const capture = await send('Page.captureScreenshot',
    { format: 'jpeg', quality: 86, captureBeyondViewport: false }, sessionId);
  const bytes = Buffer.from(capture.result.data, 'base64');
  writeFileSync(join(repo, 'screenshots', name), bytes);
  console.log(name, bytes.length, info.result.result.value);
}
console.log('problems:', problems.length ? problems : 'none');
chrome.kill(); server.kill(); shim.kill();
process.exit(problems.length ? 1 : 0);
