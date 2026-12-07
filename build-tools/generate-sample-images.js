/**
 * Draws the sample images in assets/images/samples.
 *
 * Every picture is built here from SVG shapes and gradients and saved as
 * WebP, so the images are original to this plugin and released under the
 * same license (GPLv3 or later). No photo or third-party artwork is used.
 *
 * Usage (needs Playwright and Google Chrome; not part of the plugin build):
 *   node build-tools/generate-sample-images.js <path-to-playwright> assets/images/samples
 */
const { chromium } = require(process.argv[2]);
const fs = require('fs');
const out = process.argv[3];

// Deterministic pseudo-random so the images are reproducible.
let seed = 7;
const rnd = () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

const wave = (w, y, amp, len, phase) => {
  let d = `M0 ${y}`;
  for (let x = 0; x <= w; x += 20) d += ` L${x} ${(y + Math.sin(x / len + phase) * amp).toFixed(1)}`;
  return d;
};
const ridge = (w, h, base, amp, steps, s) => {
  seed = s; let d = `M0 ${h} L0 ${base}`;
  for (let i = 0; i <= steps; i++) d += ` L${(w / steps) * i} ${(base - rnd() * amp).toFixed(1)}`;
  return d + ` L${w} ${h} Z`;
};

const W = 1000;
const scenes = {
  // Sunset beach
  'faq-sample-1': (H = 665) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8d8"/><stop offset=".55" stop-color="#f6c9a8"/><stop offset="1" stop-color="#ffd9a0"/></linearGradient>
      <radialGradient id="glow"><stop offset="0" stop-color="#fff3cf" stop-opacity=".6"/><stop offset="1" stop-color="#fff3cf" stop-opacity="0"/></radialGradient><radialGradient id="sun"><stop offset="0" stop-color="#fffbe8"/><stop offset=".35" stop-color="#ffe6a3"/><stop offset="1" stop-color="#ffe6a3" stop-opacity="0"/></radialGradient>
      <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4fb3bf"/><stop offset="1" stop-color="#2a8f9c"/></linearGradient>
      <linearGradient id="sand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3dcc0"/><stop offset="1" stop-color="#e8c9a3"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <circle cx="320" cy="290" r="170" fill="url(#sun)"/>
    <circle cx="320" cy="290" r="38" fill="#fff6dc"/>
    <g fill="#ffffff" opacity=".55"><ellipse cx="120" cy="90" rx="90" ry="22"/><ellipse cx="470" cy="120" rx="70" ry="16"/><ellipse cx="820" cy="70" rx="110" ry="24"/><ellipse cx="760" cy="200" rx="80" ry="14"/></g>
    <rect y="300" width="${W}" height="${H - 300}" fill="url(#sea)"/>
    <ellipse cx="320" cy="345" rx="70" ry="48" fill="url(#glow)"/>
    <path d="${wave(W, 330, 3, 40, 0)} L${W} 345 L0 345Z" fill="#ffffff" opacity=".18"/>
    <path d="${wave(W, 380, 4, 55, 1)} L${W} 392 L0 392Z" fill="#ffffff" opacity=".14"/>
    <path d="${wave(W, 470, 14, 90, 2)} L${W} ${H} L0 ${H}Z" fill="#ffffff" opacity=".85"/>
    <path d="${wave(W, 485, 14, 90, 2.2)} L${W} ${H} L0 ${H}Z" fill="url(#sand)"/>
    <g fill="#2f5d50"><path d="M30 300 q10-40 4-70 M34 232 q-30 8-40 22 M34 232 q30 2 44 18 M34 232 q-10-20-30-28 M34 232 q20-18 40-18" stroke="#2f5d50" stroke-width="4" fill="none"/><path d="M0 300 q80-28 180 0Z"/></g>
  </svg>`,
  // Mountains and lake
  'faq-sample-2': (H = 667) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a6ea5"/><stop offset="1" stop-color="#bfe0f2"/></linearGradient>
      <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d93b8"/><stop offset="1" stop-color="#244b6b"/></linearGradient>
    </defs>
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <path d="M0 430 L170 210 L250 280 L390 120 L520 300 L640 190 L800 330 L900 230 L1000 320 L1000 430Z" fill="#7c93ad"/>
    <path d="M390 120 L345 185 L372 175 L395 196 L420 170 L440 190Z M640 190 L612 232 L636 226 L656 240 L668 222Z" fill="#ffffff"/>
    <path d="${ridge(W, 470, 440, 120, 14, 11)}" fill="#4a6b56"/>
    <path d="${ridge(W, 480, 470, 60, 25, 23)}" fill="#2e4d3c"/>
    <rect y="470" width="${W}" height="${H - 470}" fill="url(#lake)"/>
    <g opacity=".25" fill="#ffffff"><rect x="100" y="510" width="220" height="3"/><rect x="520" y="540" width="300" height="3"/><rect x="250" y="590" width="180" height="3"/><rect x="700" y="620" width="160" height="3"/></g>
  </svg>`,
  // Rolling green hills
  'faq-sample-3': (H = 667) => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd3f0"/><stop offset="1" stop-color="#eaf7ff"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#sky)"/>
    <circle cx="820" cy="120" r="55" fill="#fff4c2"/>
    <g fill="#fff"><ellipse cx="200" cy="120" rx="80" ry="26"/><ellipse cx="250" cy="105" rx="50" ry="26"/><ellipse cx="560" cy="80" rx="70" ry="20"/></g>
    <path d="M0 360 Q250 260 520 340 T1000 300 V${H} H0Z" fill="#9ccf6b"/>
    <path d="M0 440 Q300 340 620 430 T1000 410 V${H} H0Z" fill="#6fb24a"/>
    <path d="M0 540 Q260 470 560 540 T1000 520 V${H} H0Z" fill="#4d8f35"/>
    <g fill="#2f5d27"><circle cx="160" cy="395" r="24"/><rect x="156" y="405" width="8" height="30"/><circle cx="720" cy="390" r="20"/><rect x="717" y="398" width="6" height="26"/><circle cx="860" cy="470" r="28"/><rect x="855" y="480" width="10" height="36"/></g>
  </svg>`,
  // Night sky over hills
  'faq-sample-4': (H = 667) => {
    seed = 99; let stars = '';
    for (let i = 0; i < 140; i++) stars += `<circle cx="${(rnd() * W).toFixed(0)}" cy="${(rnd() * 380).toFixed(0)}" r="${(rnd() * 1.8 + .4).toFixed(1)}" fill="#fff" opacity="${(rnd() * .6 + .4).toFixed(2)}"/>`;
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
    <defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0d1b3d"/><stop offset=".7" stop-color="#3b3f8c"/><stop offset="1" stop-color="#b06aa8"/></linearGradient></defs>
    <rect width="${W}" height="${H}" fill="url(#sky)"/>${stars}
    <circle cx="760" cy="150" r="48" fill="#fdf3d0"/><circle cx="780" cy="138" r="44" fill="#1b2752" opacity=".0"/>
    <path d="${ridge(W, H, 470, 110, 10, 5)}" fill="#2a2457"/>
    <path d="${ridge(W, H, 540, 70, 18, 17)}" fill="#1a1638"/>
  </svg>`;
  },
};

// Abstract colour compositions for the story template.
const palettes = [
  ['#ffb703', '#fb8500', '#e63946', '#2a9d8f', '#fff1d6'],
  ['#4361ee', '#4cc9f0', '#7209b7', '#f72585', '#eef2ff'],
  ['#2d6a4f', '#95d5b2', '#ffd166', '#ef476f', '#f1faee'],
  ['#264653', '#e9c46a', '#f4a261', '#e76f51', '#fdf6ec'],
];
palettes.forEach((pal, i) => {
  scenes[`story-${i + 1}`] = (H = 750) => {
    seed = 31 + i * 13; let shapes = '';
    for (let k = 0; k < 14; k++) {
      const c = pal[Math.floor(rnd() * 4)], x = rnd() * W, y = rnd() * H, r = 60 + rnd() * 220, o = (.55 + rnd() * .4).toFixed(2);
      shapes += k % 3 === 0
        ? `<rect x="${(x - r / 2).toFixed(0)}" y="${(y - r / 2).toFixed(0)}" width="${r.toFixed(0)}" height="${(r * (.4 + rnd())).toFixed(0)}" rx="28" fill="${c}" opacity="${o}" transform="rotate(${(rnd() * 60 - 30).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`
        : `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(0)}" fill="${c}" opacity="${o}"/>`;
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs><filter id="soft"><feGaussianBlur stdDeviation="6"/></filter></defs>
      <rect width="${W}" height="${H}" fill="${pal[4]}"/><g filter="url(#soft)">${shapes}</g></svg>`;
  };
});

(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  const p = await b.newPage();
  await p.setContent('<canvas id="c"></canvas>');
  for (const [name, fn] of Object.entries(scenes)) {
    const svg = fn();
    const data = await p.evaluate(async (svg) => {
      const img = new Image();
      img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      await img.decode();
      const c = document.getElementById('c');
      c.width = img.width; c.height = img.height;
      c.getContext('2d').drawImage(img, 0, 0);
      return c.toDataURL('image/webp', 0.86);
    }, svg);
    fs.writeFileSync(`${out}/${name}.webp`, Buffer.from(data.split(',')[1], 'base64'));
    console.log(name, fs.statSync(`${out}/${name}.webp`).size);
  }
  await b.close();
})();
