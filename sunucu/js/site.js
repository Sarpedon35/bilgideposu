/* Site kabuğu: yönlendirme, ders sayfaları, uygulama çalıştırıcı, ilerleme kaydı */
'use strict';
const ANAHTAR = 'sunucu.v1';
const kayit = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { /* bozuk ya da kapalı depolama */ } return Object.assign({ u: {}, t: {}, ad: '', tema: '' }, d); })();
const sakla = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { /* özel pencerede kayıt tutulmaz */ } };
const ana = document.getElementById('ana');
const kb = no => BIRIM[+no[0] - 1], gb = id => GOREV.find(g => g.id === id), konuG = no => GOREV.filter(g => g.k === no);
const bitenG = no => konuG(no).filter(g => kayit.u[g.id]).length;
const durum = no => { const t = konuG(no).length, b = bitenG(no), s = kayit.t[no]; return b === t && s ? 'tam' : b || s ? 'yarim' : 'yok'; };
const DURUM = { tam: 'tamamlandı', yarim: 'başlandı', yok: 'başlanmadı' };
const tarih = () => new Date().toLocaleDateString('tr-TR');

/* ---- metin ve şekil çizimi ---- */
const zengin = s => s.split(/(\*\*[^*]+\*\*)/).map(p => p.startsWith('**') ? el('b', null, p.slice(2, -2)) : p);
const agacCiz = a => el('li', null, el('span', null, a[0]), a.length > 1 ? el('ul', null, a.slice(1).map(agacCiz)) : null);
const RAIDS = [['RAID-0', ['A1 A3 A5', 'A2 A4 A6']], ['RAID-1', ['A1 A2 A3', 'A1 A2 A3']], ['RAID-5', ['A1 B1 Pc', 'A2 Pb C1', 'Pa B2 C2']]];
const icerik = x => {
  if (typeof x === 'string') return el('p', null, zengin(x));
  if (x.l) return el('ul', null, x.l.map(i => el('li', null, zengin(i))));
  if (x.n) return el('ol', null, x.n.map(i => el('li', null, zengin(i))));
  if (x.t) return el('div', { class: 'tablo', tabIndex: 0, role: 'region', 'aria-label': 'Tablo: ' + x.t[0].filter(Boolean).join(', ') }, el('table', null, el('thead', null, el('tr', null, x.t[0].map(h => el('th', null, h)))), el('tbody', null, x.t.slice(1).map(r => el('tr', null, r.map((c, i) => i ? el('td', null, zengin(c)) : el('th', { scope: 'row' }, c)))))));
  if (x.akis) return el('ol', { class: 'akis' }, x.akis.map(a => el('li', null, el('b', null, a[0]), el('span', null, a[1]))));
  if (x.yigin) return el('div', { class: 'yigin' }, x.yigin.map(y => el('figure', null, el('figcaption', null, y[0]), y.slice(1).map(k => el('div', { class: /ipervizör/.test(k) ? 'vur' : null }, k)))));
  if (x.raid) return el('div', { class: 'raid' }, RAIDS.map(([a, d]) => el('figure', null, el('figcaption', null, a), el('div', null, d.map(k => el('div', { class: 'disk' }, k.split(' ').map(b => el('span', { class: b[0] === 'P' ? 'es' : null }, b))))))));
  if (x.agac) return el('ul', { class: 'agac' }, agacCiz(x.agac));
  if (x.kod) return el('pre', null, x.kod.join('\n'));
};

/* ---- ana sayfa ---- */
function anaSayfa() {
  const top = GOREV.length, bit = GOREV.filter(g => kayit.u[g.id]).length, sira = GOREV.find(g => !kayit.u[g.id]);
  ana.replaceChildren(
    el('section', { class: 'kap giris' },
      el('div', { class: 'giris-m' }, el('h1', null, 'Sunucuyu kur, boz, yeniden kur.'),
        el('p', { class: 'on' }, 'Windows Server 2019 konularını sanal bir sunucu odasında öğren. Hiçbir şey yüklemeden tarayıcıda rol kur, disk bağla, ağ yönet.'),
        el('div', { class: 'dugmeler' }, sira ? el('a', { class: 'dugme', href: '#u/' + sira.id }, bit ? 'Kaldığın yerden devam et' : 'İlk uygulamayı aç') : el('a', { class: 'dugme', href: '#karne' }, 'Karneni aç'), el('a', { class: 'dugme ikinci', href: '#serbest' }, 'Serbest laboratuvar')),
        el('p', { class: 'say' }, KONU.length + ' konu, ' + top + ' uygulama. ', bit ? bit + ' uygulamayı tamamladın.' : 'Tamamladığın uygulamanın ışığı yeşil yanar.')),
      el('div', { class: 'kabin' }, el('div', { class: 'kabin-ust', 'aria-hidden': 'true' }, el('i'), el('i'), el('i')),
        BIRIM.map(b => el('section', { class: 'unite', style: '--r:' + b.renk, 'aria-label': b.no + '. öğrenme birimi: ' + b.ad }, el('h2', null, el('span', null, b.no), b.ad),
          el('ul', null, KONU.filter(k => k.no[0] === String(b.no)).map(k => { const d = durum(k.no); return el('li', null, el('a', { href: '#k/' + k.no, class: 'yuva ' + d }, el('i', { class: 'led', 'aria-hidden': 'true' }), el('b', null, k.no), el('span', null, k.ad), el('small', null, bitenG(k.no) + '/' + konuG(k.no).length, el('span', { class: 'gizli' }, ' uygulama, ' + DURUM[d])))); })))))));
}

/* ---- ders sayfası ---- */
function dersSayfasi(no) {
  const i = KONU.findIndex(k => k.no === no), k = KONU[i]; if (!k) return anaSayfa();
  const b = kb(no), on = KONU[i - 1], so = KONU[i + 1];
  ana.replaceChildren(el('article', { class: 'kap ders', style: '--r:' + b.renk },
    el('nav', { class: 'yol', 'aria-label': 'Konum' }, el('a', { href: '#' }, 'Konular'), el('span', null, b.no + '. ' + b.ad)),
    el('header', null, el('h1', null, el('span', { class: 'no' }, k.no), k.ad), el('p', { class: 'on' }, k.ozet), el('p', { class: 'kaynak' }, 'Kitaptaki yeri: ' + k.kitap)),
    el('div', { class: 'ders-iki' },
      el('div', { class: 'metin' }, k.b.map(([h, ...x]) => el('section', null, el('h2', null, h), x.map(icerik))), el('aside', { class: 'dikkat' }, el('h2', null, 'Sık yapılan hata'), el('p', null, zengin(k.hata)))),
      el('aside', { class: 'uygl', 'aria-label': 'Uygulamalar' }, el('h2', null, 'Uygulamalar'), el('ul', null, konuG(no).map(gorevBag)))),
    testCiz(k),
    el('nav', { class: 'onson', 'aria-label': 'Konular arasında geçiş' }, on ? el('a', { href: '#k/' + on.no }, el('small', null, 'Önceki konu'), on.ad) : el('span'), so ? el('a', { href: '#k/' + so.no }, el('small', null, 'Sonraki konu'), so.ad) : el('span'))));
}
const gorevBag = g => el('li', null, el('a', { href: '#u/' + g.id, class: 'gorevb' + (kayit.u[g.id] ? ' tam' : '') }, el('i', { class: 'led', 'aria-hidden': 'true' }), el('span', null, el('b', null, g.ad), el('small', null, kayit.u[g.id] ? 'Tamamlandı' : g.ozel ? 'Etkileşimli alıştırma' : g.hedef.length + ' hedef'))));
function testCiz(k) {
  const kok = el('section', { class: 'test' }); let ver;
  const ciz = () => {
    ver = {}; const son = el('p', { class: 'test-son', role: 'status' });
    kok.replaceChildren(el('h2', null, 'Kendini dene'), kayit.t[k.no] ? el('p', { class: 'kaynak' }, 'En iyi sonucun: ' + kayit.t[k.no] + ' / ' + k.soru.length) : '',
      el('ol', null, k.soru.map(([s, sec, ac], n) => { const g = el('p', { class: 'geri', role: 'status' }), dogru = sec[0];
        const li = el('li', null, el('fieldset', null, el('legend', null, (n + 1) + '. ' + s), el('div', { class: 'sikler' }, karistir(sec).map(x => el('button', { type: 'button', onclick: e => {
          if (ver[n] != null) return; ver[n] = x === dogru; li.querySelectorAll('.sikler button').forEach(b => { b.disabled = true; if (b.textContent === dogru) b.classList.add('dogru'); }); if (x !== dogru) e.currentTarget.classList.add('yanlis');
          g.textContent = (x === dogru ? 'Doğru. ' : 'Yanlış. Doğru yanıt: ' + dogru + '. ') + ac;
          if (Object.keys(ver).length === k.soru.length) { const d = Object.values(ver).filter(Boolean).length; kayit.t[k.no] = Math.max(kayit.t[k.no] || 0, d); if (!kayit.t[k.no]) kayit.t[k.no] = 0; sakla(); son.replaceChildren(d + ' / ' + k.soru.length + ' doğru. ', el('button', { type: 'button', class: 'baglanti', onclick: ciz }, 'Yeniden çöz')); }
        } }, x)))), g); return li; })), son);
  };
  ciz(); return kok;
}

/* ---- uygulama ekranı ---- */
let oturumNo = 0;
function uygulama(g) {
  const serbest = g === SERBEST, k = !serbest && KONU.find(x => x.no === g.k), renk = k ? kb(g.k).renk : '#e2711d', benim = ++oturumNo;
  const lab = el('div', { class: 'lab' }), kutu = el('div', { class: 'lab-kutu' + (g.ozel ? ' ozel' : '') }, g.ozel ? null : lab), hedefler = el('ol', { class: 'hedefler' }), say = el('span', { class: 'h-say' }), sirad = el('span', { class: 'h-sira' });
  const mesaj = el('p', { class: 'g-durum', role: 'status' });
  let ok = new Set(), demo = false, dur = false, bitti = false;
  const hedefCiz = () => {
    const l = g.hedef || []; const ac = [...hedefler.querySelectorAll('details')].map(d => d.open);
    hedefler.replaceChildren(...l.map((h, i) => el('li', { class: ok.has(i) ? 'tam' : null }, el('span', { class: 'led', 'aria-hidden': 'true' }), el('div', null, el('span', null, h[0], ok.has(i) ? el('span', { class: 'gizli' }, ' (tamamlandı)') : null), ok.has(i) ? null : el('details', { open: !!ac[i] }, el('summary', null, 'İpucu'), el('p', null, h[2]))))));
    say.textContent = l.length ? ok.size + '/' + l.length : ''; const s = l.findIndex((h, i) => !ok.has(i)); sirad.textContent = s >= 0 ? l[s][0] : 'Bütün hedefler tamam';
  };
  const tamam = () => {
    if (bitti) return; bitti = true;
    if (demo) { mesaj.textContent = 'Gösterim bitti. Şimdi "Baştan başla" düğmesine tıkla ve kendin yap.'; return; }
    kayit.u[g.id] = kayit.u[g.id] || tarih(); sakla(); mesaj.textContent = 'Uygulama tamamlandı.';
    const so = GOREV[GOREV.indexOf(g) + 1];
    setTimeout(() => { if (benim !== oturumNo || demo) return;
      const d = el('dialog', { class: 'bitti', 'aria-labelledby': 'bitti-b' }, el('span', { class: 'led', 'aria-hidden': 'true' }), el('h2', { id: 'bitti-b' }, 'Uygulama tamamlandı'), el('p', null, g.ad), el('div', { class: 'dugmeler' }, so ? el('a', { class: 'dugme', href: '#u/' + so.id, onclick: () => d.close() }, 'Sıradaki: ' + so.ad) : null, el('a', { class: 'dugme ikinci', href: '#k/' + g.k, onclick: () => d.close() }, 'Konuya dön'), el('button', { type: 'button', class: 'baglanti', onclick: () => d.close() }, 'Ekranı incele')));
      d.addEventListener('close', () => d.remove()); ana.append(d); d.showModal(); }, 900 * L.hiz);
  };
  lab.addEventListener('click', () => setTimeout(() => { if (L.S && L.denetle && benim === oturumNo) L.denetle(); }, 0));
  const kur = () => {
    ok = new Set(); bitti = false; dur = true; mesaj.textContent = '';
    if (g.ozel) { kutu.replaceChildren(); L.dur(); uygulama.deney = DENEY[g.ozel](kutu, tamam); return; }
    const S = yeniDurum(); L.dur(); L.S = S; if (g.kur) g.kur(S);
    L.denetle = () => { let y = false; g.hedef.forEach((h, i) => { if (ok.has(i)) return; let t = false; try { t = h[1](L.S); } catch (e) { t = false; } if (t) { ok.add(i); y = true; } }); if (y) { hedefCiz(); if (ok.size === g.hedef.length) tamam(); } };
    L.basla(lab, S); hedefCiz();
  };
  const izle = el('button', { type: 'button', class: 'dugme ikinci kucuk', onclick: async () => {
    if (demo && !dur) { dur = true; return; }
    kur(); demo = true; dur = false; izle.textContent = 'Gösterimi durdur'; mesaj.textContent = 'Çözüm oynatılıyor. İmleci izle.'; lab.classList.add('oynuyor');
    let s = false; try { s = await L.oynat(g.coz, { ara: 620, durdu: () => dur || benim !== oturumNo }); } catch (e) { console.error(e); }
    if (benim !== oturumNo) return; izle.textContent = 'Çözümü izle'; lab.classList.remove('oynuyor'); if (!s) mesaj.textContent = 'Gösterim durdu. Kendin yapmak için "Baştan başla" düğmesine tıkla.'; dur = true;
  } }, 'Çözümü izle');
  const panel = el('details', { class: 'panel', open: matchMedia('(min-width:901px)').matches }, el('summary', null, el('span', { class: 'h-ad' }, g.ad), g.hedef && g.hedef.length ? [say, sirad] : null),
    el('div', { class: 'panel-ic' }, el('p', { class: 'yol' }, k ? el('a', { href: '#k/' + g.k }, g.k + ' ' + k.ad) : el('a', { href: '#' }, 'Konular')), el('h1', null, g.ad), el('p', null, g.amac),
      g.bilgi ? el('div', { class: 'bilgi' }, el('h2', null, 'Kullanacağın değerler'), el('ul', null, g.bilgi.map(b => el('li', null, b)))) : null,
      g.hedef && g.hedef.length ? el('h2', null, 'Hedefler') : null, hedefler, mesaj,
      el('div', { class: 'dugmeler' }, el('button', { type: 'button', class: 'dugme kucuk', onclick: () => { demo = false; kur(); } }, 'Baştan başla'), g.coz ? izle : null),
      g.s ? el('p', { class: 'kaynak' }, 'Kitapta: s. ' + g.s + (g.no ? ', ' + g.k[0] + '. birim uygulama ' + g.no : '')) : null));
  const tam = el('button', { type: 'button', class: 'tamekran', onclick: () => { document.fullscreenElement ? document.exitFullscreen() : sahne.requestFullscreen && sahne.requestFullscreen(); } }, 'Tam ekran');
  const sahne = el('div', { class: 'sahne', style: '--r:' + renk }, panel, el('div', { class: 'sag' }, kutu, document.fullscreenEnabled && !g.ozel ? tam : null));
  document.body.classList.add('uyg'); ana.replaceChildren(sahne); hedefCiz(); kur();
  uygulama.test = () => ({ ok: ok.size, n: (g.hedef || []).length, bitti });
}

/* ---- karne ve öğretmen ---- */
function karne() {
  const bit = GOREV.filter(g => kayit.u[g.id]).length, y = Math.round(bit * 100 / GOREV.length);
  ana.replaceChildren(el('section', { class: 'kap karne' }, el('h1', null, 'Karne'), el('div', { class: 'k-ust' }, el('div', { class: 'k-ad' }, el('label', { for: 'ad' }, 'Ad soyad'), el('input', { id: 'ad', value: kayit.ad, autocomplete: 'off', oninput: e => { kayit.ad = e.target.value; sakla(); } })), el('p', null, el('b', { class: 'buyuk' }, bit + ' / ' + GOREV.length), ' uygulama, %' + y), el('p', { class: 'kaynak' }, 'Tarih: ' + tarih())),
    el('p', { class: 'yazma' }, 'İlerlemen yalnızca bu tarayıcıda saklanır. Öğretmenine vermek için yazdır ya da PDF olarak kaydet.'), el('div', { class: 'dugmeler yazma' }, el('button', { class: 'dugme', type: 'button', onclick: () => print() }, 'Yazdır'), el('button', { class: 'dugme ikinci', type: 'button', onclick: () => { if (confirm('Bütün ilerlemen silinsin mi? Bu işlem geri alınamaz.')) { kayit.u = {}; kayit.t = {}; sakla(); karne(); } } }, 'İlerlemeyi sıfırla')),
    BIRIM.map(b => el('section', { style: '--r:' + b.renk }, el('h2', null, b.no + '. ' + b.ad), el('div', { class: 'tablo', tabIndex: 0, role: 'region', 'aria-label': b.ad }, el('table', null, el('thead', null, el('tr', null, ['Konu', 'Tamamlanan uygulama', 'Test'].map(t => el('th', null, t)))), el('tbody', null, KONU.filter(k => k.no[0] === String(b.no)).map(k => el('tr', null, el('th', { scope: 'row' }, el('a', { href: '#k/' + k.no }, k.no + ' ' + k.ad)), el('td', null, bitenG(k.no) + ' / ' + konuG(k.no).length), el('td', null, kayit.t[k.no] == null ? '-' : kayit.t[k.no] + ' / ' + k.soru.length))))))))));
}
function ogretmen() {
  ana.replaceChildren(el('section', { class: 'kap karne' }, el('h1', null, 'Öğretmen köşesi'), el('div', { class: 'metin' }, el('h2', null, 'Derste kullanım'),
    el('ul', null, ['Uygulamalar kitaptaki uygulamalarla aynı adları, adresleri ve değerleri kullanır. Kitapta karşılığı olmayan ek uygulamalarda ilgili konunun sayfası verilir.', 'Sanal bilgisayarla yapılan uygulamalarda "Çözümü izle" düğmesi adımları imleçle gösterir. Projeksiyonda anlatım için kullanabilirsiniz. İzlenen çözüm, öğrencinin karnesinde tamamlanmış sayılmaz.', 'İlerleme öğrencinin tarayıcısında tutulur, bir yere gönderilmez. Karne sayfası yazdırılabilir ya da PDF olarak kaydedilebilir.', 'Ortak bilgisayarlarda önceki öğrencinin kaydını karne sayfasından sıfırlayabilirsiniz.'].map(t => el('li', null, t))),
    el('h2', null, 'Simülasyonun sınırları'), el('p', null, 'Ekranlar Windows Server 2019’un davranışını öğretim için sadeleştirir. Kurulum ve yeniden başlatma birkaç saniye sürer, seçeneklerin bir bölümü gösterilmez. Oturum açma ekranında parola öğrencinin yerine yazılır. Sanal makine ya da gerçek sunucu varsa simülasyon ön hazırlık olarak kullanılabilir.')),
    el('h2', null, 'Konu ve uygulama listesi'), el('div', { class: 'tablo', tabIndex: 0, role: 'region', 'aria-label': 'Konu ve uygulama listesi' }, el('table', null, el('thead', null, el('tr', null, ['Konu', 'Kitap bölümü', 'Uygulamalar (kitap sayfası)'].map(t => el('th', null, t)))), el('tbody', null, KONU.map(k => el('tr', null, el('th', { scope: 'row' }, el('a', { href: '#k/' + k.no }, k.no + ' ' + k.ad)), el('td', null, k.kitap), el('td', null, el('ul', { class: 'sade-l' }, konuG(k.no).map(g => el('li', null, el('a', { href: '#u/' + g.id }, g.ad), ' (s. ' + g.s + ')')))))))))));
}

/* ---- yönlendirme ve tema ---- */
function git(ilk) {
  oturumNo++; L.dur(); document.body.classList.remove('uyg');
  const [s, a] = location.hash.slice(1).split('/').map(decodeURIComponent);
  const g = s === 'u' && gb(a);
  let baslik = 'Sunucu İşletim Sistemleri 11';
  if (g) { uygulama(g); baslik = g.ad; } else if (s === 'serbest') { uygulama(SERBEST); baslik = SERBEST.ad; } else if (s === 'k') { dersSayfasi(a); baslik = (KONU.find(k => k.no === a) || {}).ad || baslik; } else if (s === 'karne') { karne(); baslik = 'Karne'; } else if (s === 'ogretmen') { ogretmen(); baslik = 'Öğretmen köşesi'; } else anaSayfa();
  document.title = baslik + (baslik.startsWith('Sunucu İ') ? '' : ' | Sunucu İşletim Sistemleri 11');
  document.querySelectorAll('#menu a').forEach(x => x.getAttribute('href') === '#' + s ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  scrollTo(0, 0); if (ilk !== true) ana.focus({ preventScroll: true });
}
const temaD = document.getElementById('tema');
const koyuMu = () => kayit.tema ? kayit.tema === 'koyu' : matchMedia('(prefers-color-scheme:dark)').matches;
const temaCiz = () => { if (kayit.tema) document.documentElement.dataset.tema = kayit.tema; temaD.textContent = koyuMu() ? 'Açık tema' : 'Koyu tema'; };
temaD.onclick = () => { kayit.tema = koyuMu() ? 'acik' : 'koyu'; sakla(); temaCiz(); };
temaCiz(); addEventListener('hashchange', git); git(true);
