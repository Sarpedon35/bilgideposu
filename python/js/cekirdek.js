/* cekirdek.js: küçük yardımcılar, ilerleme kaydı, ikonlar. */
const $ = (s, k) => (k || document).querySelector(s);
const $$ = (s, k) => [...(k || document).querySelectorAll(s)];
/* h('a.dugme', {href:'#'}, 'yazı', başkaÖge) -> HTML ögesi */
function h(tanim, oz, ...cocuk) {
  const [ad, ...sinif] = tanim.split('.');
  const e = document.createElement(ad || 'div');
  if (sinif.length) e.className = sinif.join(' ');
  if (oz && (oz.nodeType || typeof oz !== 'object' || Array.isArray(oz))) { cocuk.unshift(oz); oz = null; }
  for (let [k, v] of Object.entries(oz || {})) {
    if (k.startsWith('aria-') && typeof v === 'boolean') v = String(v);
    if (v == null || v === false) continue;
    if (k === 'html') e.innerHTML = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else e.setAttribute(k, v === true ? '' : v);
  }
  for (const c of cocuk.flat(9)) if (c != null && c !== false) e.append(c.nodeType ? c : String(c));
  return e;
}
const kacis = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function karistir(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const secRast = a => a[Math.floor(Math.random() * a.length)];
const arasi = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const azHareket = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---- İlerleme: yalnızca bu tarayıcıda (localStorage) saklanır ---- */
const DEPO = 'pito-python-1';
const BOS = () => ({ xp: 0, yapilan: {}, test: {}, rekor: {}, kod: {}, ad: '', lab: null });
let durum = BOS();
try { durum = Object.assign(BOS(), JSON.parse(localStorage.getItem(DEPO) || '{}')); } catch (e) { /* depo kapalı: ilerleme bu oturumla sınırlı */ }
function kaydet() { try { localStorage.setItem(DEPO, JSON.stringify(durum)); } catch (e) { /* yer yok ya da depo kapalı */ } }
const SEVIYELER = [[0, 'Yumurta'], [60, 'Yavru yılan'], [200, 'Kıvrımcı'], [450, 'Döngü ustası'], [800, 'Hata avcısı'], [1250, 'Kod ejderi'], [1700, 'Şahmeran']];
function seviye(xp) { let i = 0; while (SEVIYELER[i + 1] && xp >= SEVIYELER[i + 1][0]) i++; const s = SEVIYELER[i + 1]; return { no: i + 1, ad: SEVIYELER[i][1], alt: SEVIYELER[i][0], ust: s ? s[0] : null }; }
const yapildi = k => !!durum.yapilan[k];
/* Bir işi ilk kez bitirene puan verir. Tekrarında puan yok. */
function kazan(anahtar, xp, neden) {
  if (yapildi(anahtar)) return false;
  const once = seviye(durum.xp).no;
  durum.yapilan[anahtar] = 1; durum.xp += xp; kaydet(); puanGoster();
  const s = seviye(durum.xp);
  if (s.no > once) { bildir(`Yeni seviye: ${s.ad}!`, 'seviye'); konfeti(); } else bildir(`+${xp} puan. ${neden || ''}`);
  return true;
}
function puanGoster() {
  const s = seviye(durum.xp), e = $('#puan'); if (!e) return;
  e.querySelector('b').textContent = durum.xp; e.querySelector('span').textContent = s.ad;
  e.setAttribute('aria-label', `${durum.xp} puan, seviye ${s.no}: ${s.ad}. Rozetleri aç`);
}
let bildirZaman;
function bildir(yazi, tur) {
  const k = $('#bildirim'); k.className = 'acik ' + (tur || ''); k.textContent = yazi;
  clearTimeout(bildirZaman); bildirZaman = setTimeout(() => k.className = '', 2800);
}
/* Kilim baklavaları saçılır */
function konfeti() {
  if (azHareket()) return;
  const k = h('div.konfeti', { 'aria-hidden': 'true' });
  const r = ['#ffcb2e', '#00a19a', '#f2545b', '#2747c9', '#c2378f', '#f08a24'];
  for (let i = 0; i < 36; i++) k.append(h('i', { style: `--x:${arasi(-46, 46)}vw;--y:${arasi(-60, -12)}vh;--d:${arasi(0, 200)}ms;--a:${arasi(200, 800)}deg;background:${r[i % 6]}` }));
  document.body.append(k); setTimeout(() => k.remove(), 2200);
}

/* ---- İkonlar ---- */
const IK = {
  oynat: '<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>', dur: '<rect x="6" y="6" width="12" height="12" rx="1.5" fill="currentColor" stroke="none"/>',
  sifir: '<path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v4.5h4.5"/>', kopya: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  lab: '<path d="M9 3h6M10 3v6l-5.5 9.5A1.7 1.7 0 0 0 6 21h12a1.7 1.7 0 0 0 1.5-2.5L14 9V3M7.5 15h9"/>', tik: '<path d="m4.5 12.5 5 5 10-11"/>', carpi: '<path d="M6 6l12 12M18 6 6 18"/>',
  sag: '<path d="M5 12h14M13 6l6 6-6 6"/>', sol: '<path d="M19 12H5M11 6l-6 6 6 6"/>', yukari: '<path d="M12 19V5M6 11l6-6 6 6"/>', asagi: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  ampul: '<path d="M9 18h6M10 21h4M8 14.5A6 6 0 1 1 16 14.5c-.7.7-1 1.300-1 2.500H9c0-1.200-.3-1.800-1-2.500z"/>', gunes: '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  ay: '<path d="M20 14.500A8.500 8.500 0 1 1 9.500 4a7 7 0 0 0 10.500 10.500z"/>', menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', indir: '<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', dosya: '<path d="M6 3h8l4 4v14H6zM14 3v4h4"/>', kilit: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>', yazici: '<path d="M7 9V4h10v5M7 17H4v-7h16v7h-3M7 14h10v6H7z"/>',
};
const ikon = ad => h('span.ik', { 'aria-hidden': 'true', html: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round">${IK[ad]}</svg>` });

/* ---- Python renklendirme ---- */
const PY_ANAHTAR = /^(?:False|None|True|and|as|assert|break|class|continue|def|del|elif|else|except|finally|for|from|global|if|import|in|is|lambda|not|or|pass|raise|return|try|while|with|yield)$/;
const PY_HAZIR = /^(?:print|input|int|float|str|bool|len|range|type|list|dict|sum|min|max|sorted|round|abs|pow|open|enumerate|zip|any|all|isinstance|set|tuple)$/;
function renklendir(k) {
  return k.replace(/(#[^\n]*)|([fFrR]{0,2}(?:"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?))|(\b\d+(?:\.\d+)?\b)|([A-Za-z_ğüşöçıİĞÜŞÖÇâîû][\wğüşöçıİĞÜŞÖÇâîû]*)|([&<>])/g,
    (t, y, m, s, a, o) => y ? `<i class="y">${kacis(y)}</i>` : m ? `<i class="m">${kacis(m)}</i>` : s ? `<i class="s">${s}</i>` : a ? (PY_ANAHTAR.test(a) ? `<i class="a">${a}</i>` : PY_HAZIR.test(a) ? `<i class="h">${a}</i>` : a) : kacis(o));
}
const kodKutusu = (k, sinif) => h('pre.duz-kod' + (sinif ? '.' + sinif : ''), { tabindex: 0, html: '<code>' + renklendir(k) + '</code>' });

/* ---- Python motorunu ilk gerektiğinde yükler ---- */
let motorSozu;
function motorYukle() {
  return motorSozu || (motorSozu = ['lib/skulpt.min.js', 'lib/skulpt-stdlib.js', 'js/motor.js'].reduce((p, s) => p.then(() => new Promise((c, r) => {
    const e = h('script', { src: s }); e.onload = c; e.onerror = () => { motorSozu = null; r(new Error(s + ' yüklenemedi')); }; document.head.append(e);
  })), Promise.resolve()));
}
