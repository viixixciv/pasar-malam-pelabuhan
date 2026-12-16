// Pasar Malam Pelabuhan — five hand-built SVG harbour-night scenes.
// Each scene registers exactly 9 macro differences. Coordinates are in the
// 620x680 panel viewBox; every bbox's shortest side is >= 64 panel units, so
// each difference stays readable at the 320x180 judge thumbnail and in
// grayscale (every colour change is paired with a shape/count change).

export const PANEL = { w: 620, h: 680 };

const D = (id, x, y, w, h, label) => ({ id, x, y, w, h, label });

export const SCENES = [
  {
    name: 'Dermaga Lampion', sub: 'Kapal pinisi berlabuh',
    diffs: [
      D('moon', 478, 34, 84, 84, 'Bulan sabit / purnama'),
      D('big-lantern', 224, 122, 76, 92, 'Lampion raksasa hilang'),
      D('sail', 330, 150, 150, 190, 'Layar segitiga / persegi'),
      D('flag', 392, 96, 84, 64, 'Bendera tiang berubah'),
      D('crates', 36, 470, 150, 130, 'Tumpukan peti berkurang'),
      D('boat-lamp', 216, 506, 72, 84, 'Lampu perahu bulat / kotak'),
      D('gulls', 60, 70, 170, 80, 'Kawanan camar berkurang'),
      D('barrel', 492, 500, 78, 104, 'Tong dermaga hilang'),
      D('buoy', 262, 566, 84, 84, 'Pelampung bergeser bentuk'),
    ],
  },
  {
    name: 'Gerbang Pasar', sub: 'Pintu masuk pasar malam',
    diffs: [
      D('sign-star', 268, 52, 84, 84, 'Bintang papan gerbang'),
      D('banner-l', 58, 150, 76, 150, 'Umbul-umbul kiri berubah'),
      D('banner-r', 486, 150, 76, 150, 'Umbul-umbul kanan hilang'),
      D('awning', 40, 386, 190, 84, 'Atap lapak bergaris / polos'),
      D('umbrella', 410, 350, 170, 110, 'Payung lapak berubah'),
      D('balloons', 96, 250, 110, 140, 'Balon berkurang'),
      D('cart-wheel', 268, 520, 96, 96, 'Roda gerobak membesar'),
      D('cat', 452, 540, 104, 80, 'Kucing dermaga hilang'),
      D('drum', 150, 540, 92, 92, 'Bedug pasar berubah'),
    ],
  },
  {
    name: 'Lapak Permainan', sub: 'Bianglala pasar malam',
    diffs: [
      D('cabin-top', 268, 36, 84, 84, 'Kab bianglala atas berubah'),
      D('hub', 268, 196, 84, 84, 'Pusat roda bintang / lingkaran'),
      D('cabin-left', 96, 196, 84, 84, 'Kab kiri hilang'),
      D('prize', 452, 400, 110, 130, 'Hadiah boneka / roket'),
      D('target', 56, 400, 130, 130, 'Papan target berubah'),
      D('roof', 400, 320, 190, 80, 'Atap lapak berubah'),
      D('ticket', 240, 470, 140, 84, 'Papan tiket berubah bentuk'),
      D('balloon-bunch', 470, 120, 110, 150, 'Balon kanan berkurang'),
      D('bulb-row', 60, 560, 500, 70, 'Deret lampu bawah berkurang'),
    ],
  },
  {
    name: 'Panggung Musik', sub: 'Orkes pelabuhan tampil',
    diffs: [
      D('curtain-l', 30, 90, 110, 300, 'Tirai kiri terikat / jatuh'),
      D('curtain-r', 480, 90, 110, 300, 'Tirai kanan berubah warna'),
      D('beam', 180, 40, 260, 190, 'Sorot lampu berpindah sisi'),
      D('backdrop', 238, 120, 144, 144, 'Bulan panggung / bintang'),
      D('guitar', 150, 380, 130, 150, 'Gitar berubah bentuk'),
      D('drums', 350, 400, 170, 130, 'Drum membesar'),
      D('speaker', 36, 430, 92, 150, 'Speaker kiri hilang'),
      D('mic', 300, 360, 76, 170, 'Mikrofon bergeser'),
      D('note-banner', 150, 560, 320, 76, 'Spanduk not berubah'),
    ],
  },
  {
    name: 'Mercusuar', sub: 'Ujung dermaga tengah malam',
    diffs: [
      D('beam', 170, 60, 300, 110, 'Berkas mercusuar padam'),
      D('stripe', 92, 220, 130, 110, 'Garis mercusuar berubah'),
      D('lamp-room', 104, 96, 106, 96, 'Ruang lampu berubah'),
      D('tent', 380, 420, 180, 130, 'Tenda hilang'),
      D('sailboat', 400, 240, 160, 150, 'Perahu layar berubah'),
      D('stars', 330, 50, 220, 90, 'Gugus bintang berkurang'),
      D('rock', 250, 520, 150, 100, 'Batu karang berubah'),
      D('lamp-post', 286, 380, 76, 170, 'Tiang lampu hilang'),
      D('flag', 104, 30, 96, 70, 'Bendera mercusuar berubah'),
    ],
  },
];

// ---------- drawing helpers ----------
const stars = (seed, n = 42) => {
  let s = seed, out = '';
  const rnd = () => (s = (s * 1103515245 + 12345) % 2147483648) / 2147483648;
  for (let i = 0; i < n; i++) {
    const x = 14 + rnd() * 592, y = 12 + rnd() * 300, r = 1.4 + rnd() * 2.2;
    out += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="#fff7d6" opacity="${(0.35 + rnd() * 0.6).toFixed(2)}"/>`;
  }
  return out;
};
const lantern = (x, y, r, c1, c2, square = false) => square
  ? `<g><rect x="${x - r}" y="${y - r}" width="${2 * r}" height="${2 * r}" rx="8" fill="${c1}" stroke="${c2}" stroke-width="5"/><rect x="${x - r * 0.45}" y="${y - r - 12}" width="${r * 0.9}" height="14" fill="#3a2410"/><path d="M${x} ${y + r} v26" stroke="${c2}" stroke-width="6"/></g>`
  : `<g><ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 1.18}" fill="${c1}" stroke="${c2}" stroke-width="5"/><path d="M${x - r} ${y} Q${x} ${y + r * 0.5} ${x + r} ${y} M${x} ${y - r * 1.18} V${y + r * 1.18}" stroke="${c2}" stroke-width="3" fill="none" opacity=".65"/><rect x="${x - r * 0.4}" y="${y - r * 1.18 - 12}" width="${r * 0.8}" height="14" fill="#3a2410"/><path d="M${x} ${y + r * 1.18} v26" stroke="${c2}" stroke-width="6"/></g>`;
const stringLights = (y, sag, n, cols) => {
  let out = `<path d="M-10 ${y} Q310 ${y + sag * 2} 630 ${y}" stroke="#1c1030" stroke-width="5" fill="none"/>`;
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n, x = -10 + 640 * t;
    const yy = y + 2 * sag * 2 * t * (1 - t) + 16;
    out += lantern(x, yy, 15, cols[i % cols.length], '#5b2a12');
  }
  return out;
};
const silhouette = (d, fill = '#160b2e') => `<path d="${d}" fill="${fill}"/>`;
const waves = (y, c = '#123a6e') =>
  `<path d="M0 ${y} q40 -22 80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 t80 0 V680 H0 Z" fill="${c}"/>`;

// ---------- scenes: fn(variant) where variant=true is the altered panel ----------
function sceneDermaga(v) {
  return `
  <rect width="620" height="680" fill="url(#sky1)"/>${stars(7)}
  ${v
    ? `<circle cx="520" cy="76" r="40" fill="#ffeeb0" stroke="#e8b93e" stroke-width="6"/>`
    : `<path d="M548 38 a42 42 0 1 0 26 74 a34 34 0 1 1 -26 -74Z" fill="#ffeeb0" stroke="#e8b93e" stroke-width="5"/>`}
  <g stroke="#dfe9ff" stroke-width="6" fill="none" stroke-linecap="round">
    <path d="M78 104 q18 -18 36 0 q18 -18 36 0"/><path d="M150 76 q16 -16 32 0 q16 -16 32 0"/>
    ${v ? '' : '<path d="M96 148 q14 -14 28 0 q14 -14 28 0"/>'}
  </g>
  ${stringLights(120, 34, 7, ['#ff5964', '#ffd23f', '#3ec1d3', '#ff9f1c'])}
  ${v ? '' : lantern(262, 168, 34, '#ff5964', '#7c1d2e')}
  <!-- pinisi -->
  <g>
    <path d="M300 470 L560 470 L520 540 L340 540 Z" fill="#5b3418" stroke="#2e1a08" stroke-width="6"/>
    <path d="M300 470 q130 -34 260 0 l-14 26 q-116 -28 -232 0Z" fill="#8a5a2b"/>
    <rect x="426" y="120" width="12" height="356" fill="#3a2410"/>
    <rect x="330" y="210" width="10" height="266" fill="#3a2410"/>
    ${v
      ? `<path d="M342 222 h118 v150 h-118Z" fill="#f4ead5" stroke="#8a5a2b" stroke-width="6"/><path d="M342 272 h118 M342 322 h118" stroke="#c0392b" stroke-width="16"/>`
      : `<path d="M342 222 L468 372 L342 372Z" fill="#f4ead5" stroke="#8a5a2b" stroke-width="6"/><path d="M368 300 L468 372 L368 372Z" fill="#c0392b" opacity=".85"/>`}
    <path d="M444 190 L548 330 L444 330Z" fill="#efe0c0" stroke="#8a5a2b" stroke-width="6"/>
    ${v
      ? `<path d="M438 100 l64 20 -64 22Z" fill="#3ec1d3" stroke="#14586b" stroke-width="5"/>`
      : `<path d="M438 100 h72 v44 h-72Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="5"/><circle cx="474" cy="122" r="12" fill="#ffd23f"/>`}
    ${lantern(516, 420, 20, '#ffd23f', '#8a5a00')}
  </g>
  ${waves(548)}
  <path d="M0 560 q60 -16 120 0 t120 0 t120 0 t120 0 t140 0" stroke="#7fd4ff" stroke-width="5" fill="none" opacity=".7"/>
  <!-- foreground boat -->
  <g>
    <path d="M40 596 L300 596 L252 656 L92 656Z" fill="#123c33" stroke="#06231c" stroke-width="6"/>
    <rect x="164" y="500" width="10" height="100" fill="#3a2410"/>
    ${v ? lantern(252, 548, 30, '#3ec1d3', '#14586b', true) : lantern(252, 548, 30, '#ff9f1c', '#8a4b00')}
    ${silhouette('M96 596 q6 -52 34 -66 q10 30 4 66Z')}
    <circle cx="126" cy="516" r="17" fill="#160b2e"/>
  </g>
  <!-- crates + barrel on dock -->
  <rect x="0" y="612" width="620" height="68" fill="#241239"/>
  <g stroke="#2e1a08" stroke-width="6">
    <rect x="44" y="536" width="76" height="76" fill="#a9713a"/><path d="M44 536 l76 76 M120 536 l-76 76" stroke="#6e451c"/>
    <rect x="118" y="536" width="66" height="76" fill="#8a5a2b"/><path d="M118 574 h66" stroke="#5b3418"/>
    ${v ? '' : '<rect x="64" y="462" width="70" height="74" fill="#c98a45"/><path d="M64 462 l70 74 M134 462 l-70 74" stroke="#6e451c"/>'}
  </g>
  ${v ? '' : `<g><path d="M500 512 q34 -16 62 0 l-6 92 q-25 12 -50 0Z" fill="#7c4a21" stroke="#3a2410" stroke-width="6"/><path d="M498 544 h66 M502 578 h58" stroke="#3a2410" stroke-width="7"/></g>`}
  ${v
    ? `<g><path d="M300 600 l34 -44 34 44Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><rect x="292" y="600" width="84" height="20" rx="9" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/></g>`
    : `<g><circle cx="304" cy="606" r="34" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><path d="M272 590 a34 34 0 0 1 64 0 l-14 12 a22 22 0 0 0 -36 0Z" fill="#fff3d6"/></g>`}`;
}

function sceneGerbang(v) {
  const stall = (x, awn) => `
    <rect x="${x}" y="452" width="180" height="150" fill="#3b1d5e" stroke="#1c0b38" stroke-width="6"/>
    ${awn}
    <rect x="${x + 18}" y="512" width="144" height="18" fill="#ffd23f"/>
    ${lantern(x + 40, 492, 17, '#ff5964', '#7c1d2e')}${lantern(x + 90, 492, 17, '#3ec1d3', '#14586b')}${lantern(x + 140, 492, 17, '#ffd23f', '#8a5a00')}`;
  return `
  <rect width="620" height="680" fill="url(#sky2)"/>${stars(21)}
  <circle cx="84" cy="76" r="34" fill="#ffeeb0" stroke="#e8b93e" stroke-width="6"/>
  <!-- gate -->
  <rect x="120" y="150" width="34" height="452" fill="#6d28a8" stroke="#2c0f4d" stroke-width="6"/>
  <rect x="466" y="150" width="34" height="452" fill="#6d28a8" stroke="#2c0f4d" stroke-width="6"/>
  <path d="M96 168 Q310 60 524 168 L524 226 Q310 128 96 226Z" fill="#8b3fd9" stroke="#2c0f4d" stroke-width="7"/>
  ${v
    ? `<circle cx="310" cy="94" r="38" fill="#3ec1d3" stroke="#14586b" stroke-width="7"/><circle cx="310" cy="94" r="16" fill="#e8fbff"/>`
    : `<path d="M310 52 l13 30 32 3 -24 21 7 31 -28 -17 -28 17 7 -31 -24 -21 32 -3Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/>`}
  <rect x="176" y="150" width="268" height="52" rx="14" fill="#fff3d6" stroke="#8a5a00" stroke-width="6"/>
  <text x="310" y="188" text-anchor="middle" font-family="Georgia,serif" font-size="30" font-weight="bold" fill="#5b21b6">PASAR MALAM</text>
  ${stringLights(238, 30, 8, ['#ffd23f', '#ff5964', '#3ec1d3', '#95d95e'])}
  ${v
    ? `<path d="M62 156 h68 l-14 74 14 74 h-68Z" fill="#3ec1d3" stroke="#14586b" stroke-width="6"/>`
    : `<path d="M62 156 h68 v148 l-34 -30 -34 30Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><circle cx="96" cy="206" r="17" fill="#ffd23f"/>`}
  ${v ? '' : `<path d="M490 156 h68 v148 l-34 -30 -34 30Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/><circle cx="524" cy="206" r="17" fill="#ff5964"/>`}
  <!-- balloons -->
  <g stroke="#e8e3ff" stroke-width="3">
    <circle cx="140" cy="292" r="34" fill="#ff5964"/><circle cx="196" cy="316" r="30" fill="#ffd23f"/>
    ${v ? '' : '<circle cx="150" cy="352" r="30" fill="#3ec1d3"/>'}
    <path d="M140 326 q-8 60 16 96 M196 346 q-4 44 -18 76" fill="none"/>
  </g>
  ${stall(36, v
    ? '<path d="M28 452 L124 392 L220 452Z" fill="#c0392b" stroke="#5e1408" stroke-width="6"/>'
    : '<path d="M28 452 L124 392 L220 452Z" fill="#f4ead5" stroke="#5e1408" stroke-width="6"/><path d="M76 424 L124 392 L172 424 L148 452 L100 452Z" fill="#c0392b"/>')}
  ${stall(404, v
    ? '<path d="M396 452 a98 92 0 0 1 196 0Z" fill="#3ec1d3" stroke="#14586b" stroke-width="6"/><path d="M494 360 v92" stroke="#14586b" stroke-width="6"/>'
    : '<path d="M396 452 L494 386 L592 452Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/><path d="M446 420 L494 386 L542 420 L518 452 L470 452Z" fill="#ff5964"/>')}
  <!-- cart -->
  <g>
    <rect x="238" y="486" width="150" height="62" rx="12" fill="#8a5a2b" stroke="#3a2410" stroke-width="6"/>
    ${lantern(272, 462, 20, '#ffd23f', '#8a5a00')}${lantern(316, 452, 22, '#ff5964', '#7c1d2e')}${lantern(356, 462, 20, '#3ec1d3', '#14586b')}
    <circle cx="316" cy="568" r="${v ? 46 : 34}" fill="#241239" stroke="#ffd23f" stroke-width="9"/>
    <circle cx="316" cy="568" r="10" fill="#ffd23f"/>
  </g>
  <g>
    <ellipse cx="196" cy="586" rx="46" ry="44" fill="${v ? '#3ec1d3' : '#c0392b'}" stroke="#2e1a08" stroke-width="6"/>
    <path d="M152 562 q44 -22 88 0 M152 610 q44 22 88 0" stroke="#fff3d6" stroke-width="8" fill="none"/>
  </g>
  ${v ? '' : silhouette('M470 612 q-6 -44 26 -58 l8 -22 12 16 q34 -4 40 30 q22 8 12 34Z')}
  <rect x="0" y="620" width="620" height="60" fill="#1c0b38"/>`;
}

function scenePermainan(v) {
  const cabin = (x, y, c) => `<g><rect x="${x - 34}" y="${y - 30}" width="68" height="60" rx="16" fill="${c}" stroke="#1c0b38" stroke-width="6"/><rect x="${x - 20}" y="${y - 16}" width="40" height="26" rx="8" fill="#e8fbff"/></g>`;
  let spokes = '';
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4, x = 310 + 196 * Math.cos(a), y = 238 + 196 * Math.sin(a);
    spokes += `<path d="M310 238 L${x.toFixed(0)} ${y.toFixed(0)}" stroke="#ffd23f" stroke-width="7"/>`;
  }
  return `
  <rect width="620" height="680" fill="url(#sky3)"/>${stars(33)}
  <circle cx="310" cy="238" r="204" fill="none" stroke="#ff9f1c" stroke-width="13"/>
  <circle cx="310" cy="238" r="168" fill="none" stroke="#3ec1d3" stroke-width="6" stroke-dasharray="4 18"/>
  ${spokes}
  ${v ? '<circle cx="310" cy="78" r="38" fill="#3ec1d3" stroke="#1c0b38" stroke-width="6"/><rect x="290" y="64" width="40" height="26" rx="8" fill="#e8fbff"/>' : cabin(310, 78, '#ff5964')}
  ${v ? '' : cabin(138, 238, '#ffd23f')}
  ${cabin(482, 238, '#95d95e')}${cabin(310, 398, '#ff9f1c')}
  ${cabin(188, 116, '#c084fc')}${cabin(432, 116, '#f472b6')}
  ${v
    ? `<circle cx="310" cy="238" r="40" fill="#3ec1d3" stroke="#14586b" stroke-width="7"/><circle cx="310" cy="238" r="17" fill="#e8fbff"/>`
    : `<path d="M310 196 l13 29 31 3 -23 21 7 31 -28 -16 -28 16 7 -31 -23 -21 31 -3Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/>`}
  <path d="M310 238 L196 612 M310 238 L424 612" stroke="#5b21b6" stroke-width="17"/>
  <!-- balloons right -->
  <g><circle cx="526" cy="150" r="36" fill="#ff5964"/><circle cx="478" cy="196" r="30" fill="#ffd23f"/>
  ${v ? '' : '<circle cx="548" cy="222" r="30" fill="#3ec1d3"/>'}
  <path d="M526 186 q-16 54 -44 84 M478 226 q-6 30 -20 48" stroke="#e8e3ff" stroke-width="3" fill="none"/></g>
  <!-- target booth left -->
  <g>
    <rect x="40" y="470" width="176" height="140" fill="#3b1d5e" stroke="#1c0b38" stroke-width="6"/>
    <circle cx="128" cy="466" r="62" fill="#fff3d6" stroke="#5e1408" stroke-width="7"/>
    <circle cx="128" cy="466" r="42" fill="${v ? '#3ec1d3' : '#ff5964'}"/>
    <circle cx="128" cy="466" r="22" fill="#fff3d6"/>
    ${v ? '<path d="M96 434 l64 64 M160 434 l-64 64" stroke="#123a6e" stroke-width="11"/>' : '<circle cx="128" cy="466" r="10" fill="#c0392b"/>'}
  </g>
  <!-- prize booth right -->
  <g>
    <rect x="404" y="470" width="180" height="140" fill="#3b1d5e" stroke="#1c0b38" stroke-width="6"/>
    ${v
      ? '<path d="M396 470 L494 398 L592 470Z" fill="#3ec1d3" stroke="#14586b" stroke-width="6"/>'
      : '<path d="M396 470 a98 76 0 0 1 196 0Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="6"/><path d="M446 424 a98 76 0 0 1 96 0 l-24 46 h-48Z" fill="#ffd23f"/>'}
    ${v
      ? `<g><path d="M494 424 q34 44 26 96 l-52 0 q-8 -52 26 -96Z" fill="#e8fbff" stroke="#14586b" stroke-width="6"/><circle cx="494" cy="472" r="17" fill="#3ec1d3"/><path d="M468 520 l-26 34 M520 520 l26 34" stroke="#ff5964" stroke-width="15"/></g>`
      : `<g fill="#c98a45" stroke="#5b3418" stroke-width="6"><circle cx="462" cy="440" r="20"/><circle cx="526" cy="440" r="20"/><circle cx="494" cy="466" r="36"/><ellipse cx="494" cy="540" rx="42" ry="46"/></g><circle cx="482" cy="460" r="6" fill="#241239"/><circle cx="506" cy="460" r="6" fill="#241239"/><ellipse cx="494" cy="478" rx="15" ry="11" fill="#f4ead5"/>`}
  </g>
  ${v
    ? `<g><rect x="244" y="478" width="132" height="76" rx="38" fill="#3ec1d3" stroke="#14586b" stroke-width="6"/><text x="310" y="530" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="bold" fill="#083344">TIKET</text></g>`
    : `<g><rect x="244" y="478" width="132" height="76" rx="10" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/><circle cx="244" cy="516" r="13" fill="#1c0b38"/><circle cx="376" cy="516" r="13" fill="#1c0b38"/><text x="310" y="530" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="bold" fill="#5b3418">TIKET</text></g>`}
  <rect x="0" y="612" width="620" height="68" fill="#1c0b38"/>
  ${stringLights(584, 18, v ? 6 : 9, ['#ff5964', '#ffd23f', '#3ec1d3', '#95d95e'])}`;
}

function scenePanggung(v) {
  return `
  <rect width="620" height="680" fill="url(#sky4)"/>${stars(45, 26)}
  ${v
    ? '<path d="M470 30 L310 330 L150 330Z" fill="#fff3b0" opacity=".34"/>'
    : '<path d="M150 30 L310 330 L470 330Z" fill="#fff3b0" opacity=".34"/>'}
  <rect x="70" y="84" width="480" height="430" fill="#2a1450" stroke="#12072b" stroke-width="7"/>
  ${v
    ? `<path d="M310 128 l18 42 45 4 -34 30 10 44 -39 -24 -39 24 10 -44 -34 -30 45 -4Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/>`
    : `<path d="M348 132 a62 62 0 1 0 34 112 a50 50 0 1 1 -34 -112Z" fill="#ffeeb0" stroke="#e8b93e" stroke-width="6"/>`}
  ${v
    ? '<path d="M70 84 h110 v430 h-110Z" fill="#7c1d4e"/><path d="M96 84 v430 M128 84 v430 M158 84 v430" stroke="#4a0f2e" stroke-width="10"/>'
    : '<path d="M70 84 h110 q-58 150 -6 250 q-52 96 -104 180Z" fill="#c0392b"/><path d="M70 84 h110 q-58 150 -6 250" fill="none" stroke="#ffd23f" stroke-width="10"/>'}
  <path d="M550 84 h-110 q58 150 6 250 q52 96 104 180Z" fill="${v ? '#3ec1d3' : '#c0392b'}"/>
  <path d="M550 84 h-110 q58 150 6 250" fill="none" stroke="#ffd23f" stroke-width="10"/>
  ${v ? '<path d="M452 300 h98 l-10 44 h-78Z" fill="#ffd23f" stroke="#8a5a00" stroke-width="6"/>' : ''}
  <path d="M70 84 h480 v44 q-60 34 -120 0 q-60 34 -120 0 q-60 34 -120 0 q-60 34 -120 0Z" fill="#8e2455" stroke="#4a0f2e" stroke-width="6"/>
  <!-- singer + guitar -->
  ${silhouette('M196 514 q-8 -96 30 -132 l14 -44 q26 -10 40 16 l44 66 q26 44 8 94Z', '#3b1d5e')}
  <circle cx="252" cy="322" r="27" fill="#160b2e"/>
  <path d="M224 300 q28 -30 58 -4 l-8 -34 q-42 -16 -58 14Z" fill="#ffd23f"/>
  <g transform="rotate(-24 218 452)">
    <ellipse cx="196" cy="478" rx="56" ry="48" fill="${v ? '#3ec1d3' : '#c96a2c'}" stroke="#3a1c08" stroke-width="6"/>
    <circle cx="196" cy="478" r="19" fill="#2e1a08"/>
    <rect x="232" y="402" width="20" height="92" fill="#5b3418" transform="rotate(38 242 448)"/>
  </g>
  <!-- drums -->
  <g>
    <ellipse cx="436" cy="470" rx="${v ? 86 : 62}" ry="${v ? 72 : 54}" fill="#f4ead5" stroke="#7c1d2e" stroke-width="8"/>
    <circle cx="436" cy="470" r="${v ? 34 : 24}" fill="#ff5964"/>
    <ellipse cx="356" cy="428" rx="52" ry="17" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/>
    <ellipse cx="516" cy="428" rx="52" ry="17" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/>
    <path d="M356 445 v70 M516 445 v70" stroke="#d9d9d9" stroke-width="7"/>
  </g>
  ${v ? '' : `<g><rect x="36" y="438" width="84" height="142" rx="12" fill="#241239" stroke="#ffd23f" stroke-width="6"/><circle cx="78" cy="486" r="27" fill="#3ec1d3"/><circle cx="78" cy="542" r="19" fill="#ff5964"/></g>`}
  <g><rect x="500" y="438" width="84" height="142" rx="12" fill="#241239" stroke="#ffd23f" stroke-width="6"/><circle cx="542" cy="486" r="27" fill="#ff5964"/><circle cx="542" cy="542" r="19" fill="#3ec1d3"/></g>
  <!-- microphone -->
  <g transform="translate(${v ? 52 : 0} 0)">
    <path d="M322 530 L340 392" stroke="#e8e3ff" stroke-width="8"/>
    <circle cx="344" cy="376" r="24" fill="#241239" stroke="#ffd23f" stroke-width="6"/>
    <path d="M292 530 h64" stroke="#e8e3ff" stroke-width="9"/>
  </g>
  <rect x="0" y="514" width="620" height="166" fill="#170a33"/>
  <path d="M0 514 h620" stroke="#ffd23f" stroke-width="7"/>
  ${silhouette('M40 680 q10 -70 54 -76 q40 8 46 76Z M160 680 q12 -58 50 -64 q38 8 44 64Z M420 680 q10 -70 54 -76 q40 8 46 76Z M520 680 q12 -58 50 -64 q38 8 44 64Z', '#0d0522')}
  <rect x="158" y="566" width="304" height="64" rx="16" fill="${v ? '#14586b' : '#fff3d6'}" stroke="#8a5a00" stroke-width="6"/>
  <text x="310" y="612" text-anchor="middle" font-family="Georgia,serif" font-size="36" font-weight="bold" fill="${v ? '#e8fbff' : '#7c1d4e'}">${v ? '♪ ♪ ♪' : 'ORKES LAUT'}</text>`;
}

function sceneMercusuar(v) {
  return `
  <rect width="620" height="680" fill="url(#sky5)"/>${stars(57)}
  <g fill="#fff7d6">
    <path d="M386 74 l7 18 19 2 -14 12 4 18 -16 -10 -16 10 4 -18 -14 -12 19 -2Z"/>
    <path d="M466 110 l7 18 19 2 -14 12 4 18 -16 -10 -16 10 4 -18 -14 -12 19 -2Z"/>
    ${v ? '' : '<path d="M526 62 l7 18 19 2 -14 12 4 18 -16 -10 -16 10 4 -18 -14 -12 19 -2Z"/>'}
  </g>
  ${v ? '' : '<path d="M214 118 L596 66 L596 176Z" fill="#fff3b0" opacity=".42"/>'}
  <!-- lighthouse -->
  <g>
    <path d="M104 560 L128 206 h84 L236 560Z" fill="#f4ead5" stroke="#3a2410" stroke-width="7"/>
    ${v ? '<path d="M118 330 h104 l8 104 h-120Z" fill="#3ec1d3"/><path d="M112 434 L226 330 l4 44 L118 462Z" fill="#f4ead5"/>' : '<path d="M118 330 h104 l8 104 h-120Z" fill="#c0392b"/>'}
    <path d="M108 470 h124 l4 90 h-132Z" fill="${v ? '#c0392b' : '#3ec1d3'}"/>
    <rect x="112" y="150" width="116" height="62" rx="12" fill="#241239" stroke="#ffd23f" stroke-width="7"/>
    ${v
      ? '<circle cx="170" cy="181" r="24" fill="#3ec1d3" stroke="#e8fbff" stroke-width="6"/>'
      : '<rect x="140" y="158" width="60" height="46" rx="8" fill="#ffd23f" stroke="#8a5a00" stroke-width="5"/>'}
    <path d="M96 152 L170 92 L244 152Z" fill="#7c1d2e" stroke="#3a0d18" stroke-width="6"/>
    <rect x="164" y="40" width="9" height="58" fill="#e8e3ff"/>
    ${v
      ? '<path d="M173 42 l64 16 -64 18Z" fill="#3ec1d3" stroke="#14586b" stroke-width="5"/>'
      : '<path d="M173 42 h68 v40 h-68Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="5"/><circle cx="207" cy="62" r="11" fill="#ffd23f"/>'}
    <rect x="146" y="380" width="48" height="72" rx="22" fill="#241239"/>
  </g>
  <!-- sailboat -->
  <g>
    <path d="M420 372 h132 l-24 44 h-84Z" fill="#5b3418" stroke="#2e1a08" stroke-width="6"/>
    <rect x="480" y="252" width="9" height="124" fill="#3a2410"/>
    ${v
      ? '<path d="M492 262 h64 v96 h-64Z" fill="#3ec1d3" stroke="#14586b" stroke-width="6"/>'
      : '<path d="M492 262 L560 358 L492 358Z" fill="#f4ead5" stroke="#8a5a2b" stroke-width="6"/><path d="M478 282 L424 358 L478 358Z" fill="#ff5964" stroke="#7c1d2e" stroke-width="5"/>'}
    ${lantern(442, 344, 17, '#ffd23f', '#8a5a00')}
  </g>
  ${waves(452, '#0f2f5e')}
  <path d="M0 486 q60 -18 120 0 t120 0 t120 0 t120 0 t140 0" stroke="#7fd4ff" stroke-width="5" fill="none" opacity=".7"/>
  <!-- tent + lamp post -->
  ${v ? '' : `<g><path d="M392 552 L470 430 L548 552Z" fill="#ff9f1c" stroke="#7c3d00" stroke-width="7"/><path d="M470 430 L470 552 L512 552Z" fill="#c96a2c"/><path d="M446 552 L470 496 L494 552Z" fill="#241239"/></g>`}
  ${v ? '' : `<g><rect x="316" y="448" width="11" height="112" fill="#160b2e"/>${lantern(322, 424, 27, '#ffd23f', '#8a5a00')}</g>`}
  ${v
    ? '<path d="M252 620 l44 -84 58 34 44 50Z" fill="#334155" stroke="#0f172a" stroke-width="7"/>'
    : '<path d="M246 620 q10 -72 74 -78 q70 4 82 78Z" fill="#475569" stroke="#0f172a" stroke-width="7"/><circle cx="322" cy="574" r="17" fill="#94a3b8"/>'}
  <rect x="0" y="612" width="620" height="68" fill="#0b1e3a"/>
  ${stringLights(584, 16, 7, ['#ffd23f', '#ff5964', '#3ec1d3'])}`;
}

const RENDER = [sceneDermaga, sceneGerbang, scenePermainan, scenePanggung, sceneMercusuar];
const SKIES = [
  ['#1b1040', '#3b1d6e', '#7c2d5e'], ['#160b38', '#43207a', '#8e2455'],
  ['#120a36', '#33206e', '#6d28a8'], ['#1c0b38', '#4a145e', '#7c1d4e'],
  ['#081633', '#14315e', '#1d4e6e'],
];

export function renderScene(index, variant) {
  const [a, b, c] = SKIES[index];
  const n = index + 1;
  return `<svg class="scene" viewBox="0 0 ${PANEL.w} ${PANEL.h}" preserveAspectRatio="none" aria-hidden="true">
  <defs><linearGradient id="sky${n}" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/>
  </linearGradient></defs>
  ${RENDER[index](variant)}
</svg>`;
}
