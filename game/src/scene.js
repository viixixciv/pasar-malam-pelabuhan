// Harbour Night Market (Pasar Malam Pelabuhan) — five hand-built SVG scenes.
// Each scene registers exactly 9 differences with a slip type, a size tier
// (3 easy / 4 medium / 2 hard by shortest bbox side) and an English label.
// Identical decoration (>=40 elements, class "decor") fills three layers in
// both panels; only the registered objects change between panels.
export const PANEL = { w: 620, h: 680 };

const D = (id, x, y, w, h, label, short, type, hue) =>
  ({ id, x, y, w, h, label, short, type, hue });

export const SCENES = [
  {
    name: 'Lantern Dock', sub: 'Dermaga Lampion · pinisi at anchor',
    diffs: [
      D('moon', 500, 20, 110, 110, 'Crescent moon became a full moon', 'Moon', 'reshaped', 'gold'),
      D('gulls', 48, 56, 180, 84, 'One gull left the flock', 'Gulls', 'count', 'white'),
      D('flag', 340, 88, 96, 72, 'Mast flag changed shape', 'Flag', 'reshaped', 'magenta'),
      D('big-lantern', 216, 128, 92, 118, 'The giant red lantern vanished', 'Giant lantern', 'vanished', 'red'),
      D('sail', 336, 214, 132, 164, 'Triangular sail became a square sail', 'Sail', 'reshaped', 'cream'),
      D('crates', 36, 452, 150, 130, 'Top crate left the stack', 'Crates', 'count', 'amber'),
      D('boat-lamp', 214, 500, 84, 96, 'Round boat lamp swapped for a square one', 'Boat lamp', 'swapped', 'violet'),
      D('barrel', 492, 496, 84, 112, 'Dock barrel vanished', 'Barrel', 'vanished', 'brown'),
      D('buoy', 306, 566, 72, 84, 'Buoy drifted and turned triangular', 'Buoy', 'moved', 'coral'),
    ],
  },
  {
    name: 'Market Gate', sub: 'Gerbang Pasar · the festival entrance',
    diffs: [
      D('sign-star', 252, 36, 116, 116, 'Gate star became a ringed orb', 'Gate star', 'reshaped', 'violet'),
      D('banner-l', 52, 156, 84, 150, 'Left banner pattern changed', 'Left banner', 'pattern', 'lime'),
      D('banner-r', 484, 156, 84, 150, 'Right banner vanished', 'Right banner', 'vanished', 'gold'),
      D('balloons', 150, 296, 110, 110, 'One balloon popped away', 'Balloons', 'count', 'magenta'),
      D('awning', 36, 430, 190, 72, 'Stall awning lost its stripes', 'Awning', 'pattern', 'red'),
      D('umbrella', 404, 350, 180, 110, 'Stall umbrella changed shape', 'Umbrella', 'reshaped', 'orange'),
      D('cart-wheel', 262, 512, 104, 104, 'Cart wheel grew larger', 'Cart wheel', 'resized', 'gold'),
      D('cat', 460, 540, 104, 80, 'The harbour cat vanished', 'Cat', 'vanished', 'ink'),
      D('drum', 140, 528, 92, 92, 'Bedug drum pattern changed', 'Bedug drum', 'pattern', 'violet'),
    ],
  },
  {
    name: 'Games Row', sub: 'Lapak Permainan · ferris wheel & prizes',
    diffs: [
      D('cabin-top', 252, 20, 116, 116, 'Top cabin turned round', 'Top cabin', 'reshaped', 'magenta'),
      D('hub', 262, 190, 96, 96, 'Wheel hub star became a ring', 'Hub', 'reshaped', 'lime'),
      D('cabin-left', 84, 190, 96, 96, 'Left cabin vanished', 'Left cabin', 'vanished', 'gold'),
      D('balloon-bunch', 452, 104, 124, 140, 'One balloon left the bunch', 'Balloons', 'count', 'violet'),
      D('target', 52, 398, 132, 132, 'Target rings changed pattern', 'Target', 'pattern', 'orange'),
      D('prize', 451, 416, 104, 124, 'Teddy prize swapped for a rocket', 'Prize', 'swapped', 'silver'),
      D('roof', 400, 316, 190, 72, 'Prize-stall roof changed shape', 'Stall roof', 'reshaped', 'lime'),
      D('ticket', 244, 478, 132, 84, 'Ticket sign changed shape and word', 'Ticket sign', 'text', 'magenta'),
      D('bulb-row', 196, 566, 228, 72, 'Three festoon bulbs went missing', 'Festoon bulbs', 'count', 'gold'),
    ],
  },
  {
    name: 'Harbour Stage', sub: 'Panggung Musik · the orchestra plays',
    diffs: [
      D('beam', 196, 36, 228, 150, 'Spotlight swung to the other side', 'Spotlight', 'moved', 'gold'),
      D('backdrop', 246, 194, 128, 128, 'Backdrop moon swapped for a star', 'Backdrop', 'swapped', 'gold'),
      D('curtain-l', 24, 120, 96, 260, 'Left curtain fell straight', 'Left curtain', 'moved', 'crimson'),
      D('curtain-r', 500, 120, 96, 260, 'Right curtain changed colour', 'Right curtain', 'recolored', 'gold'),
      D('guitar', 132, 392, 124, 140, 'Guitar changed shape', 'Guitar', 'reshaped', 'violet'),
      D('drums', 384, 416, 148, 108, 'Bass drum grew larger', 'Drums', 'resized', 'coral'),
      D('speaker', 28, 448, 84, 132, 'Left speaker vanished', 'Speaker', 'vanished', 'ink'),
      D('mic', 292, 368, 72, 164, 'Microphone slid sideways', 'Microphone', 'moved', 'silver'),
      D('note-banner', 190, 566, 240, 72, 'Stage banner words changed', 'Banner', 'text', 'cream'),
    ],
  },
  {
    name: 'Lighthouse Point', sub: 'Mercusuar · midnight at the pier end',
    diffs: [
      D('flag', 96, 24, 104, 72, 'Lighthouse flag changed shape', 'Flag', 'reshaped', 'magenta'),
      D('beam', 224, 52, 300, 96, 'Lighthouse beam went dark', 'Beam', 'vanished', 'gold'),
      D('lamp-room', 104, 104, 116, 96, 'Lamp room window changed shape', 'Lamp room', 'reshaped', 'orange'),
      D('stars', 360, 160, 200, 84, 'One star left the cluster', 'Stars', 'count', 'white'),
      D('stripe', 96, 248, 128, 116, 'Lighthouse band pattern changed', 'Stripe', 'pattern', 'violet'),
      D('sailboat', 404, 252, 164, 140, 'Sailboat sail was swapped', 'Sailboat', 'swapped', 'magenta'),
      D('lamp-post', 292, 392, 72, 156, 'Pier lamp post vanished', 'Lamp post', 'vanished', 'gold'),
      D('tent', 392, 428, 168, 128, 'Beach tent vanished', 'Tent', 'vanished', 'orange'),
      D('rock', 232, 548, 150, 84, 'Rock spots changed pattern', 'Rock', 'pattern', 'slate'),
    ],
  },
];

export const TRICKSTERS = {
  vanished: 'The Vanisher', reshaped: 'The Reshaper', count: 'The Counter',
  moved: 'The Shifter', pattern: 'The Patterner', swapped: 'The Swapper',
  resized: 'The Stretcher', recolored: 'The Dyer', text: 'The Wordsmith',
};

// The trickster's slip style is the plurality type in the registry, so the
// player can deduce it from the found-log. Suspects: top three styles.
export function suspectsFor(sceneIndex) {
  const counts = {};
  for (const d of SCENES[sceneIndex].diffs) counts[d.type] = (counts[d.type] || 0) + 1;
  const ranked = Object.entries(counts).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  return ranked.slice(0, 3).map(([type, n]) => ({ type, n, name: TRICKSTERS[type] }));
}

// ---------- shared drawing helpers ----------
const rng = (seed) => { let s = seed; return () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648; };

const lantern = (x, y, r, c1, c2, square = false) => square
  ? `<g><rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="8" fill="${c1}" stroke="${c2}" stroke-width="5"/><rect x="${x - r * 0.45}" y="${y - r - 12}" width="${r * 0.9}" height="14" fill="#3a2410"/><path d="M${x} ${y + r} v24" stroke="${c2}" stroke-width="6"/></g>`
  : `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.18}" fill="${c1}" stroke="${c2}" stroke-width="5"/><path d="M${x - r} ${y} Q${x} ${y + r * 0.5} ${x + r} ${y} M${x} ${y - r * 1.18} V${y + r * 1.18}" stroke="${c2}" stroke-width="3" fill="none" opacity=".6"/><rect x="${x - r * 0.4}" y="${y - r * 1.18 - 12}" width="${r * 0.8}" height="14" fill="#3a2410"/><path d="M${x} ${y + r * 1.18} v24" stroke="${c2}" stroke-width="6"/></g>`;

const stringLights = (y, sag, n, cols, skip = new Set()) => {
  let out = `<path class="decor" d="M-10 ${y} Q310 ${y + sag * 2} 630 ${y}" stroke="#1c1030" stroke-width="5" fill="none"/>`;
  for (let i = 0; i < n; i++) {
    if (skip.has(i)) continue;
    const t = (i + 0.5) / n, x = -10 + 640 * t;
    const yy = y + 4 * sag * t * (1 - t) + 16;
    out += `<g>${lantern(x, yy, 15, cols[i % cols.length], '#5b2a12')}</g>`;
  }
  return out;
};

// Whole person: legs, torso, arms, head, hat — never a floating head.
const person = (x, y, s, shirt, hat = '#ffd23f') => `<g class="decor">
  <path d="M${x - 9 * s} ${y} l3 ${-34 * s} h12 l3 34Z" fill="#241239"/>
  <path d="M${x - 14 * s} ${y - 30 * s} q14 ${-8 * s} 28 0 l4 ${-40 * s} q-18 ${-10 * s} -36 0Z" fill="${shirt}"/>
  <path d="M${x - 15 * s} ${y - 64 * s} l-12 ${26 * s} M${x + 15 * s} ${y - 64 * s} l12 ${26 * s}" stroke="${shirt}" stroke-width="${9 * s}" stroke-linecap="round"/>
  <circle cx="${x}" cy="${y - 84 * s}" r="${13 * s}" fill="#e8b08a"/>
  <path d="M${x - 16 * s} ${y - 90 * s} q16 ${-14 * s} 32 0 l2 ${6 * s} h-36Z" fill="${hat}"/></g>`;

const cat = (x, y, s = 1) => `<g>
  <path d="M${x + 34 * s} ${y - 6 * s} q44 ${-4 * s} 40 ${-44 * s}" stroke="#160b2e" stroke-width="${13 * s}" fill="none" stroke-linecap="round"/>
  <ellipse cx="${x}" cy="${y - 26 * s}" rx="${40 * s}" ry="${30 * s}" fill="#160b2e"/>
  <circle cx="${x - 30 * s}" cy="${y - 58 * s}" r="${24 * s}" fill="#160b2e"/>
  <path d="M${x - 50 * s} ${y - 72 * s} l4 ${-22 * s} l16 ${14 * s}Z M${x - 26 * s} ${y - 80 * s} l14 ${-18 * s} l8 ${20 * s}Z" fill="#160b2e"/>
  <circle cx="${x - 38 * s}" cy="${y - 60 * s}" r="${4 * s}" fill="#ffd23f"/><circle cx="${x - 22 * s}" cy="${y - 60 * s}" r="${4 * s}" fill="#ffd23f"/>
  <path d="M${x - 14 * s} ${y - 44 * s} q10 ${16 * s} 4 ${40 * s} M${x + 8 * s} ${y - 48 * s} q12 ${18 * s} 6 ${44 * s}" stroke="#3b2a5e" stroke-width="${6 * s}" fill="none"/>
  <ellipse cx="${x - 30 * s}" cy="${y - 2 * s}" rx="${16 * s}" ry="${7 * s}" fill="#160b2e"/></g>`;

const bedug = (x, y, face, rope) => `<g>
  <path d="M${x - 34} ${y + 34} l-12 30 M${x + 34} ${y + 34} l12 30 M${x - 40} ${y + 64} h80" stroke="#3a2410" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="${x}" cy="${y}" rx="46" ry="44" fill="${face}" stroke="#2e1a08" stroke-width="6"/>
  <ellipse cx="${x}" cy="${y}" rx="30" ry="28" fill="#fff3d6"/>
  <path d="M${x - 44} ${y - 18} q44 20 88 0 M${x - 44} ${y + 18} q44 -20 88 0" stroke="${rope}" stroke-width="7" fill="none"/>
  <circle cx="${x}" cy="${y}" r="9" fill="${rope}"/></g>`;

const teddy = (x, y) => `<g fill="#c98a45" stroke="#5b3418" stroke-width="6">
  <circle cx="${x - 32}" cy="${y - 52}" r="17"/><circle cx="${x + 32}" cy="${y - 52}" r="17"/>
  <circle cx="${x - 32}" cy="${y - 52}" r="8" fill="#f4d7ae"/><circle cx="${x + 32}" cy="${y - 52}" r="8" fill="#f4d7ae"/>
  <ellipse cx="${x - 44}" cy="${y + 6}" rx="15" ry="30" transform="rotate(24 ${x - 44} ${y + 6})"/>
  <ellipse cx="${x + 44}" cy="${y + 6}" rx="15" ry="30" transform="rotate(-24 ${x + 44} ${y + 6})"/>
  <ellipse cx="${x}" cy="${y + 22}" rx="40" ry="44"/><ellipse cx="${x}" cy="${y + 28}" rx="24" ry="28" fill="#f4d7ae"/>
  <circle cx="${x}" cy="${y - 30}" r="34"/></g>
  <ellipse cx="${x}" cy="${y - 18}" rx="16" ry="12" fill="#f4d7ae"/>
  <circle cx="${x - 12}" cy="${y - 38}" r="5" fill="#241239"/><circle cx="${x + 12}" cy="${y - 38}" r="5" fill="#241239"/>
  <ellipse cx="${x}" cy="${y - 24}" rx="7" ry="5" fill="#5b3418"/>
  <ellipse cx="${x - 34}" cy="${y + 62}" rx="17" ry="12" fill="#c98a45" stroke="#5b3418" stroke-width="5"/>
  <ellipse cx="${x + 34}" cy="${y + 62}" rx="17" ry="12" fill="#c98a45" stroke="#5b3418" stroke-width="5"/>`;

const crate = (x, y, w, c = '#a9713a') =>
  `<g class="decor"><rect x="${x}" y="${y}" width="${w}" height="${w}" fill="${c}" stroke="#2e1a08" stroke-width="5"/><path d="M${x} ${y} l${w} ${w} M${x + w} ${y} l${-w} ${w}" stroke="#6e451c" stroke-width="4"/></g>`;
const jar = (x, y, c) =>
  `<g class="decor"><path d="M${x - 13} ${y} q-6 -30 6 -40 h14 q12 10 6 40Z" fill="${c}" stroke="#241239" stroke-width="4"/><rect x="${x - 8}" y="${y - 48}" width="16" height="9" fill="#3a2410"/></g>`;
const plant = (x, y) =>
  `<g class="decor"><path d="M${x} ${y} q-26 -34 -34 -58 M${x} ${y} q0 -40 8 -66 M${x} ${y} q26 -30 38 -50" stroke="#2e7d4f" stroke-width="8" fill="none" stroke-linecap="round"/><path d="M${x - 18} ${y} h36 l-6 26 h-24Z" fill="#b3541e"/></g>`;
const reflections = (seed, y0, n = 14) => {
  const r = rng(seed); let out = '';
  for (let i = 0; i < n; i++) {
    const x = 20 + r() * 560, y = y0 + r() * 90, w = 18 + r() * 42;
    out += `<path class="decor" d="M${x.toFixed(0)} ${y.toFixed(0)} h${w.toFixed(0)}" stroke="#ffe9a8" stroke-width="4" stroke-linecap="round" opacity="${(0.25 + r() * 0.5).toFixed(2)}"/>`;
  }
  return out;
};

// Layer 1 (back): stars, distant skyline, corner bunting — identical panels.
function backDecor(seed, skyline = true) {
  const r = rng(seed); let out = '';
  for (let i = 0; i < 34; i++) {
    const x = 12 + r() * 596, y = 10 + r() * 290, rad = 1.4 + r() * 2.4;
    out += `<circle class="decor" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${rad.toFixed(1)}" fill="#fff7d6" opacity="${(0.35 + r() * 0.6).toFixed(2)}"/>`;
  }
  if (skyline) {
    let x = -6;
    while (x < 620) {
      const w = 34 + r() * 46, h = 40 + r() * 80;
      out += `<rect class="decor" x="${x.toFixed(0)}" y="${(452 - h).toFixed(0)}" width="${w.toFixed(0)}" height="${h.toFixed(0)}" fill="#140830" opacity=".55"/>`;
      for (let k = 0; k < 3; k++)
        out += `<rect class="decor" x="${(x + 6 + r() * (w - 14)).toFixed(0)}" y="${(462 - h + r() * (h - 22)).toFixed(0)}" width="6" height="8" fill="#ffd23f" opacity=".8"/>`;
      x += w + 4;
    }
  }
  const cols = ['#ff5964', '#ffd23f', '#95d95e', '#c084fc', '#ff9f1c'];
  for (const [x0, x1] of [[-6, 196], [424, 626]]) {
    out += `<path class="decor" d="M${x0} 6 Q${(x0 + x1) / 2} 52 ${x1} 6" stroke="#1c1030" stroke-width="4" fill="none"/>`;
    for (let i = 0; i < 7; i++) {
      const t = (i + 0.5) / 7, x = x0 + (x1 - x0) * t, y = 6 + 92 * t * (1 - t);
      out += `<path class="decor" d="M${x - 11} ${y} h22 l-11 24Z" fill="${cols[i % 5]}"/>`;
    }
  }
  return out;
}

// Layer 3 (front): ground speckle, lantern glow, corner crowd silhouettes.
function frontDecor(seed) {
  const r = rng(seed + 99); let out = '';
  for (let i = 0; i < 18; i++) {
    const x = 14 + r() * 592, y = 650 + r() * 24;
    out += `<ellipse class="decor" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(6 + r() * 14).toFixed(0)}" ry="3" fill="#ffffff" opacity="${(0.08 + r() * 0.14).toFixed(2)}"/>`;
  }
  for (const x of [38, 96, 524, 582])
    out += `<g class="decor"><circle cx="${x}" cy="664" r="17" fill="#0d0522"/><path d="M${x - 24} 680 q24 -22 48 0Z" fill="#0d0522"/></g>`;
  return out;
}

const waves = (y, c = '#123a6e') =>
  `<path d="M0 ${y} q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V680 H0 Z" fill="${c}"/>`;

// ---------- scenes (layer 2, mid): fn(variant) ----------
function sceneDock(v) {
  return `
  ${v
    ? `<circle cx="555" cy="75" r="48" fill="#ffeeb0" stroke="#e8b93e" stroke-width="6"/><circle cx="538" cy="60" r="9" fill="#f2d98c"/><circle cx="570" cy="92" r="7" fill="#f2d98c"/>`
    : `<path d="M580 32 a50 50 0 1 0 22 86 a40 40 0 1 1 -22 -86Z" fill="#ffeeb0" stroke="#e8b93e" stroke-width="5"/>`}
  <g stroke="#dfe9ff" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M70 104 q18 -18 36 0 q18 -18 36 0"/><path d="M146 76 q16 -16 32 0 q16 -16 32 0"/>
    ${v ? '' : '<path d="M92 140 q14 -14 28 0 q14 -14 28 0"/>'}
  </g>
  ${stringLights(118, 30, 7, ['#ff5964', '#ffd23f', '#95d95e', '#ff9f1c'])}
  ${v ? '' : lantern(262, 182, 34, '#ff5964', '#7c1d2e')}
  <g>
    <path d="M300 470 L560 470 L520 540 L340 540Z" fill="#5b3418" stroke="#2e1a08" stroke-width="6"/>
    <path d="M300 470 q130 -34 260 0 l-14 26 q-116 -28 -232 0Z" fill="#8a5a2b"/>
    <path d="M330 500 h200 M344 522 h172" stroke="#3a2410" stroke-width="5" opacity=".6"/>
    <rect x="426" y="96" width="12" height="380" fill="#3a2410"/>
    <rect x="330" y="206" width="10" height="270" fill="#3a2410"/>
    ${v
      ? `<path d="M342 222 h118 v150 h-118Z" fill="#f4ead5" stroke="#8a5a2b" stroke-width="6"/><path d="M342 272 h118 M342 322 h118" stroke="#c0392b" stroke-width="16"/>`
      : `<path d="M342 222 L468 372 L342 372Z" fill="#f4ead5" stroke="#8a5a2b" stroke-width="6"/><path d="M368 300 L468 372 L368 372Z" fill="#c0392b" opacity=".85"/>`}
    <path d="M444 196 L548 336 L444 336Z" fill="#efe0c0" stroke="#8a5a2b" stroke-width="6"/>
    ${v
      ? `<path d="M426 96 l-72 22 72 24Z" fill="#e84393" stroke="#7c1d4e" stroke-width="5"/>`
      : `<path d="M426 96 h-76 v44 h76Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="5"/><circle cx="388" cy="118" r="12" fill="#ffd23f"/>`}
    ${lantern(516, 420, 20, '#ffd23f', '#8a5a00')}
    ${person(492, 470, 0.62, '#2e7d4f', '#c0392b')}
  </g>
  ${waves(548)}${reflections(5, 566)}
  <path d="M0 560 q60 -16 120 0 t120 0 t120 0 t120 0 t140 0" stroke="#7fd4ff" stroke-width="5" fill="none" opacity=".7"/>
  <rect x="0" y="612" width="620" height="68" fill="#241239"/>
  <path d="M0 630 h620 M0 654 h620" stroke="#3b2566" stroke-width="5"/>
  <g>
    <path d="M40 596 L300 596 L252 656 L92 656Z" fill="#14532d" stroke="#06231c" stroke-width="6"/>
    <rect x="164" y="506" width="10" height="94" fill="#3a2410"/>
    ${v ? lantern(256, 548, 30, '#a855f7', '#4c1d95', true) : lantern(256, 548, 30, '#ff9f1c', '#8a4b00')}
    ${person(118, 598, 0.78, '#c0392b')}
  </g>
  <g stroke="#2e1a08" stroke-width="6">
    <rect x="44" y="536" width="76" height="76" fill="#a9713a"/><path d="M44 536 l76 76 M120 536 l-76 76" stroke="#6e451c"/>
    <rect x="118" y="536" width="66" height="76" fill="#8a5a2b"/><path d="M118 574 h66" stroke="#5b3418"/>
    ${v ? '' : '<rect x="64" y="462" width="70" height="74" fill="#c98a45"/><path d="M64 462 l70 74 M134 462 l-70 74" stroke="#6e451c"/>'}
  </g>
  ${jar(206, 612, '#2e7d4f')}${crate(396, 560, 44, '#8a5a2b')}
  ${v ? '' : `<g><path d="M500 512 q34 -16 62 0 l-6 92 q-25 12 -50 0Z" fill="#7c4a21" stroke="#3a2410" stroke-width="6"/><path d="M498 544 h66 M502 578 h58" stroke="#3a2410" stroke-width="7"/></g>`}
  ${v
    ? `<g><path d="M308 602 l34 -44 34 44Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><rect x="300" y="602" width="84" height="20" rx="9" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/></g>`
    : `<g><circle cx="342" cy="606" r="34" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><path d="M310 590 a34 34 0 0 1 64 0 l-14 12 a22 22 0 0 0 -36 0Z" fill="#fff3d6"/></g>`}`;
}

function sceneGate(v) {
  const stall = (x, awn) => `
    <rect x="${x}" y="500" width="180" height="102" fill="#3b1d5e" stroke="#1c0b38" stroke-width="6"/>
    ${awn}
    <rect x="${x + 14}" y="540" width="152" height="16" fill="#ffd23f"/>
    ${jar(x + 36, 540, '#c0392b')}${jar(x + 76, 540, '#2e7d4f')}${jar(x + 116, 540, '#e84393')}${jar(x + 150, 540, '#ff9f1c')}
    ${lantern(x + 34, 574, 15, '#ff5964', '#7c1d2e')}${lantern(x + 90, 574, 15, '#95d95e', '#2e7d4f')}${lantern(x + 146, 574, 15, '#ffd23f', '#8a5a00')}`;
  return `
  <circle cx="76" cy="70" r="30" fill="#ffeeb0" stroke="#e8b93e" stroke-width="6"/>
  <rect x="120" y="150" width="34" height="452" fill="#6d28a8" stroke="#2c0f4d" stroke-width="6"/>
  <rect x="466" y="150" width="34" height="452" fill="#6d28a8" stroke="#2c0f4d" stroke-width="6"/>
  <path d="M96 168 Q310 60 524 168 L524 226 Q310 128 96 226Z" fill="#8b3fd9" stroke="#2c0f4d" stroke-width="7"/>
  ${v
    ? `<circle cx="310" cy="94" r="44" fill="#a855f7" stroke="#4c1d95" stroke-width="7"/><circle cx="310" cy="94" r="27" fill="none" stroke="#e9d5ff" stroke-width="8"/><circle cx="310" cy="94" r="10" fill="#ffd23f"/>`
    : `<path d="M310 44 l15 34 37 4 -28 24 8 36 -32 -19 -32 19 8 -36 -28 -24 37 -4Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/>`}
  <rect x="176" y="150" width="268" height="52" rx="14" fill="#fff3d6" stroke="#8a5a00" stroke-width="6"/>
  <text x="310" y="188" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="bold" fill="#5b21b6">PASAR MALAM</text>
  ${stringLights(238, 26, 8, ['#ffd23f', '#ff5964', '#95d95e', '#c084fc'])}
  ${v
    ? `<path d="M56 160 h76 v142 l-38 -30 -38 30Z" fill="#95d95e" stroke="#2e7d4f" stroke-width="6"/><path d="M56 196 h76 M56 232 h76 M56 268 h76" stroke="#14532d" stroke-width="9"/>`
    : `<path d="M56 160 h76 v142 l-38 -30 -38 30Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><circle cx="94" cy="214" r="18" fill="#ffd23f"/>`}
  ${v ? '' : `<path d="M488 160 h76 v142 l-38 -30 -38 30Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/><circle cx="526" cy="214" r="18" fill="#ff5964"/>`}
  <g stroke="#e8e3ff" stroke-width="3">
    <circle cx="186" cy="332" r="34" fill="#ff5964"/><circle cx="238" cy="356" r="29" fill="#ffd23f"/>
    ${v ? '' : '<circle cx="196" cy="384" r="27" fill="#e84393"/>'}
    <path d="M186 366 q-6 44 12 70 M238 385 q-4 30 -16 52" fill="none"/>
  </g>
  ${person(300, 452, 0.72, '#2563eb')}${person(348, 458, 0.66, '#e84393', '#95d95e')}
  ${stall(36, v
    ? '<path d="M28 500 L126 438 L224 500Z" fill="#c0392b" stroke="#5e1408" stroke-width="6"/>'
    : '<path d="M28 500 L126 438 L224 500Z" fill="#f4ead5" stroke="#5e1408" stroke-width="6"/><path d="M76 470 L126 438 L176 470 L150 500 L102 500Z" fill="#c0392b"/>')}
  ${stall(404, v
    ? '<path d="M404 458 a90 84 0 0 1 180 0Z" fill="#ff9f1c" stroke="#7c3d00" stroke-width="6"/><path d="M494 374 v84 M449 392 l45 66 M539 392 l-45 66" stroke="#7c3d00" stroke-width="5"/>'
    : '<path d="M404 458 L494 356 L584 458Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/><path d="M449 408 L494 356 L539 408 L515 458 L473 458Z" fill="#ff5964"/>')}
  <rect x="0" y="620" width="620" height="60" fill="#1c0b38"/>
  <g>
    <rect x="238" y="486" width="150" height="62" rx="12" fill="#8a5a2b" stroke="#3a2410" stroke-width="6"/>
    ${lantern(272, 462, 20, '#ffd23f', '#8a5a00')}${lantern(316, 452, 22, '#ff5964', '#7c1d2e')}${lantern(356, 462, 20, '#95d95e', '#2e7d4f')}
    <circle cx="314" cy="564" r="${v ? 50 : 38}" fill="#241239" stroke="#ffd23f" stroke-width="9"/>
    <path d="M314 ${v ? 514 : 526} v${v ? 100 : 76} M${v ? 264 : 276} 564 h${v ? 100 : 76}" stroke="#ffd23f" stroke-width="6"/>
    <circle cx="314" cy="564" r="10" fill="#ffd23f"/>
  </g>
  ${v ? bedug(186, 574, '#a855f7', '#ffd23f') : bedug(186, 574, '#c0392b', '#fff3d6')}
  ${plant(420, 600)}${crate(28, 606, 40)}
  ${v ? '' : cat(516, 618, 1.05)}`;
}

function sceneGames(v) {
  const cabin = (x, y, c) => `<g class="decor"><rect x="${x - 34}" y="${y - 30}" width="68" height="60" rx="16" fill="${c}" stroke="#1c0b38" stroke-width="6"/><rect x="${x - 20}" y="${y - 16}" width="40" height="26" rx="8" fill="#e8fbff"/></g>`;
  let spokes = '', rimBulbs = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, x = 310 + 196 * Math.cos(a), y = 238 + 196 * Math.sin(a);
    spokes += `<path class="decor" d="M310 238 L${x.toFixed(0)} ${y.toFixed(0)}" stroke="#ffd23f" stroke-width="7"/>`;
  }
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12;
    rimBulbs += `<circle class="decor" cx="${(310 + 204 * Math.cos(a)).toFixed(0)}" cy="${(238 + 204 * Math.sin(a)).toFixed(0)}" r="7" fill="${['#ff5964', '#ffd23f', '#95d95e', '#c084fc'][i % 4]}"/>`;
  }
  return `
  <circle cx="310" cy="238" r="204" fill="none" stroke="#ff9f1c" stroke-width="13"/>
  <circle cx="310" cy="238" r="168" fill="none" stroke="#c084fc" stroke-width="6" stroke-dasharray="4 18"/>
  ${spokes}${rimBulbs}
  ${v ? '<circle cx="310" cy="78" r="46" fill="#e84393" stroke="#1c0b38" stroke-width="6"/><rect x="286" y="62" width="48" height="30" rx="9" fill="#e8fbff"/><circle cx="310" cy="78" r="7" fill="#7c1d4e"/>' : cabin(310, 78, '#ff5964').replace('class="decor"', '')}
  ${v ? '' : cabin(132, 238, '#ffd23f').replace('class="decor"', '')}
  ${cabin(488, 238, '#95d95e')}${cabin(310, 398, '#ff9f1c')}
  ${cabin(172, 100, '#c084fc')}${cabin(448, 100, '#f472b6')}
  ${v
    ? `<circle cx="310" cy="238" r="42" fill="#95d95e" stroke="#14532d" stroke-width="7"/><circle cx="310" cy="238" r="24" fill="none" stroke="#14532d" stroke-width="7"/><circle cx="310" cy="238" r="9" fill="#fff3d6"/>`
    : `<path d="M310 194 l13 30 32 3 -24 21 7 31 -28 -17 -28 17 7 -31 -24 -21 32 -3Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/>`}
  <path d="M310 238 L196 612 M310 238 L424 612" stroke="#5b21b6" stroke-width="17"/>
  <g><circle cx="530" cy="146" r="38" fill="#ff5964"/><circle cx="480" cy="194" r="31" fill="#ffd23f"/>
  ${v ? '' : '<circle cx="552" cy="222" r="29" fill="#a855f7"/>'}
  <path d="M530 184 q-16 54 -44 84 M480 225 q-6 30 -20 48" stroke="#e8e3ff" stroke-width="3" fill="none"/></g>
  <g>
    <rect x="40" y="516" width="176" height="96" fill="#3b1d5e" stroke="#1c0b38" stroke-width="6"/>
    <rect x="52" y="396" width="12" height="124" fill="#3a2410"/><rect x="192" y="396" width="12" height="124" fill="#3a2410"/>
    <circle cx="118" cy="464" r="62" fill="#fff3d6" stroke="#5e1408" stroke-width="7"/>
    <circle cx="118" cy="464" r="44" fill="${v ? '#ff9f1c' : '#ff5964'}"/>
    <circle cx="118" cy="464" r="25" fill="#fff3d6"/>
    ${v ? '<path d="M84 430 l68 68 M152 430 l-68 68" stroke="#7c1d4e" stroke-width="12"/>' : '<circle cx="118" cy="464" r="11" fill="#c0392b"/>'}
    ${jar(84, 580, '#2563eb')}${jar(150, 580, '#e84393')}
  </g>
  <g>
    <rect x="404" y="516" width="184" height="96" fill="#3b1d5e" stroke="#1c0b38" stroke-width="6"/>
    <rect x="416" y="384" width="12" height="136" fill="#3a2410"/><rect x="564" y="384" width="12" height="136" fill="#3a2410"/>
    ${v
      ? '<path d="M400 388 L495 322 L590 388Z" fill="#95d95e" stroke="#14532d" stroke-width="6"/><path d="M448 356 L495 322 L542 356 L518 388 L472 388Z" fill="#fff3d6"/>'
      : '<path d="M400 388 a95 68 0 0 1 190 0Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><path d="M448 344 a95 68 0 0 1 94 0 l-24 44 h-46Z" fill="#ffd23f"/>'}
    ${v
      ? `<g><path d="M503 424 q32 42 24 92 l-48 0 q-8 -50 24 -92Z" fill="#e8fbff" stroke="#334155" stroke-width="6"/><circle cx="503" cy="470" r="16" fill="#e84393"/><path d="M479 516 l-24 32 M527 516 l24 32" stroke="#ff5964" stroke-width="14"/></g>`
      : teddy(503, 472)}
    ${jar(440, 584, '#ffd23f')}${jar(566, 584, '#95d95e')}
  </g>
  ${person(232, 612, 0.66, '#2563eb')}${person(392, 612, 0.66, '#c0392b', '#95d95e')}
  ${v
    ? `<g><rect x="244" y="478" width="132" height="76" rx="38" fill="#e84393" stroke="#7c1d4e" stroke-width="6"/><text x="310" y="528" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="bold" fill="#fff">RIDES</text></g>`
    : `<g><rect x="244" y="478" width="132" height="76" rx="10" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/><circle cx="244" cy="516" r="13" fill="#1c0b38"/><circle cx="376" cy="516" r="13" fill="#1c0b38"/><text x="310" y="528" text-anchor="middle" font-family="Georgia,serif" font-size="29" font-weight="bold" fill="#5b3418">TICKETS</text></g>`}
  <rect x="0" y="612" width="620" height="68" fill="#1c0b38"/>
  ${stringLights(578, 16, 9, ['#ff5964', '#ffd23f', '#95d95e', '#c084fc'], v ? new Set([3, 4, 5]) : new Set())}`;
}

function sceneStage(v) {
  return `
  <rect x="16" y="84" width="588" height="430" fill="#2a1450" stroke="#12072b" stroke-width="7"/>
  ${v
    ? '<path d="M512 96 L350 360 L196 360Z" fill="#fff3b0" opacity=".30"/>'
    : '<path d="M108 96 L270 360 L424 360Z" fill="#fff3b0" opacity=".30"/>'}
  ${v
    ? `<path d="M310 206 l16 38 41 4 -31 27 9 40 -35 -22 -35 22 9 -40 -31 -27 41 -4Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/>`
    : `<path d="M342 204 a58 58 0 1 0 30 104 a46 46 0 1 1 -30 -104Z" fill="#ffeeb0" stroke="#e8b93e" stroke-width="6"/>`}
  ${stringLights(150, 20, 7, ['#ffd23f', '#ff5964', '#c084fc'])}
  ${v
    ? '<path d="M24 120 h96 v260 h-96Z" fill="#c0392b"/><path d="M48 120 v260 M76 120 v260 M102 120 v260" stroke="#6e1408" stroke-width="10"/>'
    : '<path d="M24 120 h96 q-52 130 -4 260 h-92Z" fill="#c0392b"/><path d="M24 120 h96 q-52 130 -4 260" fill="none" stroke="#ffd23f" stroke-width="10"/>'}
  <path d="M596 120 h-96 q52 130 4 260 h92Z" fill="${v ? '#e8a100' : '#c0392b'}"/>
  <path d="M596 120 h-96 q52 130 4 260" fill="none" stroke="#ffd23f" stroke-width="10"/>
  <path d="M16 84 h588 v42 q-74 32 -147 0 q-74 32 -147 0 q-74 32 -147 0 q-73 32 -147 0Z" fill="#8e2455" stroke="#4a0f2e" stroke-width="6"/>
  <rect x="0" y="514" width="620" height="166" fill="#170a33"/>
  <path d="M0 514 h620" stroke="#ffd23f" stroke-width="7"/>
  <path d="M30 548 h560 M60 584 h500" stroke="#3b2566" stroke-width="6"/>
  ${person(212, 516, 1.06, '#5b21b6', '#ffd23f')}
  <g transform="rotate(-22 196 462)">
    <ellipse cx="182" cy="488" rx="${v ? 44 : 58}" ry="${v ? 58 : 46}" fill="${v ? '#a855f7' : '#c96a2c'}" stroke="#3a1c08" stroke-width="6"/>
    <circle cx="182" cy="488" r="18" fill="#2e1a08"/>
    <rect x="216" y="414" width="19" height="92" fill="#5b3418" transform="rotate(36 226 460)"/>
  </g>
  ${person(458, 516, 0.98, '#14532d', '#ff5964')}
  <g>
    <ellipse cx="458" cy="472" rx="${v ? 72 : 56}" ry="${v ? 52 : 42}" fill="#f4ead5" stroke="#7c1d2e" stroke-width="8"/>
    <circle cx="458" cy="472" r="${v ? 30 : 22}" fill="#ff5964"/>
    <ellipse cx="388" cy="430" rx="46" ry="15" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/>
    <ellipse cx="528" cy="430" rx="46" ry="15" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/>
    <path d="M388 445 v68 M528 445 v68" stroke="#d9d9d9" stroke-width="7"/>
    <path d="M430 420 l-34 -30 M486 420 l34 -30" stroke="#e8b08a" stroke-width="8" stroke-linecap="round"/>
  </g>
  ${v ? '' : `<g><rect x="28" y="448" width="84" height="132" rx="12" fill="#241239" stroke="#ffd23f" stroke-width="6"/><circle cx="70" cy="496" r="27" fill="#95d95e"/><circle cx="70" cy="550" r="19" fill="#ff5964"/></g>`}
  <g><rect x="508" y="448" width="84" height="132" rx="12" fill="#241239" stroke="#ffd23f" stroke-width="6"/><circle cx="550" cy="496" r="27" fill="#ff5964"/><circle cx="550" cy="550" r="19" fill="#95d95e"/></g>
  <g transform="translate(${v ? 34 : 0} 0)">
    <path d="M314 530 L330 398" stroke="#e8e3ff" stroke-width="8"/>
    <circle cx="334" cy="384" r="23" fill="#241239" stroke="#ffd23f" stroke-width="6"/>
    <path d="M284 530 h64" stroke="#e8e3ff" stroke-width="9"/>
  </g>
  ${lantern(150, 348, 18, '#ffd23f', '#8a5a00')}${lantern(470, 348, 18, '#ff5964', '#7c1d2e')}
  <rect x="190" y="566" width="240" height="64" rx="16" fill="${v ? '#7c1d4e' : '#fff3d6'}" stroke="#8a5a00" stroke-width="6"/>
  <text x="310" y="610" text-anchor="middle" font-family="Georgia,serif" font-size="${v ? 38 : 31}" font-weight="bold" fill="${v ? '#ffeeb0' : '#7c1d4e'}">${v ? '♪ ♪ ♪' : 'HARBOUR BAND'}</text>`;
}

function sceneLighthouse(v) {
  return `
  <g fill="#fff7d6">
    <path d="M400 182 l7 18 19 2 -14 12 4 18 -16 -10 -16 10 4 -18 -14 -12 19 -2Z"/>
    <path d="M478 206 l7 18 19 2 -14 12 4 18 -16 -10 -16 10 4 -18 -14 -12 19 -2Z"/>
    ${v ? '' : '<path d="M542 172 l7 18 19 2 -14 12 4 18 -16 -10 -16 10 4 -18 -14 -12 19 -2Z"/>'}
  </g>
  ${v ? '' : '<path d="M220 116 L606 60 L606 158Z" fill="#fff3b0" opacity=".40"/>'}
  <g>
    <path d="M104 560 L128 206 h84 L236 560Z" fill="#f4ead5" stroke="#3a2410" stroke-width="7"/>
    ${v
      ? '<path d="M118 252 h104 l6 108 h-116Z" fill="#a855f7"/><path d="M112 360 L226 252 l3 40 L116 392Z" fill="#f4ead5"/>'
      : '<path d="M118 252 h104 l6 108 h-116Z" fill="#c0392b"/>'}
    <path d="M108 452 h124 l4 108 h-132Z" fill="#2563eb"/>
    <rect x="112" y="104" width="116" height="96" rx="12" fill="#241239" stroke="#ffd23f" stroke-width="7"/>
    ${v
      ? '<circle cx="170" cy="152" r="34" fill="#ff9f1c" stroke="#fff3d6" stroke-width="7"/>'
      : '<rect x="136" y="122" width="68" height="60" rx="8" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/><path d="M170 122 v60 M136 152 h68" stroke="#8a5a00" stroke-width="5"/>'}
    <path d="M96 106 L170 52 L244 106Z" fill="#7c1d2e" stroke="#3a0d18" stroke-width="6"/>
    <rect x="164" y="24" width="9" height="34" fill="#e8e3ff"/>
    ${v
      ? '<path d="M173 26 l72 18 -72 20Z" fill="#e84393" stroke="#7c1d4e" stroke-width="5"/>'
      : '<path d="M173 26 h74 v44 h-74Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="5"/><circle cx="210" cy="48" r="12" fill="#ffd23f"/>'}
    <rect x="146" y="392" width="48" height="72" rx="22" fill="#241239"/>
    ${person(262, 560, 0.66, '#c0392b')}
  </g>
  <g>
    <path d="M420 372 h132 l-24 44 h-84Z" fill="#5b3418" stroke="#2e1a08" stroke-width="6"/>
    <rect x="480" y="252" width="9" height="124" fill="#3a2410"/>
    ${v
      ? '<path d="M492 262 h64 v96 h-64Z" fill="#e84393" stroke="#7c1d4e" stroke-width="6"/><path d="M492 294 h64 M492 326 h64" stroke="#fff3d6" stroke-width="10"/>'
      : '<path d="M492 262 L560 358 L492 358Z" fill="#f4ead5" stroke="#8a5a2b" stroke-width="6"/><path d="M478 282 L424 358 L478 358Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="5"/>'}
    ${lantern(442, 344, 17, '#ffd23f', '#8a5a00')}
    ${person(452, 374, 0.5, '#2563eb')}
  </g>
  ${waves(452, '#0f2f5e')}${reflections(11, 470, 12)}
  <path d="M0 486 q60 -18 120 0 t120 0 t120 0 t120 0 t140 0" stroke="#7fd4ff" stroke-width="5" fill="none" opacity=".7"/>
  <rect x="0" y="612" width="620" height="68" fill="#0b1e3a"/>
  ${v ? '' : `<g><path d="M400 552 L476 434 L552 552Z" fill="#ff9f1c" stroke="#7c3d00" stroke-width="7"/><path d="M476 434 L476 552 L518 552Z" fill="#c96a2c"/><path d="M452 552 L476 496 L500 552Z" fill="#241239"/></g>`}
  ${plant(580, 580)}${crate(52, 566, 42)}${jar(128, 612, '#c0392b')}
  ${v ? '' : `<g><rect x="322" y="452" width="11" height="100" fill="#160b2e"/>${lantern(328, 428, 27, '#ffd23f', '#8a5a00')}</g>`}
  ${v
    ? '<path d="M238 628 q8 -66 68 -74 q62 2 76 74Z" fill="#475569" stroke="#0f172a" stroke-width="7"/><path d="M262 592 l34 22 M330 578 l-24 34" stroke="#cbd5e1" stroke-width="9"/>'
    : '<path d="M238 628 q8 -66 68 -74 q62 2 76 74Z" fill="#475569" stroke="#0f172a" stroke-width="7"/><circle cx="286" cy="592" r="15" fill="#94a3b8"/><circle cx="338" cy="606" r="11" fill="#94a3b8"/>'}
  ${stringLights(584, 14, 7, ['#ffd23f', '#ff5964', '#95d95e'])}`;
}

const RENDER = [sceneDock, sceneGate, sceneGames, sceneStage, sceneLighthouse];
const SKIES = [
  ['#1b1040', '#3b1d6e', '#7c2d5e'], ['#160b38', '#43207a', '#8e2455'],
  ['#120a36', '#33206e', '#6d28a8'], ['#1c0b38', '#4a145e', '#7c1d4e'],
  ['#081633', '#14315e', '#1d4e6e'],
];
const SEEDS = [7, 21, 33, 45, 57];

export function renderScene(index, variant) {
  const [a, b, c] = SKIES[index];
  const id = `sky${index}${variant ? 'b' : 'a'}`;
  return `<svg class="scene" viewBox="0 0 ${PANEL.w} ${PANEL.h}" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>
  </linearGradient></defs>
  <rect width="620" height="680" fill="url(#${id})"/>
  ${backDecor(SEEDS[index], index !== 3)}
  ${RENDER[index](variant)}
  ${frontDecor(SEEDS[index])}
</svg>`;
}
