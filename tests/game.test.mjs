import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { SCENES, PANEL, renderScene } from '../game/src/scene.js';

test('five scenes, exactly nine macro differences each (vector 9,9,9,9,9)', () => {
  assert.equal(SCENES.length, 5);
  assert.deepEqual(SCENES.map((s) => s.diffs.length), [9, 9, 9, 9, 9]);
});

test('every bbox shortest side >= 64 panel units and inside the panel', () => {
  for (const s of SCENES) for (const d of s.diffs) {
    assert.ok(Math.min(d.w, d.h) >= 64, `${s.name}/${d.id} ${d.w}x${d.h}`);
    assert.ok(d.x >= 0 && d.y >= 0 && d.x + d.w <= PANEL.w && d.y + d.h <= PANEL.h,
      `${s.name}/${d.id} escapes panel`);
  }
});

test('difference ids unique per scene, labels present', () => {
  for (const s of SCENES) {
    assert.equal(new Set(s.diffs.map((d) => d.id)).size, 9);
    for (const d of s.diffs) assert.ok(d.label.length > 8);
  }
});

test('variant panel actually differs from original in every scene', () => {
  for (let i = 0; i < 5; i++) assert.notEqual(renderScene(i, false), renderScene(i, true));
});

test('rendering is deterministic byte-for-byte', () => {
  for (let i = 0; i < 5; i++) {
    assert.equal(renderScene(i, false), renderScene(i, false));
    assert.equal(renderScene(i, true), renderScene(i, true));
  }
});

test('game is offline: no external URLs in shipped game files', () => {
  for (const f of ['game/index.html', 'game/src/main.js', 'game/src/scene.js']) {
    const src = readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
    assert.ok(!/https?:\/\//.test(src.replace('http://www.w3.org/2000/svg', '')), f);
  }
});

test('screenshots exist, 3-4 files, each <= 256 KiB', () => {
  const names = ['1-cover.jpg', '2-hint.jpg', '3-wheel.jpg', '4-stage.jpg'];
  for (const n of names) {
    const st = statSync(new URL(`../screenshots/${n}`, import.meta.url));
    assert.ok(st.size > 10000 && st.size <= 262144, `${n} ${st.size}`);
  }
});
