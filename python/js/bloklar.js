/* bloklar.js: ders sayfasındaki parçalar (örnek, tahmin, görev, sıralama, akış şeması...). */
const sekme = (adlar, sec, etiket) => {
  const k = h('div.sekmeler', { role: 'group', 'aria-label': etiket || 'Örnekler' });
  adlar.forEach((a, i) => k.append(h('button', { type: 'button', 'aria-pressed': i === 0, onclick: e => { $$('button', k).forEach(b => b.setAttribute('aria-pressed', b === e.currentTarget)); sec(i); } }, a)));
  return k;
};
const etiket = (ad, sinif) => h('span.etiket' + (sinif ? '.' + sinif : ''), ad);

/* Görev kutusu: dersteki görevler ve projeler ortak kullanır */
function gorevKutusu(g, anahtar, xp) {
  let deneme = 0, ipucu = 0;
  const sonuc = h('div.denetim', { role: 'status', hidden: true });
  const bDen = h('button.dugme.denetle', { type: 'button', onclick: denetle }, ikon('tik'), 'Denetle');
  const ed = Editor({ kod: g.k, baslangic: durum.kod[anahtar], dosyalar: g.dosyalar, ekDugme: bDen, degisti: k => { if (k !== g.k) durum.kod[anahtar] = k; else delete durum.kod[anahtar]; clearTimeout(ed0); ed0 = setTimeout(kaydet, 500); } });
  const liste = h('ol.ipuclari'), bIp = h('button.dugme.hafif', { type: 'button', onclick: () => { if (ipucu < g.ipucu.length) liste.append(h('li', g.ipucu[ipucu++])); guncelle(); } }, ikon('ampul'), 'İpucu al');
  const coz = h('div', { hidden: true }), bCoz = h('button.metin', { type: 'button', hidden: true, onclick: () => { coz.hidden = !coz.hidden; bCoz.textContent = coz.hidden ? 'Çözümü göster' : 'Çözümü gizle'; } }, 'Çözümü göster');
  coz.append(h('p.kucuk', 'Tek doğru yol bu değil. Seninki de çalışıyorsa doğrudur.'), kodKutusu(g.c));
  function guncelle() { bIp.hidden = ipucu >= g.ipucu.length; bCoz.hidden = !(ipucu >= g.ipucu.length || deneme >= 2 || yapildi(anahtar)); }
  async function denetle() {
    bDen.disabled = true; sonuc.hidden = false; sonuc.className = 'denetim'; sonuc.textContent = 'Pito kodunu deniyor…';
    try {
      await motorYukle();
      const r = await Motor.denetle(ed.kod(), Object.assign({}, g, { tuval: g.kaplumbaga ? ed.tuvalAl : null }));
      deneme++;
      sonuc.className = 'denetim ' + (r.ok ? 'dogru' : 'yanlis');
      sonuc.textContent = r.ok ? secRast(['Tertemiz çalışıyor, eline sağlık!', 'Doğru! Pito kuyruğuyla alkışlıyor.', 'Oldu bu iş. Sıradakine hazırsın.']) : r.mesaj;
      if (r.ok) { kutu.classList.add('bitti'); if (kazan(anahtar, xp, 'Görev tamam.')) konfeti(); }
    } catch (e) { sonuc.textContent = 'Python motoru yüklenemedi. Sayfayı yenileyip tekrar dene.'; }
    bDen.disabled = false; guncelle();
  }
  const kutu = h('div', ed.kok, sonuc, h('div.yardim', bIp, bCoz), liste, coz);
  if (yapildi(anahtar)) kutu.classList.add('bitti');
  guncelle(); kutu.durdur = ed.durdur; return kutu;
}
let ed0;

/* Tablo hücresi kod mu, düz yazı mı? */
const kodMu = x => /^(git|import|from) /.test(x) || (/[=<>(){}[\]*]|^["'#-]/.test(x) && !/[a-zçğıöşü]{2,}\)? \(?[a-zçğıöşü]{2,}/i.test(x) && !/^[^"]* (gerekir|ile)/.test(x));

const BLOK = {
  p: b => h('div.metin-blok', { html: b.h }),
  not: b => h('aside.bilgi', h('h3', b.b), h('p', { html: b.h })),
  liste: b => h('div.denetim-listesi', h('h3', b.b), h('ul', b.o.map(x => h('li', ikon('tik'), h('span', x))))),
  tablo: b => h('div.tablo', { tabindex: 0, role: 'region', 'aria-label': 'Tablo: ' + b.b.filter(Boolean).join(', ') }, h('table', h('thead', h('tr', b.b.map(x => h('th', { scope: 'col' }, x)))), h('tbody', b.r.map(r => h('tr', r.map(x => h('td', kodMu(x) ? h('code', x) : x))))))),
  ikili: b => h('div.ikili', [b.sol, b.sag].map(([a, k], i) => h('figure', h('figcaption', a), i ? kodKutusu(k) : h('pre.duz-kod', { tabindex: 0 }, k)))),
  kod: b => {
    let ed; const v = b.v;
    const ust = v.length > 1 ? sekme(v.map(x => x.ad), i => ed.yukle(v[i].k, v[i].g, v[i].dosyalar)) : null;
    ed = Editor({ kod: v[0].k, girdi: v[0].g, dosyalar: v[0].dosyalar, ust, calisti: () => kazan('ilk-kod', 5, 'İlk kodunu çalıştırdın!') });
    const e = h('section.ornek', { 'aria-label': 'Örnek kod' }, ed.kok, b.not ? h('p.dene', h('b', 'Kurcala: '), b.not) : null); e.durdur = ed.durdur; return e;
  },
  tahmin: (b, a) => {
    const cev = h('p.cevap', { role: 'status' });
    const sec = h('div.secenekler', b.s.map((s, i) => h('button', { type: 'button', onclick: e => {
      const d = i === b.d; $$('button', sec).forEach((x, j) => { x.disabled = d; x.classList.toggle('dogru', d && j === i); });
      if (!d) { e.currentTarget.classList.add('yanlis'); e.currentTarget.disabled = true; }
      cev.textContent = d ? b.a : 'Bu değil. Kodu satır satır, parmağınla izleyerek bir daha oku.';
      if (d) kazan(a, 5, 'Doğru tahmin.');
    } }, s)));
    return h('section.tahmin', h('div.sol', etiket('Tahmin et'), h('h3', 'Bu kod ne yazdırır?'), kodKutusu(b.k)), h('div', sec, cev));
  },
  gorev: (b, a) => { const k = gorevKutusu(b, a, 20); const e = h('section.gorev', h('header', etiket('Görev', 'dolu'), h('span', '20 puan')), h('p.yonerge', { html: b.m }), k); e.durdur = k.durdur; return e; },
  sirala: (b, a) => {
    let kalan = karistir(b.a.map((x, i) => i)), dizi = []; if (kalan.every((x, i) => x === i)) kalan.reverse();
    const ust = h('ol.dizi'), alt = h('div.havuz'), son = h('p.cevap', { role: 'status' });
    function ciz() {
      ust.replaceChildren(...dizi.map(i => h('li', h('button', { type: 'button', title: 'Geri al', onclick: () => { dizi = dizi.filter(x => x !== i); kalan.push(i); son.textContent = ''; ciz(); } }, b.a[i]))));
      ust.classList.toggle('bos', !dizi.length); alt.replaceChildren(...kalan.map(i => h('button', { type: 'button', onclick: () => { kalan = kalan.filter(x => x !== i); dizi.push(i); ciz(); if (!kalan.length) bak(); } }, b.a[i])));
    }
    function bak() { const y = dizi.findIndex((x, i) => x !== i); if (y < 0) { son.textContent = 'Doğru sıra! ' + b.s; ust.classList.add('tamam'); $$('button', ust).forEach(x => x.disabled = true); kazan(a, 5, 'Sıra tamam.'); } else son.textContent = `${y + 1}. adımdan itibaren sıra karışmış. Yanlış adıma dokunup geri al.`; }
    ciz(); return h('section.etkinlik', etiket('Sıraya diz'), h('p.yonerge', b.m), h('p.kucuk', 'Adımlara doğru sırayla dokun.'), ust, alt, son);
  },
  kutu: (b, a) => {
    const sira = karistir(b.o); let i = 0, hata = 0;
    const kart = h('div.kart-soru', { role: 'status' }), son = h('p.cevap', { role: 'status' }), say = h('span.kucuk');
    const kutular = h('div.kutular', { style: `--n:${b.k.length}` }, b.k.map((ad, n) => h('div.kova', h('button', { type: 'button', onclick: () => sec(n) }, ad), h('ul'))));
    function goster() { if (i < sira.length) { kart.textContent = sira[i][0]; say.textContent = `${i + 1} / ${sira.length}`; kart.style.animation = 'none'; void kart.offsetWidth; kart.style.animation = ''; } else { kart.hidden = true; say.textContent = ''; $$('button', kutular).forEach(x => x.disabled = true); son.textContent = hata ? `Hepsi yerinde! ${hata} kez şaşırdın, sorun değil.` : 'Hepsi ilk seferde doğru!'; kazan(a, 5, 'Hepsi yerinde.'); } }
    function sec(n) {
      if (i >= sira.length) return;
      if (sira[i][1] === n) { $('ul', kutular.children[n]).append(h('li', sira[i][0])); son.textContent = ''; i++; goster(); }
      else { hata++; son.textContent = `“${sira[i][0]}” buraya uymuyor. Bir daha düşün.`; if (!azHareket()) kart.animate([{ transform: 'none' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], 220); }
    }
    goster(); return h('section.etkinlik', h('div.ustsatir', etiket('Yerine koy'), say), h('p.yonerge', b.m), kart, kutular, son);
  },
  iz: b => {
    const A = IZLER[b.id]; let i = 0;
    const kod = h('ol.iz-kod', b.k.split('\n').map(s => h('li', { html: renklendir(s) || ' ' }))), kutular = h('div.iz-kutular'), cik = h('pre.iz-cikti'), acik = h('p.kucuk', { role: 'status' });
    const geri = h('button.dugme.hafif', { type: 'button', onclick: () => git(i - 1) }, ikon('sol'), 'Geri'), ileri = h('button.dugme', { type: 'button', onclick: () => git(i + 1) }, 'İlerlet', ikon('sag'));
    function git(n) {
      i = Math.max(0, Math.min(A.length - 1, n)); const [s, g, y, f, c, d] = A[i], o = A[i - 1];
      [...kod.children].forEach((e, j) => e.classList.toggle('aktif', j + 1 === s));
      const ciz = (v, on, bas) => Object.keys(v).length || bas ? h('div', bas ? h('b', bas) : null, Object.entries(v).map(([k, x]) => h('span.degisken' + (!on || on[k] !== x ? '.yeni' : ''), h('small', k), h('code', x.replace(/^'(.*)'$/, '"$1"'))))) : null;
      kutular.replaceChildren(...[ciz(g, o && o[1]), y ? ciz(y, o && o[2], f + '() içinde') : null].filter(Boolean)); if (!kutular.children.length) kutular.append(h('span.kucuk', 'Henüz değişken yok.'));
      cik.textContent = c || ' '; acik.textContent = s === 0 ? 'Program bitti.' : d ? `${f}() ${d === 'None' ? 'bitti, geriye değer vermedi.' : d + ' değerini geri veriyor.'}` : `Sırada ${s}. satır var.`;
      geri.disabled = i === 0; ileri.disabled = i === A.length - 1;
    }
    git(0); return h('section.etkinlik.iz', etiket('Adım adım izle'), h('div.iz-govde', kod, h('div', h('h4', 'Kutular (değişkenler)'), kutular, h('h4', 'Ekran'), cik)), h('div.dugmeler', geri, ileri, acik));
  },
  mantik: () => {
    const d = [true, false], out = h('div.mantik-sonuc');
    const bs = ['a', 'b'].map((ad, i) => h('button', { type: 'button', onclick: () => { d[i] = !d[i]; ciz(); } }));
    function ciz() {
      const T = x => x ? 'True' : 'False'; bs.forEach((x, i) => { x.textContent = `${'ab'[i]} = ${T(d[i])}`; x.className = 'salter ' + (d[i] ? 'acik' : ''); x.setAttribute('aria-pressed', d[i]); });
      out.replaceChildren(...[['a and b', d[0] && d[1]], ['a or b', d[0] || d[1]], ['not a', !d[0]]].map(([k, v]) => h('div' + (v ? '.acik' : ''), h('code', k), h('b', T(v)))));
    }
    ciz(); return h('section.etkinlik', etiket('Kurcala'), h('p.yonerge', 'Şalterlere dokun, lambaların nasıl yandığını izle.'), h('div.dugmeler', bs), out);
  },
  semboller: () => h('div.semboller', [['oval', 'Başla / Dur'], ['par', 'Girdi / Çıktı'], ['dik', 'İşlem'], ['kar', 'Karar'], ['ok', 'Akış yönü']].map(([t, a]) => h('figure', { html: `<svg viewBox="0 0 120 70" aria-hidden="true">${t === 'ok' ? '<path class="cizgi" d="M15 35h82M82 20l18 15-18 15"/>' : sekil(t, 60, 35, 100, 50)}</svg><figcaption>${a}</figcaption>` }))),
  akis: b => akisSemasi(AKISLAR[b.id]),
  markdown: b => {
    const on = h('div.md-on', { 'aria-label': 'Önizleme', role: 'region' }), t = h('textarea', { rows: 14, 'aria-label': 'Markdown metni', spellcheck: 'false', oninput: () => on.innerHTML = markdown(t.value) }); t.value = b.k; on.innerHTML = markdown(b.k);
    return h('section.etkinlik', etiket('Canlı önizleme'), h('div.md', t, on), h('div.dugmeler', h('button.dugme.hafif', { type: 'button', onclick: async () => { try { await navigator.clipboard.writeText(t.value); bildir('README metni kopyalandı.'); } catch (e) { t.select(); } } }, ikon('kopya'), 'Metni kopyala')));
  },
  traceback: () => {
    const s = [['Traceback (most recent call last):', 'Rapor burada başlıyor. “En son yapılan iş en altta” diyor.'], ['  File "pizza.py", line 7, in <module>', 'Programın 7. satırından yola çıkılmış.'], ['    pay = bol(24, 0)', 'O satırda yazan kod: bol fonksiyonu 0 ile çağrılmış.'], ['  File "pizza.py", line 2, in bol', 'Hata bol fonksiyonunun içinde, 2. satırda patlamış.'], ['    return dilim / kisi', 'Suçlu satır tam olarak bu.'], ['ZeroDivisionError: division by zero', 'ÖNCE BURAYI OKU. Hatanın türü ve nedeni: sıfıra bölme.']];
    const a = h('p.cevap', { role: 'status' }), k = h('div.tb', s.map(([x, y]) => h('button', { type: 'button', onclick: e => { $$('button', k).forEach(b => b.classList.toggle('secili', b === e.currentTarget)); a.textContent = y; } }, x)));
    k.lastChild.classList.add('secili'); a.textContent = s[5][1];
    return h('section.etkinlik', etiket('Satırlara dokun'), h('p.yonerge', 'Gerçek bir traceback. Her satırın ne dediğini öğrenmek için dokun.'), k, a);
  },
};
function markdown(m) {
  const ic = s => kacis(s).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*]+)\*/g, '<i>$1</i>');
  let c = '', l = '';
  for (const s of m.split('\n')) {
    let x; const t = /^- /.test(s) ? 'ul' : /^\d+\. /.test(s) ? 'ol' : '';
    if (l && t !== l) { c += `</${l}>`; l = ''; } if (t && !l) { c += `<${t}>`; l = t; }
    if (t) c += '<li>' + ic(s.replace(/^(- |\d+\. )/, '')) + '</li>';
    else if ((x = s.match(/^(#{1,3}) (.*)/))) c += `<div class="md-h${x[1].length}">${ic(x[2])}</div>`;
    else if (s.trim()) c += '<p>' + ic(s) + '</p>';
  }
  return c + (l ? `</${l}>` : '');
}

/* ---- Akış şemaları ---- */
function sekil(t, x, y, w, b) {
  const a = x - w / 2, u = y - b / 2, r = x + w / 2, d = y + b / 2;
  if (t === 'oval') return `<rect x="${a}" y="${u}" width="${w}" height="${b}" rx="${b / 2}"/>`;
  if (t === 'dik') return `<rect x="${a}" y="${u}" width="${w}" height="${b}" rx="3"/>`;
  if (t === 'par') return `<path d="M${a + 14} ${u}H${r}L${r - 14} ${d}H${a}z"/>`;
  return `<path d="M${x} ${u}L${r} ${y}L${x} ${d}L${a} ${y}z"/>`;
}
const AKISLAR = {
  turnike: { boy: 500, en: 400, d: { B: ['oval', 130, 30, 'BAŞLA'], J: ['par', 130, 110, 'Jetonu al'], K: ['kar', 130, 210, 'Jeton geçerli mi?'], I: ['par', 320, 210, 'İade et'], A: ['dik', 130, 310, 'Turnikeyi aç'], S: ['dik', 130, 390, 'geçen = geçen + 1'], D: ['oval', 130, 468, 'DUR'] },
    o: ['M130 50V86', 'M130 134V166', ['M130 254V286', 'Evet', 148, 272], ['M215 210H254', 'Hayır', 212, 192], 'M320 186V110H222', 'M130 334V366', 'M130 414V446'],
    s: { 'Geçerli jeton': [['B', 'Turnike hazır bekliyor.'], ['J', 'Girdi: jeton atıldı.'], ['K', 'Karar: jeton geçerli. Evet yönüne gidilir.'], ['A', 'İşlem: kilit açıldı.'], ['S', 'Sayaç bir arttı.'], ['D', 'Akış bitti.']], 'Önce sahte jeton': [['B', 'Turnike hazır bekliyor.'], ['J', 'Girdi: sahte bir jeton atıldı.'], ['K', 'Karar: geçerli değil. Hayır yönüne gidilir.'], ['I', 'Çıktı: jeton iade edildi.'], ['J', 'Geri döndük! Bu kez gerçek jeton atıldı.'], ['K', 'Karar: geçerli. Evet yönü.'], ['A', 'İşlem: kilit açıldı.'], ['S', 'Sayaç bir arttı.'], ['D', 'Akış bitti.']] } },
  sayac: { boy: 500, en: 400, d: { B: ['oval', 200, 30, 'BAŞLA'], P: ['dik', 200, 105, 'sayaç = 1'], K: ['kar', 200, 205, 'sayaç <= 3 mü?'], Y: ['par', 200, 305, '“Merhaba” yaz'], A: ['dik', 200, 385, 'sayaç = sayaç + 1'], D: ['oval', 345, 468, 'DUR'] },
    o: ['M200 50V81', 'M200 129V161', ['M200 249V281', 'Evet', 212, 270], 'M200 329V361', 'M115 385H40V205H113', ['M285 205H345V446', 'Hayır', 292, 195]],
    s: { 'Üç tur': [['B', 'Başlıyoruz.'], ['P', 'Başlangıç: sayaç 1 oldu.'], ['K', '1 <= 3 doğru. Döngüye gir.'], ['Y', 'Ekran: Merhaba'], ['A', 'Sayaç 2 oldu.'], ['K', '2 <= 3 doğru. Bir tur daha.'], ['Y', 'Ekran: Merhaba Merhaba'], ['A', 'Sayaç 3 oldu.'], ['K', '3 <= 3 doğru. Eşitlik de sayılır!'], ['Y', 'Ekran: Merhaba Merhaba Merhaba'], ['A', 'Sayaç 4 oldu.'], ['K', '4 <= 3 yanlış. Döngüden çık.'], ['D', 'Üç kez yazıldı, akış bitti.']] } },
};
let okNo = 0;
function akisSemasi(t) {
  const no = ++okNo, ad = Object.keys(t.s); let s = ad[0], i = 0;
  const svg = h('div.akis-svg', { html: `<svg viewBox="0 0 ${t.en} ${t.boy}" role="img" aria-label="Akış şeması"><defs><marker id="ok${no}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z"/></marker></defs>${t.o.map(x => { const [d, y, a, b] = Array.isArray(x) ? x : [x]; return `<path class="cizgi" d="${d}" marker-end="url(#ok${no})"/>` + (y ? `<text class="yon" x="${a}" y="${b}">${y}</text>` : ''); }).join('')}${Object.entries(t.d).map(([k, [tip, x, y, yz]]) => `<g data-d="${k}" class="${tip}">${sekil(tip, x, y, tip === 'oval' ? 120 : tip === 'par' && x > 300 ? 125 : 170, tip === 'kar' ? 86 : tip === 'oval' ? 40 : 46)}<text x="${x}" y="${y + 5}" text-anchor="middle">${kacis(yz)}</text></g>`).join('')}</svg>` });
  const not = h('p.akis-not', { role: 'status' }), say = h('span.kucuk');
  const geri = h('button.dugme.hafif', { type: 'button', onclick: () => git(i - 1) }, ikon('sol'), 'Geri'), ileri = h('button.dugme', { type: 'button', onclick: () => git(i + 1) }, 'İlerlet', ikon('sag'));
  function git(n) { const a = t.s[s]; i = Math.max(0, Math.min(a.length - 1, n)); $$('g[data-d]', svg).forEach(g => g.classList.toggle('aktif', g.dataset.d === a[i][0])); not.textContent = a[i][1]; say.textContent = `Adım ${i + 1} / ${a.length}`; geri.disabled = i === 0; ileri.disabled = i === a.length - 1; }
  git(0);
  return h('section.etkinlik.akis', etiket('Akışı yürüt'), ad.length > 1 ? sekme(ad, n => { s = ad[n]; git(0); }, 'Senaryo seç') : null, h('div.akis-govde', svg, h('div', say, not, h('div.dugmeler', geri, ileri))));
}
