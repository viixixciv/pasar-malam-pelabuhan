// Harbour Night Market — game logic.
// Click either panel (or arrow-key crosshair + Enter) on a registered
// difference: a numbered ring lands on both panels and the find is logged by
// name and slip type. After each scene, deduce the trickster from the log:
// their style is the plurality slip type. Modes: Relaxed (count-up) or
// Timed (2:00 countdown per scene, time bonus). Loupe magnifies on hover.
import { SCENES, PANEL, renderScene, suspectsFor } from './scene.js';

const $ = (id) => document.getElementById(id);
const wraps = [$('wrapL'), $('wrapR')];
const crosses = [$('crossL'), $('crossR')];
const loupes = [$('loupeL'), $('loupeR')];
const SLIP_ICON = { vanished: '👻', reshaped: '🔷', count: '🔢', moved: '↔️',
  pattern: '🎨', swapped: '🔀', resized: '↕️', recolored: '🖌️', text: '🔤' };

let scene = 0, found = new Set(), score = 0, streak = 0, bestStreak = 0;
let hints = 3, misses = 0, seconds = 0, timer = null, hintId = null;
let mode = 'relaxed', timeLeft = 120, playing = false, picked = 0;
let loupeOn = false, loupeAt = null;
let cross = { x: PANEL.w / 2, y: PANEL.h / 2, side: 0, on: false };
let audio = null;
let bestScore = 0;
try { bestScore = Number(localStorage.getItem('hnm-best') || 0) || 0; } catch { /* private mode */ }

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

const fmt = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function overlaySvg() {
  const diffs = SCENES[scene].diffs;
  let out = `<svg class="overlay" viewBox="0 0 ${PANEL.w} ${PANEL.h}" preserveAspectRatio="none">`;
  diffs.forEach((d, i) => {
    if (hintId === d.id && !found.has(d.id)) {
      out += `<rect x="${d.x - 24}" y="${d.y - 24}" width="${d.w + 48}" height="${d.h + 48}" rx="32"
        fill="none" stroke="#95d95e" stroke-width="7" stroke-dasharray="16 12"/>`;
    }
    if (!found.has(d.id)) return;
    const cx = d.x + d.w / 2, cy = d.y + d.h / 2;
    const bx = Math.min(PANEL.w - 30, Math.max(30, d.x - 4)), by = Math.max(30, d.y - 4);
    out += `<ellipse cx="${cx}" cy="${cy}" rx="${d.w / 2 + 10}" ry="${d.h / 2 + 10}"
      fill="none" stroke="#ff5964" stroke-width="8"/>
      <ellipse cx="${cx}" cy="${cy}" rx="${d.w / 2 + 10}" ry="${d.h / 2 + 10}"
      fill="none" stroke="#fff" stroke-width="2.5" stroke-dasharray="3 9"/>
      <circle cx="${bx}" cy="${by}" r="23" fill="#ff5964" stroke="#fff" stroke-width="5"/>
      <text x="${bx}" y="${by + 10}" text-anchor="middle" font-family="Trebuchet MS,sans-serif"
        font-size="29" font-weight="900" fill="#fff">${i + 1}</text>`;
  });
  return out + '</svg>';
}

function renderLog() {
  const diffs = SCENES[scene].diffs;
  $('log').innerHTML = '<div class="logTitle">FOUND<br>LOG</div>' + diffs.map((d, i) =>
    found.has(d.id)
      ? `<div class="chip found"><span><b>${i + 1}</b> ${d.short}</span><span class="slip">${SLIP_ICON[d.type]} ${d.type}</span></div>`
      : `<div class="chip"><span><b>${i + 1}</b> ? ? ?</span></div>`).join('');
}

function render(msg) {
  const s = SCENES[scene];
  wraps.forEach((w, side) => {
    w.querySelectorAll(':scope > svg').forEach((n) => n.remove());
    w.insertAdjacentHTML('afterbegin', renderScene(scene, side === 1) + overlaySvg());
  });
  $('sceneLabel').innerHTML =
    `Pasar Malam Pelabuhan · Scene ${scene + 1}/5 · <b>${s.name}</b>`;
  $('leftNum').textContent = s.diffs.length - found.size;
  $('score').textContent = score;
  $('streak').textContent = `×${streak}`;
  $('best').textContent = Math.max(bestScore, score);
  $('timeLabel').textContent = mode === 'timed' ? 'TIME LEFT' : 'TIME';
  $('time').textContent = fmt(mode === 'timed' ? timeLeft : seconds);
  $('timeStat').classList.toggle('warn', mode === 'timed' && timeLeft <= 20 && playing);
  $('dots').textContent = SCENES.map((_, i) => (i < scene ? '●' : i === scene ? '◉' : '○')).join('');
  $('hintBtn').disabled = hints <= 0 || found.size >= s.diffs.length;
  $('hintBtn').textContent = `💡 Hint ×${hints} (−150)`;
  $('loupeBtn').classList.toggle('on', loupeOn);
  if (msg) $('msg').textContent = msg;
  renderLog();
  placeCross();
  placeLoupe();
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

// Loupe: 2x magnified clone of that side's scene, centred on the pointer.
function placeLoupe() {
  loupes.forEach((el, side) => {
    const on = loupeOn && loupeAt && loupeAt.side === side;
    el.style.display = on ? 'block' : 'none';
    if (!on) return;
    const r = wraps[side].getBoundingClientRect();
    const px = (loupeAt.x / PANEL.w) * r.width, py = (loupeAt.y / PANEL.h) * r.height;
    const lx = Math.min(r.width - 196, Math.max(4, px - 95));
    const ly = Math.min(r.height - 196, Math.max(4, py - 95));
    el.style.left = `${lx}px`; el.style.top = `${ly}px`;
    const inner = el.querySelector('.loupeInner');
    inner.innerHTML = renderScene(scene, side === 1);
    const svg = inner.querySelector('svg');
    svg.style.position = 'static';
    svg.style.width = `${r.width * 2}px`; svg.style.height = `${r.height * 2}px`;
    inner.style.left = `${-px - lx}px`;
    inner.style.top = `${-py - ly}px`;
  });
}

function startTimer() {
  if (timer) return;
  timer = setInterval(() => {
    if (!playing) return;
    if (mode === 'timed') {
      timeLeft = Math.max(0, timeLeft - 1);
      if (timeLeft === 0) { render(); return timeUp(); }
    } else seconds++;
    $('time').textContent = fmt(mode === 'timed' ? timeLeft : seconds);
    $('timeStat').classList.toggle('warn', mode === 'timed' && timeLeft <= 20);
  }, 1000);
}

function guess(x, y, side) {
  if (!playing) return;
  startTimer();
  const diffs = SCENES[scene].diffs;
  const hit = diffs.find((d) => !found.has(d.id) &&
    x >= d.x - 16 && x <= d.x + d.w + 16 && y >= d.y - 16 && y <= d.y + d.h + 16);
  if (hit) {
    found.add(hit.id); streak++; bestStreak = Math.max(bestStreak, streak);
    const gain = 100 + Math.min(100, (streak - 1) * 25);
    score += gain; hintId = null; beep(660 + streak * 60);
    if (found.size === diffs.length) { render(); return sceneDone(); }
    render(`Found it! ${hit.label} · +${gain} · streak ×${streak}`);
  } else {
    const already = diffs.some((d) => found.has(d.id) &&
      x >= d.x - 16 && x <= d.x + d.w + 16 && y >= d.y - 16 && y <= d.y + d.h + 16);
    if (already) { render('Already logged — hunt for the others.'); return; }
    misses++; streak = 0; score = Math.max(0, score - 50); beep(170, 0.18, 'square');
    const r = wraps[side].getBoundingClientRect();
    const xEl = document.createElement('div');
    xEl.className = 'missX'; xEl.textContent = '✕ −50';
    xEl.style.left = `${(x / PANEL.w) * r.width}px`;
    xEl.style.top = `${(y / PANEL.h) * r.height}px`;
    wraps[side].appendChild(xEl); setTimeout(() => xEl.remove(), 750);
    wraps[side].classList.remove('shake'); void wraps[side].offsetWidth;
    wraps[side].classList.add('shake');
    render('Miss! −50 and the streak breaks. Compare object by object.');
  }
}

function saveBest() {
  if (score > bestScore) {
    bestScore = score;
    try { localStorage.setItem('hnm-best', String(bestScore)); } catch { /* ignore */ }
  }
}

// Scene complete -> deduction: name the trickster from the found-log styles.
function sceneDone() {
  playing = false;
  beep(880, 0.2); setTimeout(() => beep(1174, 0.28), 140);
  const last = scene === SCENES.length - 1;
  let bonusNote = '';
  if (mode === 'timed' && timeLeft > 0) {
    const bonus = timeLeft * 2; score += bonus;
    bonusNote = ` Time bonus +${bonus}.`;
  }
  saveBest(); render();
  $('ovStars').textContent = misses <= 3 ? '★★★' : misses <= 9 ? '★★☆' : '★☆☆';
  $('ovTitle').textContent = `${SCENES[scene].name} cleared! 🏮`;
  $('ovText').innerHTML =
    `All 9 slips logged. Score <b>${score}</b>, best streak ×${bestStreak}.${bonusNote}<br>` +
    `Now deduce: most slips in your found-log share one style. <b>Who slipped them in?</b> (+150)`;
  const suspects = suspectsFor(scene);
  const box = $('suspects'); box.innerHTML = '';
  suspects.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'ghost';
    b.textContent = `${SLIP_ICON[s.type]} ${s.name}`;
    b.addEventListener('click', () => {
      const right = i === 0;
      [...box.children].forEach((c, j) => {
        c.disabled = true;
        if (j === 0) c.classList.add('right');
        else if (c === b) c.classList.add('wrong');
      });
      if (right) { score += 150; beep(1318, 0.3); }
      saveBest(); render();
      $('ovText').innerHTML = right
        ? `Exactly — <b>${suspects[0].name}</b> left ${suspects[0].n} “${suspects[0].type}” slips. <b>+150</b> · Score <b>${score}</b>.`
        : `Not quite — it was <b>${suspects[0].name}</b> (${suspects[0].n} “${suspects[0].type}” slips in the log). Score <b>${score}</b>.`;
      $('ovBtn').disabled = false;
    });
    box.appendChild(b);
  });
  $('ovBtn').textContent = last ? 'Finish the market →' : 'Next scene →';
  $('ovBtn').disabled = true;
  $('ovBtn').onclick = () => {
    $('overlay').style.display = 'none';
    if (last) showFinal(); else loadScene(scene + 1);
  };
  $('overlay').style.display = 'flex';
}

function showFinal() {
  saveBest();
  $('ovStars').textContent = misses <= 8 ? '★★★' : misses <= 20 ? '★★☆' : '★☆☆';
  $('ovTitle').textContent = 'Market mastered! 🏮';
  $('ovText').innerHTML =
    `Final score <b>${score}</b> · best streak ×${bestStreak} · ${misses} misses` +
    (mode === 'timed' ? ' · Timed mode' : ` · ${fmt(seconds)}`) +
    `<br>Best score ever: <b>${bestScore}</b>. The tricksters salute you.`;
  $('suspects').innerHTML = '';
  $('ovBtn').textContent = 'Play again';
  $('ovBtn').disabled = false;
  $('ovBtn').onclick = () => { $('overlay').style.display = 'none'; showStart(); };
  $('overlay').style.display = 'flex';
  render();
}

function timeUp() {
  playing = false; beep(220, 0.4, 'square');
  $('ovStars').textContent = '⏱';
  $('ovTitle').textContent = "Time's up!";
  $('ovText').innerHTML =
    `${SCENES[scene].diffs.length - found.size} slips still hide in ${SCENES[scene].name}. ` +
    `Score <b>${score}</b>. Retry the scene, or finish it relaxed.`;
  $('suspects').innerHTML = '';
  $('ovBtn').textContent = 'Retry scene (Timed)';
  $('ovBtn').disabled = false;
  $('ovBtn').onclick = () => { $('overlay').style.display = 'none'; loadScene(scene); };
  const relax = document.createElement('button');
  relax.className = 'ghost'; relax.textContent = 'Finish relaxed';
  relax.addEventListener('click', () => {
    mode = 'relaxed'; $('overlay').style.display = 'none';
    playing = true; render('Relaxed now — take your time.');
  });
  $('suspects').appendChild(relax);
  $('overlay').style.display = 'flex';
}

function loadScene(i, keepScore = true) {
  scene = i; found = new Set(); hintId = null; streak = 0;
  timeLeft = 120; playing = true;
  if (!keepScore) { score = 0; hints = 3; misses = 0; seconds = 0; bestStreak = 0; }
  $('overlay').style.display = 'none';
  $('startSheet').style.display = 'none';
  render(`Scene ${i + 1}: ${SCENES[i].name}. Find 9 slips — click either panel.`);
  startTimer();
}

function showStart() {
  playing = false;
  const gal = $('gallery'); gal.innerHTML = '';
  SCENES.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'sceneCard' + (i === picked ? ' sel' : '');
    b.innerHTML = `${renderScene(i, false)}<span>${i + 1}. ${s.name}</span><small>9 slips · trickster ?</small>`;
    b.addEventListener('click', () => { picked = i; showStart(); });
    gal.appendChild(b);
  });
  $('modeRelaxed').className = mode === 'relaxed' ? 'on' : 'ghost';
  $('modeTimed').className = mode === 'timed' ? 'on' : 'ghost';
  $('startBest').textContent = bestScore ? `Best score: ${bestScore}` : '';
  $('startSheet').style.display = 'flex';
}

wraps.forEach((w, side) => {
  w.addEventListener('pointerdown', (e) => {
    const r = w.getBoundingClientRect();
    guess(((e.clientX - r.left) / r.width) * PANEL.w,
          ((e.clientY - r.top) / r.height) * PANEL.h, side);
  });
  w.addEventListener('pointermove', (e) => {
    if (!loupeOn) return;
    const r = w.getBoundingClientRect();
    loupeAt = { side, x: ((e.clientX - r.left) / r.width) * PANEL.w,
                y: ((e.clientY - r.top) / r.height) * PANEL.h };
    placeLoupe();
  });
  w.addEventListener('pointerleave', () => { loupeAt = null; placeLoupe(); });
});

$('hintBtn').addEventListener('click', () => {
  const left = SCENES[scene].diffs.filter((d) => !found.has(d.id));
  if (!left.length || hints <= 0 || !playing) return;
  hints--; score = Math.max(0, score - 150);
  hintId = left[Math.floor(left.length / 2)].id; beep(520);
  render('Hint: the green dashed zone hides one slip. −150');
});
$('loupeBtn').addEventListener('click', () => {
  loupeOn = !loupeOn;
  if (!loupeOn) loupeAt = null;
  render(loupeOn ? 'Loupe on — hover a panel to magnify 2×.' : 'Loupe off.');
});
$('restartBtn').addEventListener('click', () => showStart());
$('modeRelaxed').addEventListener('click', () => { mode = 'relaxed'; showStart(); });
$('modeTimed').addEventListener('click', () => { mode = 'timed'; showStart(); });
$('startBtn').addEventListener('click', () => loadScene(picked, false));

window.addEventListener('keydown', (e) => {
  const step = e.shiftKey ? 56 : 24;
  if (e.key === 'Tab') { cross.side = 1 - cross.side; cross.on = true; e.preventDefault(); }
  else if (e.key === 'ArrowLeft') cross.x = Math.max(20, cross.x - step);
  else if (e.key === 'ArrowRight') cross.x = Math.min(PANEL.w - 20, cross.x + step);
  else if (e.key === 'ArrowUp') cross.y = Math.max(20, cross.y - step);
  else if (e.key === 'ArrowDown') cross.y = Math.min(PANEL.h - 20, cross.y + step);
  else if (e.key === 'Enter' || e.key === ' ') { cross.on = true; guess(cross.x, cross.y, cross.side); e.preventDefault(); return; }
  else if (e.key.toLowerCase() === 'h') { $('hintBtn').click(); return; }
  else if (e.key.toLowerCase() === 'l') { $('loupeBtn').click(); return; }
  else return;
  cross.on = true; e.preventDefault(); placeCross();
});

function fit() {
  const s = Math.min(innerWidth / 1280, innerHeight / 800);
  $('fit').style.transform = `translate(-50%,-50%) scale(${s})`;
}
window.addEventListener('resize', fit); fit();

// Deterministic screenshot states (?shot=cover|loupe|deduction|gallery).
const shot = new URLSearchParams(location.search).get('shot');
if (shot === 'cover') {
  loadScene(1, false); score = 725; streak = 4; bestStreak = 4; seconds = 96; bestScore = 2450;
  ['sign-star', 'balloons', 'umbrella', 'drum'].forEach((id) => found.add(id));
  render('Found it! Bedug drum pattern changed · +175 · streak ×4');
} else if (shot === 'loupe') {
  loadScene(2, false); score = 1125; streak = 3; seconds = 168; hints = 2; bestScore = 2450;
  ['cabin-top', 'target', 'ticket'].forEach((id) => found.add(id));
  hintId = 'hub'; loupeOn = true;
  loupeAt = { side: 1, x: 503, y: 478 };
  render('Loupe on — is that teddy still a teddy? Hint zone marks another slip.');
} else if (shot === 'deduction') {
  loadScene(3, false); score = 1875; streak = 6; bestStreak = 6; seconds = 254; misses = 2; bestScore = 2450;
  SCENES[3].diffs.forEach((d) => found.add(d.id));
  render(); sceneDone();
} else if (shot === 'gallery') {
  loadScene(0, false); playing = false; bestScore = 2450; picked = 1;
  render(); showStart();
} else {
  loadScene(0, false); playing = false; render(); showStart();
}
