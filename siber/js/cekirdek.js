/* Ortak araçlar: öğe üretici, simgeler, ağ sahnesi, terminal, hazır alıştırma kalıpları, özet (hash) işlevleri */
'use strict';
const el = (t, p, ...c) => {
  const e = document.createElement(t);
  for (const k in p || {}) {
    const v = p[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' || k.includes('-') || k === 'role' || k === 'for' || k === 'colspan' || k === 'list') e.setAttribute(k, v);
    else e[k] = v;
  }
  for (const x of c.flat(9)) if (x != null && x !== false) e.append(x.nodeType ? x : String(x));
  return e;
};
const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* **kalın** ve `kod` işaretlerini öğeye çevirir */
const zengin = s => String(s).split(/(\*\*[^*]+\*\*|`[^`]+`)/).map(p => p.startsWith('**') ? el('b', null, p.slice(2, -2)) : p.startsWith('`') && p.length > 1 ? el('code', null, p.slice(1, -1)) : p);
const sayi = n => n.toLocaleString('tr-TR');

/* 24x24 çizgi simgeler */
const IK = {
  pc: 'M3 4h18v12H3zM9 20h6M12 16v4', sunucu: 'M4 3h16v5H4zM4 10h16v5H4zM4 17h16v4H4zM7 5.5h.1M7 12.5h.1M7 19h.1',
  tel: 'M7 2h10v20H7zM11 19h2', dunya: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18',
  switch: 'M2 8h20v8H2zM6 12h.1M10 12h.1M14 12h.1M18 12h.1', router: 'M3 13h18v6H3zM7 16h.1M11 16h.1M8 13V6M16 13V6',
  duvar: 'M3 4h18v16H3zM3 9.3h18M3 14.6h18M9 4v5.3M15 9.3v5.3M9 14.6V20', kisi: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3-7 8-7s8 3 8 7z',
  goz: 'M2 12c5-8 15-8 20 0-5 8-15 8-20 0zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z', kilit: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4M12 15v2',
  anahtar: 'M8 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 12h9M18 12v4', kapi: 'M6 3h12v18H6zM15 12h.1M3 21h18', kitap: 'M5 3h14v18H5zM8 7h8M8 11h8',
  tup: 'M9 3h6M10 3v7l-5 9a1.5 1.5 0 0 0 1.4 2h11.2a1.5 1.5 0 0 0 1.4-2l-5-9V3M8 15h8', wifi: 'M2 9c6-6 14-6 20 0M5.500 12.500c4-4 9-4 13 0M9 16c2-2 4-2 6 0M12 19.500h.1',
  veri: 'M4 6c0-4 16-4 16 0s-16 4-16 0zM4 6v12c0 4 16 4 16 0V6M4 12c0 4 16 4 16 0', web: 'M3 4h18v16H3zM3 9h18M6 6.500h.1M9 6.500h.1M9 12l-3 2.500L9 17M15 12l3 2.500-3 2.500',
  uyari: 'M12 3l10 18H2zM12 10v5M12 18h.1'
};
const ik = (ad, boy) => {
  const n = 'http://www.w3.org/2000/svg', s = document.createElementNS(n, 'svg'), p = document.createElementNS(n, 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ik'); s.setAttribute('aria-hidden', 'true'); s.style.width = s.style.height = (boy || 24) + 'px';
  p.setAttribute('d', IK[ad] || IK.pc); s.append(p); return s;
};

/* Zamanlayıcılar oturuma bağlıdır; öğrenci sayfadan çıkınca hepsi durur. */
const Z = {
  hiz: 1, no: 0, l: [],
  dur() { Z.no++; Z.l.forEach(clearTimeout); Z.l = []; },
  sonra(ms, f) { const n = Z.no, t = setTimeout(() => n === Z.no && f(), ms * Z.hiz); Z.l.push(t); return t; },
  her(ms, f) { const n = Z.no, t = setInterval(() => n === Z.no ? f() : clearInterval(t), Math.max(4, ms * Z.hiz)); Z.l.push(t); return t; },
  bekle: ms => new Promise(r => Z.sonra(ms, r))
};

/* Ağ sahnesi. d: { kimlik: [x%, y%, simge, ad, alt yazı] }, h: [[a, b]] */
function sahneKur(d, h, yuk) {
  const n = 'http://www.w3.org/2000/svg', svg = document.createElementNS(n, 'svg'), kok = el('div', { class: 'ag', style: '--h:' + (yuk || 280) + 'px' }), dug = {}, hat = {};
  svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none'); svg.setAttribute('aria-hidden', 'true'); kok.append(svg);
  for (const [a, b] of h) { const c = document.createElementNS(n, 'line'); [['x1', d[a][0]], ['y1', d[a][1]], ['x2', d[b][0]], ['y2', d[b][1]]].forEach(([k, v]) => c.setAttribute(k, v)); svg.append(c); hat[a + b] = hat[b + a] = c; }
  for (const k in d) { const [x, y, s, ad, alt] = d[k], m = el('small', null, alt || ''); const e = el('div', { class: 'dugum', style: `left:${x}%;top:${y}%` }, el('span', { class: 'dg-ik' }, ik(s, 30)), el('b', null, ad), m); dug[k] = { e, m }; kok.append(e); }
  return {
    kok,
    alt(k, t) { dug[k].m.textContent = t; },
    durum(k, c) { dug[k].e.className = 'dugum ' + (c || ''); },
    hat(a, b, c) { hat[a + b].setAttribute('class', c || ''); },
    /* Paketi yol boyunca taşır: s.paket(['a','sw','b'], 'SYN', 'iyi') */
    async paket(yol, ad, tur) {
      const p = el('span', { class: 'paket ' + (tur || ''), style: `left:${d[yol[0]][0]}%;top:${d[yol[0]][1]}%` }, ad); kok.append(p); const no = Z.no;
      for (const k of yol.slice(1)) {
        await Z.bekle(30); p.style.transitionDuration = 620 * Z.hiz + 'ms'; p.style.left = d[k][0] + '%'; p.style.top = d[k][1] + '%'; await Z.bekle(640); if (no !== Z.no) return;
      }
      p.classList.add('son'); Z.sonra(260, () => p.remove());
    }
  };
}

/* Terminal. kom(komut, parcalar) metin döndürür; undefined ise "komut bulunamadı" yazılır. */
function terminal({ istem = 'ogrenci@lab:~$', giris, kom, oneri = [] }) {
  const cik = el('div', { class: 'tm-cik', role: 'log', tabIndex: 0, 'aria-label': 'Terminal çıktısı' }), gir = el('input', { type: 'text', spellcheck: false, autocomplete: 'off', autocapitalize: 'off', 'aria-label': 'Komut' });
  const gec = []; let gi = 0;
  const yaz = (t, c) => { cik.append(el('pre', { class: c }, t)); cik.scrollTop = cik.scrollHeight; };
  const calis = s => {
    s = s.trim().replace(/\s+/g, ' '); if (!s) return; gec.push(s); gi = gec.length; yaz(istem + ' ' + s, 'tm-k');
    if (s === 'clear') { cik.replaceChildren(); return; }
    const p = s.replace(/^sudo /, '').split(' '); let r = kom(p.join(' '), p);
    if (r === undefined) r = p[0] === 'help' ? 'Bu laboratuvarda kullanabileceğin komutlar:\n  ' + oneri.join('\n  ') + '\n  clear' : p[0] + ': komut bulunamadı. Kullanabileceğin komutlar için help yaz.';
    if (r) yaz(r);
  };
  gir.addEventListener('keydown', e => { if (e.key === 'ArrowUp' && gi > 0) { gir.value = gec[--gi]; e.preventDefault(); } if (e.key === 'ArrowDown') { gir.value = gec[++gi] || ''; if (gi > gec.length) gi = gec.length; } });
  const kok = el('div', { class: 'tm' }, cik, el('form', { class: 'tm-gir', onsubmit: e => { e.preventDefault(); calis(gir.value); gir.value = ''; } }, el('span', null, istem), gir, el('button', { type: 'submit' }, 'Çalıştır')));
  const dis = el('div', null, kok, oneri.length ? el('div', { class: 'tm-on' }, el('span', null, 'Komutu satıra yaz:'), oneri.map(o => el('button', { type: 'button', onclick: () => { gir.value = o; gir.focus(); } }, o))) : null);
  if (giris) yaz(giris, 'tm-g');
  return { kok: dis, yaz, calis };
}

/* ---- hazır alıştırma kalıpları ---- */
const KALIP = {
  /* Kartları kutulara ayırma. kart: [metin, doğru kutu, açıklama] */
  ayir(k, { soru, kutu, kart }) {
    const D = karistir(kart); let i = 0, hata = 0, kilit = false;
    const say = el('p', { class: 'say' }), met = el('p', { class: 'kart-m', 'aria-live': 'polite' }), kutular = el('div', { class: 'kutular' });
    const yigin = {};
    kutu.forEach(([id, ad, alt]) => { yigin[id] = el('ul'); kutular.append(el('div', { class: 'kutu' }, el('button', { type: 'button', 'data-k': id, onclick: () => sec(id) }, el('b', null, ad), alt ? el('small', null, alt) : null), yigin[id])); });
    const yaz = () => { say.textContent = `Kart ${i + 1} / ${D.length}`; met.textContent = D[i][0]; };
    const sec = id => {
      if (kilit || i >= D.length) return;
      const [m, d, a] = D[i];
      if (id !== d) { hata++; k.geri('Olmadı. ' + (kutu.find(x => x[0] === id)[3] || 'Kartı yeniden oku ve başka bir kutu dene.'), 0); return; }
      kilit = true; yigin[d].append(el('li', null, m)); k.geri('Doğru. ' + a, 1); i++;
      if (i === D.length) { say.textContent = 'Bitti'; met.textContent = hata ? `Bütün kartlar yerinde. ${hata} yanlış deneme yaptın.` : 'Bütün kartları ilk denemede yerleştirdin.'; k.tamam(0); return; }
      Z.sonra(300, () => { kilit = false; yaz(); });
    };
    k.kok.append(el('h2', null, soru), el('div', { class: 'kart' }, say, met), kutular); yaz();
    k.coz = async () => { while (i < D.length) { kutular.querySelector(`[data-k="${D[i][1]}"]`).click(); await Z.bekle(400); } };
  },
  /* Adımları doğru sıraya dizme. adim: [ad, açıklama] */
  sirala(k, { soru, adim, neden }) {
    let n = 0; const ol = el('ol', { class: 'dizi' }), sec = el('div', { class: 'secenekler' });
    karistir(adim).forEach(a => { const b = el('button', { type: 'button', 'data-s': adim.indexOf(a), onclick: () => {
      if (a !== adim[n]) { k.geri(n ? `"${a[0]}" henüz değil. "${adim[n - 1][0]}" bitti; ${neden || 'şimdi hangisi mümkün olur?'}` : `"${a[0]}" ilk adım olamaz. Ondan önce ne gerekir?`, 0); return; }
      n++; b.remove(); ol.append(el('li', null, el('b', null, a[0]), el('span', null, a[1]))); k.geri(n === adim.length ? 'Sıralama tamam.' : 'Doğru.', 1); if (n === adim.length) k.tamam(0); } }, a[0]); sec.append(b); });
    k.kok.append(el('h2', null, soru), sec, ol);
    k.coz = async () => { while (n < adim.length) { sec.querySelector(`[data-s="${n}"]`).click(); await Z.bekle(60); } };
  },
  /* Ayar listesini denetleme. madde: [ad, [seçenekler], doğru sıra, neden, başlangıç sırası] */
  denetle(k, { soru, giris, madde, dugme = 'Ayarları denetle' }) {
    const s = madde.map(([ad, sec, , , bas], i) => el('select', { id: 'dn' + i }, sec.map((o, j) => el('option', { value: j, selected: j === (bas || 0) }, o)))), not = madde.map(() => el('p', { class: 'dn-not' }));
    const dug = el('button', { type: 'button', class: 'dugme', onclick: () => {
      let d = 0; madde.forEach((m, i) => { const ok = +s[i].value === m[2]; d += ok; not[i].textContent = (ok ? 'Uygun. ' : 'Yeniden düşün. ') + m[3]; not[i].className = 'dn-not ' + (ok ? 'iyi' : 'kotu'); });
      k.geri(d === madde.length ? 'Bütün maddeler uygun.' : `${madde.length} maddeden ${d} tanesi uygun. Kırmızı notları oku ve düzelt.`, d === madde.length); if (d === madde.length) k.tamam(0); } }, dugme);
    k.kok.append(el('h2', null, soru), giris ? el('p', null, giris) : '', el('div', { class: 'ayarlar' }, madde.map((m, i) => el('div', { class: 'ayar' }, el('label', { for: 'dn' + i }, m[0]), s[i], not[i]))), dug);
    k.coz = async () => { madde.forEach((m, i) => { s[i].value = m[2]; }); dug.click(); };
  },
  /* Dallanan olay. adim: { m: metin, s: [[seçenek, doğru mu, sonuç]] } */
  senaryo(k, { soru, adim, gosterge }) {
    let i = 0; const yer = el('div'), gun = el('ol', { class: 'gunluk' });
    const ciz = () => { const a = adim[i]; yer.replaceChildren(el('p', { class: 'say' }, a.z || `Karar ${i + 1} / ${adim.length}`), el('p', { class: 'kart-m' }, a.m), el('div', { class: 'secenekler tek' }, karistir(a.s).map(([t, d, r]) => el('button', { type: 'button', 'data-d': d ? 1 : 0, onclick: e => {
      if (!d) { e.currentTarget.disabled = true; k.geri(r, 0); return; }
      k.geri(r, 1); gun.append(el('li', null, el('b', null, (a.z ? a.z + ' ' : '') + t))); if (gosterge) gosterge(i);
      if (++i < adim.length) ciz(); else { yer.replaceChildren(el('p', { class: 'kart-m' }, 'Olay kapandı. Aşağıda verdiğin kararların kaydı var.')); k.tamam(0); } } }, t)))); };
    k.kok.append(el('h2', null, soru), yer, el('h3', null, 'Olay günlüğü'), gun); ciz();
    k.coz = async () => { while (i < adim.length) { yer.querySelector('[data-d="1"]').click(); await Z.bekle(60); } };
  }
};
/* Aç/kapat düğmesi */
const anahtarD = (ad, f, acik) => { const b = el('button', { type: 'button', class: 'sw', role: 'switch', 'aria-checked': String(!!acik), onclick: () => { const v = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', String(v)); f(v); } }, el('i'), el('span', null, ad)); return b; };
const dugmeD = (ad, f, c) => el('button', { type: 'button', class: 'dugme ' + (c || 'ikinci'), onclick: f }, ad);
const tabloD = (bas, sat, c) => el('div', { class: 'tablo ' + (c || ''), tabIndex: 0, role: 'region', 'aria-label': 'Tablo: ' + bas.join(', ') }, el('table', null, el('thead', null, el('tr', null, bas.map(b => el('th', null, b)))), el('tbody', null, sat.map(r => { const { c: rc, h } = Array.isArray(r) ? { h: r } : r; return el('tr', { class: rc }, h.map((x, i) => el('td', { 'data-l': bas[i] || '' }, x))); }))));
/* Kısa yanıt alanı: doğruysa hedefi tamamlar */
const yanitD = (k, i, etiket, dogru, ipucu) => {
  const g = el('input', { type: 'text', id: 'y' + i, autocomplete: 'off', spellcheck: false }), n = s => s.toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
  const f = el('form', { class: 'yanit', 'data-y': dogru[0], onsubmit: e => { e.preventDefault(); if (dogru.some(d => n(d) === n(g.value))) { f.classList.add('tam'); g.readOnly = true; k.geri('Doğru yanıt.', 1); k.tamam(i); } else k.geri(ipucu, 0); } }, el('label', { for: 'y' + i }, etiket), g, el('button', { type: 'submit' }, 'Yanıtla')); return f;
};

/* ---- özet işlevleri (gerçek MD5 ve SHA-256) ---- */
const bayt = s => [...new TextEncoder().encode(s)];
function md5(s) {
  const b = bayt(s), n = b.length, K = [], R = [7, 12, 17, 22, 5, 9, 14, 20, 4, 11, 16, 23, 6, 10, 15, 21]; for (let i = 0; i < 64; i++) K[i] = Math.floor(Math.abs(Math.sin(i + 1)) * 2 ** 32) | 0;
  b.push(128); while (b.length % 64 !== 56) b.push(0); for (let i = 0; i < 8; i++) b.push(i < 4 ? (n * 8 >>> 8 * i) & 255 : 0);
  let H = [0x67452301, 0xefcdab89 | 0, 0x98badcfe | 0, 0x10325476];
  for (let o = 0; o < b.length; o += 64) {
    const M = []; for (let i = 0; i < 16; i++) M[i] = b[o + i * 4] | b[o + i * 4 + 1] << 8 | b[o + i * 4 + 2] << 16 | b[o + i * 4 + 3] << 24; let [A, B, C, D] = H;
    for (let i = 0; i < 64; i++) { const t = i >> 4; let F = [(B & C) | (~B & D), (D & B) | (~D & C), B ^ C ^ D, C ^ (B | ~D)][t]; const g = [i, 5 * i + 1, 3 * i + 5, 7 * i][t] % 16, r = R[t * 4 + i % 4]; F = (F + A + K[i] + M[g]) | 0; A = D; D = C; C = B; B = (B + (F << r | F >>> 32 - r)) | 0; }
    H = H.map((x, i) => (x + [A, B, C, D][i]) | 0);
  }
  return H.map(x => [0, 8, 16, 24].map(k => (x >>> k & 255).toString(16).padStart(2, '0')).join('')).join('');
}
function sha256(s) {
  const b = bayt(s), n = b.length, K = [], H = []; const asal = []; for (let i = 2; asal.length < 64; i++) if (asal.every(a => i % a)) asal.push(i);
  const kes = x => ((x - Math.floor(x)) * 2 ** 32) | 0; asal.forEach((a, i) => { K[i] = kes(Math.cbrt(a)); if (i < 8) H[i] = kes(Math.sqrt(a)); });
  b.push(128); while (b.length % 64 !== 56) b.push(0); for (let i = 7; i >= 0; i--) b.push(i < 4 ? (n * 8 >>> 8 * i) & 255 : 0);
  const d = (x, r) => x >>> r | x << 32 - r;
  for (let o = 0; o < b.length; o += 64) {
    const w = []; for (let i = 0; i < 64; i++) { if (i < 16) w[i] = b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3]; else { const x = w[i - 15], y = w[i - 2]; w[i] = (w[i - 16] + (d(x, 7) ^ d(x, 18) ^ x >>> 3) + w[i - 7] + (d(y, 17) ^ d(y, 19) ^ y >>> 10)) | 0; } }
    let [A, B, C, D, E, F, G, J] = H;
    for (let i = 0; i < 64; i++) { const t = (J + (d(E, 6) ^ d(E, 11) ^ d(E, 25)) + ((E & F) ^ (~E & G)) + K[i] + w[i]) | 0, u = ((d(A, 2) ^ d(A, 13) ^ d(A, 22)) + ((A & B) ^ (A & C) ^ (B & C))) | 0; J = G; G = F; F = E; E = (D + t) | 0; D = C; C = B; B = A; A = (t + u) | 0; }
    [A, B, C, D, E, F, G, J].forEach((x, i) => { H[i] = (H[i] + x) | 0; });
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
}
