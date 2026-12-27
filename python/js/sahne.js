/* sahne.js: Pito, ana sayfadaki kıvrımlı yol ve kilim süsleri. */
const RENK = { mercan: '#f2545b', cini: '#00a19a', kobalt: '#2747c9', gul: '#c2378f', portakal: '#f08a24', mor: '#6a3fb5' };
/* Yılan başı: (0,0) ense, +x yönüne bakar */
const PITO_BAS = `<g class="dil"><path d="M96 4h26l12-8M122 4l12 8" fill="none" stroke="#f2545b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></g>
<path d="M-14-30C6-46 40-54 70-40 96-28 106-8 104 6 102 24 78 40 46 42 18 44 0 40-14 32z" fill="#00a19a" stroke="#25123b" stroke-width="6" stroke-linejoin="round"/>
<path d="M4 0l12-14 12 14-12 14z" fill="#ffcb2e"/><path d="M11 0l5-6 5 6-5 6z" fill="#f2545b"/>
<circle cx="54" cy="-24" r="17" fill="#fff" stroke="#25123b" stroke-width="5"/><circle class="goz" cx="59" cy="-23" r="7" fill="#25123b"/><circle cx="62" cy="-26" r="2.500" fill="#fff"/>
<path d="M62 20c12 4 24 0 31-9" fill="none" stroke="#25123b" stroke-width="5" stroke-linecap="round"/><circle cx="46" cy="14" r="7" fill="#f2545b" opacity=".75"/>`;
const pitoSvg = sinif => `<svg class="pito ${sinif || ''}" viewBox="0 0 220 200" aria-hidden="true"><g stroke="#25123b" stroke-width="6" fill="#00a19a"><ellipse cx="100" cy="168" rx="88" ry="26"/><ellipse cx="100" cy="142" rx="68" ry="24"/><path d="M78 130C50 100 58 66 84 56l38 34c-16 8-14 24-4 42z" stroke-linejoin="round"/></g>
<g fill="#ffcb2e"><path d="M40 170l11-11 11 11-11 11zM94 176l11-11 11 11-11 11zM146 168l11-11 11 11-11 11z"/></g><g fill="#fff"><path d="M70 144l8-8 8 8-8 8zM116 146l8-8 8 8-8 8z"/></g><g fill="#f2545b"><path d="M78 98l8-9 8 9-8 9z"/></g><g transform="translate(86 62) scale(.86)"><g class="bas">${PITO_BAS}</g></g></svg>`;

/* Verilen yol boyunca, kuyrukta incelen desenli gövde üretir */
function govde(d, kalin) {
  const p = document.createElementNS('http://www.w3.org/2000/svg', 'path'); p.setAttribute('d', d);
  const L = p.getTotalLength(), en = s => kalin * Math.min(1, .1 + s / (L * .16) * .9) / 2;
  const nokta = s => { const a = p.getPointAtLength(Math.max(0, s - 1)), b = p.getPointAtLength(Math.min(L, s + 1)), o = p.getPointAtLength(s), t = Math.atan2(b.y - a.y, b.x - a.x); return [o.x, o.y, t]; };
  const kenar = ek => { const u = [], a = []; for (let s = 0; s <= L; s += 9) { const [x, y, t] = nokta(s), w = en(s) + ek; u.push([x + Math.sin(t) * w, y - Math.cos(t) * w]); a.unshift([x - Math.sin(t) * w, y + Math.cos(t) * w]); } return 'M' + u.concat(a).map(q => q.map(n => n.toFixed(1)).join(' ')).join('L') + 'z'; };
  let c = `<path d="${kenar(6)}" fill="#25123b"/><path d="${kenar(0)}" fill="#00a19a"/>`; const r = ['#ffcb2e', '#fff', '#f2545b', '#fff']; let i = 0;
  for (let s = L * .05; s < L - 30; s += kalin * .82) {
    const [x, y, t] = nokta(s), w = en(s) * 1.3, g = t * 180 / Math.PI, k = r[i++ % 4];
    c += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${(w / 26).toFixed(3)})"><path d="M-20 0L0-20 20 0 0 20z" fill="${k}"/><path d="M-9 0L0-9 9 0 0 9z" fill="#25123b"/><path d="M21-12l5-5 5 5-5 5zM21 12l5-5 5 5-5 5z" fill="#0b6f7a"/></g>`;
  }
  return { svg: c, nokta, L };
}
const lale = (x, y, b, r) => `<g transform="translate(${x} ${y}) scale(${b})"><path d="M0 0V-46" stroke="#0b6f5a" stroke-width="6"/><path d="M0-10C-20-14-24-30-22-40-10-34-2-24 0-10zM0-6C18-10 24-24 22-36 10-30 2-20 0-6z" fill="#0b8f6a"/><path d="M-16-84c8 4 10 8 16 18 6-10 8-14 16-18 4 22 2 42-16 42s-20-20-16-42z" fill="${r}"/><path d="M0-90c8 12 8 34 0 46-8-12-8-34 0-46z" fill="#fff" opacity=".35"/></g>`;
function yolHaritasi() {
  const genis = { b: '0 0 1240 540', d: 'M-30 190C90 90 210 100 270 190S330 390 480 380 620 130 760 120 890 400 1000 380 1010 190 1090 170', k: 62, y: [.13, .29, .455, .62, .76, .87], e: ['alt', 'sol', 'alt', 'ust', 'sol', 'alt'] };
  const dar = { b: '0 0 360 860', d: 'M-20 60C60 20 250 20 270 100S70 190 80 280 290 350 280 440 80 510 80 600 250 660 250 750', k: 44, y: [.12, .285, .44, .6, .755, .905], e: ['sag', 'sol', 'sag', 'sol', 'sag', 'sag'] };
  return h('div.harita', [genis, dar].map((t, n) => {
    const [, , W, H] = t.b.split(' ').map(Number), g = govde(t.d, t.k), [bx, by, ba] = g.nokta(g.L), bo = t.k / 62;
    const tepe = n ? `<path class="tepe1" d="M0 790C80 740 200 780 360 730V860H0z"/><path class="tepe2" d="M0 840C120 790 240 830 360 800V860H0z"/>${lale(40, 852, .7, '#f2545b')}${lale(76, 856, .5, '#c2378f')}` : `<path class="tepe1" d="M0 440C160 360 300 470 520 430S900 350 1240 440V540H0z"/><path class="tepe2" d="M0 500C240 440 420 520 700 490S1080 450 1240 500V540H0z"/>${lale(70, 530, 1, '#f2545b')}${lale(118, 536, .75, '#c2378f')}${lale(660, 532, .85, '#f2545b')}${lale(1170, 530, 1.05, '#c2378f')}${lale(1210, 536, .7, '#f2545b')}`;
    return h('div.harita-ic' + (n ? '.dar' : '.genis'), { style: `aspect-ratio:${W}/${H}` },
      h('div', { 'aria-hidden': 'true', html: `<svg viewBox="${t.b}">${tepe}${g.svg}<g transform="translate(${bx} ${by}) rotate(${n ? 20 : ba * 180 / Math.PI * .4}) scale(${bo})"><g class="bas">${PITO_BAS}</g></g></svg>` }),
      BIRIMLER.map((b, i) => { const [x, y] = g.nokta(g.L * t.y[i]), i2 = birimIlerleme(b); return h(`a.durak.${t.e[i]}`, { href: '#birim-' + b.no, style: `left:${x / W * 100}%;top:${y / H * 100}%;--r:${RENK[b.renk]}` }, h('b' + (i2 === 1 ? '.bitti' : ''), i2 === 1 ? ikon('tik') : b.no), h('span', b.ad)); }));
  }));
}
const kilim = () => h('div.kilim', { 'aria-hidden': 'true' });
