// Pasar Malam Pelabuhan — game logic.
// Click either panel (or move the keyboard crosshair with arrows + Enter) on
// a registered difference: a numbered ring lands on both panels. A miss
// costs 50 and breaks the streak; a hint rings one unfound zone for 150.
import { SCENES, PANEL, renderScene } from './scene.js';

const $ = (id) => document.getElementById(id);
const wraps = [$('wrapL'), $('wrapR')];
const crosses = [$('crossL'), $('crossR')];

let scene = 0, found = new Set(), score = 0, streak = 0, best = 0;
let hints = 3, misses = 0, seconds = 0, timer = null, hintId = null;
let cross = { x: PANEL.w / 2, y: PANEL.h / 2, side: 0, on: false };
let audio = null;

function beep(freq, dur = 0.12, type = 'sine') {
  try {
    audio ??= new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0.12, audio.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + dur);
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch { /* sound is optional */ }
}

function overlaySvg() {
  const diffs = SCENES[scene].diffs;
  let out = `<svg class="overlay" viewBox="0 0 ${PANEL.w} ${PANEL.h}" preserveAspectRatio="none">`;
  diffs.forEach((d, i) => {
    if (hintId === d.id && !found.has(d.id)) {
      out += `<rect x="${d.x - 26}" y="${d.y - 26}" width="${d.w + 52}" height="${d.h + 52}" rx="34"
        fill="none" stroke="#3ec1d3" stroke-width="7" stroke-dasharray="16 12"/>`;
    }
    if (!found.has(d.id)) return;
    const cx = d.x + d.w / 2, cy = d.y + d.h / 2;
    const bx = Math.min(PANEL.w - 30, Math.max(30, d.x - 6)), by = Math.max(30, d.y - 6);
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${d.w / 2 + 12}" ry="${d.h / 2 + 12}"
      fill="none" stroke="#ff5964" stroke-width="8"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${d.w / 2 + 12}" ry="${d.h / 2 + 12}"
      fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 9"/>
      <circle cx="${bx}" cy="${by}" r="24" fill="#ff5964" stroke="#fff" stroke-width="5"/>
      <text x="${bx}" y="${by + 10}" text-anchor="middle" font-family="Trebuchet MS,sans-serif"
        font-size="30" font-weight="900" fill="#fff">${i + 1}</text>`;
  });
  return out + '</svg>';
}

function render(msg) {
  const s = SCENES[scene];
  wraps.forEach((w, side) => {
    w.querySelectorAll('svg').forEach((n) => n.remove());
    w.insertAdjacentHTML('afterbegin', renderScene(scene, side === 1) + overlaySvg());
  });
  $('sceneLabel').innerHTML = `Scene ${scene + 1}/5 · <b>${s.name}</b> — ${s.sub}`;
  $('leftNum').textContent = s.diffs.length - found.size;
  $('score').textContent = score;
  $('streak').textContent = `×${streak}`;
  $('time').textContent = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
  $('dots').textContent = SCENES.map((_, i) => (i < scene ? '●' : i === scene ? '◉' : '○')).join('');
  $('hintBtn').disabled = hints <= 0 || found.size >= s.diffs.length;
  $('hintBtn').textContent = `💡 Hint ×${hints} (−150)`;
  if (msg) $('msg').textContent = msg;
  placeCross();
}

function placeCross() {
  crosses.forEach((c, side) => {
    const on = cross.on && cross.side === side;
    c.style.display = on ? 'block' : 'none';
    if (on) {
      const r = wraps[side].getBoundingClientRect();
      c.style.left = `${(cross.x / PANEL.w) * r.width}px`;
      c.style.top = `${(cross.y / PANEL.h) * r.height}px`;
    }
  });
}

function startTimer() {
  if (timer) return;
  timer = setInterval(() => { seconds++; $('time').textContent =
    `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`; }, 1000);
}

function guess(x, y, side) {
  startTimer();
  const diffs = SCENES[scene].diffs;
  const hit = diffs.find((d) => !found.has(d.id) &&
    x >= d.x - 18 && x <= d.x + d.w + 18 && y >= d.y - 18 && y <= d.y + d.h + 18);
  if (hit) {
    found.add(hit.id); streak++; best = Math.max(best, streak);
    const gain = 100 + Math.min(100, (streak - 1) * 25);
    score += gain; hintId = null; beep(660 + streak * 60);
    if (found.size === diffs.length) { render(); return sceneDone(); }
    render(`Ketemu! ${hit.label} · +${gain} · streak ×${streak}`);
  } else {
    const already = diffs.some((d) => found.has(d.id) &&
      x >= d.x - 18 && x <= d.x + d.w + 18 && y >= d.y - 18 && y <= d.y + d.h + 18);
    if (already) { render('Itu sudah ketemu — cari yang lain.'); return; }
    misses++; streak = 0; score = Math.max(0, score - 50); beep(170, 0.18, 'square');
    const r = wraps[side].getBoundingClientRect();
    const xEl = document.createElement('div');
    xEl.className = 'missX'; xEl.textContent = '✕ −50';
    xEl.style.left = `${(x / PANEL.w) * r.width}px`;
    xEl.style.top = `${(y / PANEL.h) * r.height}px`;
    wraps[side].appendChild(xEl); setTimeout(() => xEl.remove(), 750);
    wraps[side].classList.remove('shake'); void wraps[side].offsetWidth;
    wraps[side].classList.add('shake');
    render('Meleset! −50 dan streak putus. Perhatikan objek besar yang berubah.');
  }
}

function sceneDone() {
  beep(880, 0.2); setTimeout(() => beep(1174, 0.28), 140);
  const last = scene === SCENES.length - 1;
  if (last) clearInterval(timer);
  $('ovTitle').textContent = last ? 'Pasar Malam Tuntas! 🏮' : `${SCENES[scene].name} Beres!`;
  $('ovStars').textContent = misses <= 3 ? '★★★' : misses <= 9 ? '★★☆' : '★☆☆';
  $('ovText').textContent = last
    ? `45 perbedaan ditemukan. Skor akhir ${score}, streak terbaik ×${best}, ${misses} kali meleset, waktu ${$('time').textContent}.`
    : `9 perbedaan ketemu. Skor ${score}, streak terbaik ×${best}. Lanjut ke scene berikutnya?`;
  $('ovBtn').textContent = last ? 'Main Lagi' : 'Scene Berikutnya →';
  $('overlay').style.display = 'flex';
}

function loadScene(i, keepScore = true) {
  scene = i; found = new Set(); hintId = null; streak = 0;
  if (!keepScore) { score = 0; hints = 3; misses = 0; seconds = 0; best = 0; }
  $('overlay').style.display = 'none';
  render(`Scene ${i + 1}: ${SCENES[i].name}. Temukan 9 perbedaan besar.`);
}

wraps.forEach((w, side) => w.addEventListener('pointerdown', (e) => {
  const r = w.getBoundingClientRect();
  guess(((e.clientX - r.left) / r.width) * PANEL.w, ((e.clientY - r.top) / r.height) * PANEL.h, side);
}));

$('hintBtn').addEventListener('click', () => {
  const left = SCENES[scene].diffs.filter((d) => !found.has(d.id));
  if (!left.length || hints <= 0) return;
  hints--; score = Math.max(0, score - 150);
  hintId = left[Math.floor(left.length / 2)].id; beep(520);
  render('Hint: zona bergaris biru menyimpan satu perbedaan. −150');
});
$('restartBtn').addEventListener('click', () => loadScene(0, false));
$('ovBtn').addEventListener('click', () =>
  scene === SCENES.length - 1 ? loadScene(0, false) : loadScene(scene + 1));

window.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 56 : 24;
  if (e.key === 'Tab') { cross.side = 1 - cross.side; cross.on = true; e.preventDefault(); }
  else if (e.key === 'ArrowLeft') cross.x = Math.max(20, cross.x - step);
  else if (e.key === 'ArrowRight') cross.x = Math.min(PANEL.w - 20, cross.x + step);
  else if (e.key === 'ArrowUp') cross.y = Math.max(20, cross.y - step);
  else if (e.key === 'ArrowDown') cross.y = Math.min(PANEL.h - 20, cross.y + step);
  else if (e.key === 'Enter' || e.key === ' ') { cross.on = true; guess(cross.x, cross.y, cross.side); e.preventDefault(); return; }
  else if (e.key.toLowerCase() === 'h') { $('hintBtn').click(); return; }
  else return;
  cross.on = true; e.preventDefault(); placeCross();
});

function fit() {
  const s = Math.min(innerWidth / 1280, innerHeight / 800);
  $('fit').style.transform = `translate(-50%,-50%) scale(${s})`;
}
window.addEventListener('resize', fit); fit();

// Deterministic screenshot states (?shot=cover|hint|wheel|stage|done).
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'cover') {
  loadScene(0, false); score = 375; streak = 3; best = 3; seconds = 74;
  ['moon', 'sail', 'crates'].forEach((id) => found.add(id));
  render('Ketemu! Layar pinisi berubah · +150 · streak ×3');
} else if (shot === 'hint') {
  loadScene(1, false); score = 650; streak = 2; seconds = 132; hints = 2;
  ['sign-star', 'balloons', 'drum'].forEach((id) => found.add(id));
  hintId = 'umbrella';
  render('Hint: zona bergaris biru menyimpan satu perbedaan. −150');
} else if (shot === 'wheel') {
  loadScene(2, false); score = 1125; streak = 4; seconds = 205;
  ['cabin-top', 'target', 'ticket'].forEach((id) => found.add(id));
  render('Ketemu! Papan tiket berubah bentuk · +175 · streak ×4');
} else if (shot === 'stage') {
  loadScene(3, false); score = 1575; streak = 5; seconds = 286;
  ['backdrop', 'guitar', 'drums'].forEach((id) => found.add(id));
  render('Ketemu! Drum membesar · +200 · streak ×5');
} else if (shot === 'done') {
  loadScene(4, false); score = 2450; streak = 9; best = 9; seconds = 402; misses = 2;
  SCENES[4].diffs.forEach((d) => found.add(d.id));
  render(); sceneDone();
} else {
  loadScene(0, false);
}
