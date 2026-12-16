import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import test from 'node:test';
import { SCENES, PANEL, renderScene, suspectsFor } from '../game/src/scene.js';

test('five scenes, exactly nine differences each (vector 9,9,9,9,9)', () => {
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

test('size mix per scene is 3 easy / 4 medium / 2 hard', () => {
  for (const s of SCENES) {
    const tiers = s.diffs.map((d) => {
      const t = Math.min(d.w, d.h);
      return t >= 110 ? 'E' : t >= 84 ? 'M' : 'H';
    }).sort().join('');
    assert.equal(tiers, 'EEEHHMMMM', s.name);
  }
});

test('bbox overlap between any two differences <= 10% of the smaller', () => {
  for (const s of SCENES) {
    for (let a = 0; a < 9; a++) for (let b = a + 1; b < 9; b++) {
      const A = s.diffs[a], B = s.diffs[b];
      const ox = Math.max(0, Math.min(A.x + A.w, B.x + B.w) - Math.max(A.x, B.x));
      const oy = Math.max(0, Math.min(A.y + A.h, B.y + B.h) - Math.max(A.y, B.y));
      assert.ok(ox * oy <= 0.10 * Math.min(A.w * A.h, B.w * B.h),
        `${s.name} ${A.id}/${B.id} overlap ${ox * oy}`);
    }
  }
});

test('difference ids unique per scene, English labels and slip types present', () => {
  const types = new Set();
  for (const s of SCENES) {
    assert.equal(new Set(s.diffs.map((d) => d.id)).size, 9);
    for (const d of s.diffs) {
      assert.ok(d.label.length > 12 && d.short.length > 2, d.id);
      assert.ok(!/\b(hilang|berubah|berkurang|ketemu|perbedaan|lagi)\b/i.test(d.label), d.label);
      types.add(d.type);
    }
  }
  assert.ok(types.size >= 7, `only ${types.size} slip types`);
});

test('no teal formula: at most 5 of 45 differences use teal', () => {
  const teal = SCENES.flatMap((s) => s.diffs).filter((d) => d.hue === 'teal').length;
  assert.ok(teal <= 5, `${teal} teal differences`);
});

test('identical decoration >= 40 elements in both panels of every scene', () => {
  for (let i = 0; i < 5; i++) {
    const a = (renderScene(i, false).match(/class="decor"/g) || []).length;
    const b = (renderScene(i, true).match(/class="decor"/g) || []).length;
    assert.ok(a >= 40, `scene ${i + 1} decor ${a}`);
    assert.equal(a, b, `scene ${i + 1} decor differs between panels`);
  }
});

test('trickster deduction is sound: unique plurality slip type per scene', () => {
  for (let i = 0; i < 5; i++) {
    const suspects = suspectsFor(i);
    assert.equal(suspects.length, 3);
    assert.ok(suspects[0].n > suspects[1].n,
      `scene ${i + 1} plurality not unique: ${JSON.stringify(suspects)}`);
    assert.ok(suspects[0].name.startsWith('The '));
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

test('game is offline and English-first', () => {
  for (const f of ['game/index.html', 'game/src/main.js', 'game/src/scene.js']) {
    const src = readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');
    assert.ok(!/https?:\/\//.test(src.replace('http://www.w3.org/2000/svg', '')), f);
  }
  const html = readFileSync(new URL('../game/index.html', import.meta.url), 'utf8');
  assert.ok(html.includes('Harbour Night Market'));
  assert.ok(html.includes('Pasar Malam Pelabuhan'));
  assert.ok(!/\b(perbedaan lagi|SKOR|WAKTU|Ulang)\b/.test(html));
});

test('screenshots exist, 4 files, each <= 256 KiB', () => {
  const names = ['1-cover.jpg', '2-loupe.jpg', '3-deduction.jpg', '4-gallery.jpg'];
  for (const n of names) {
    const st = statSync(new URL(`../screenshots/${n}`, import.meta.url));
    assert.ok(st.size > 10000 && st.size <= 262144, `${n} ${st.size}`);
  }
});
