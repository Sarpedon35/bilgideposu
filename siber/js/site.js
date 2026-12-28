/* Site kabuğu: yönlendirme, ana sayfa, ders sayfaları, uygulama ekranı, karne, öğretmen köşesi */
'use strict';
const ANAHTAR = 'siber.v1';
const kayit = (() => { let d = {}; try { d = JSON.parse(localStorage.getItem(ANAHTAR)) || {}; } catch (e) { /* bozuk ya da kapalı depolama */ } return Object.assign({ u: {}, t: {}, ad: '', tema: '' }, d); })();
const sakla = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) { /* özel pencerede kayıt tutulmaz */ } };
const ana = document.getElementById('ana'), BAS = 'Siber Güvenlik Temelleri 11';
const birim = no => BIRIM[parseInt(no, 10) - 1], konuU = no => UYG.filter(u => u.k === no), birimK = b => KONU.filter(k => parseInt(k.no, 10) === b.no), biten = l => l.filter(u => kayit.u[u.id]).length;
const tarih = () => new Date().toLocaleDateString('tr-TR');

const icerik = x => {
  if (typeof x === 'string') return el('p', null, zengin(x));
  if (x.l) return el('ul', null, x.l.map(i => el('li', null, zengin(i))));
  if (x.n) return el('ol', null, x.n.map(i => el('li', null, zengin(i))));
  if (x.t) return el('div', { class: 'tablo', tabIndex: 0, role: 'region', 'aria-label': 'Tablo: ' + x.t[0].filter(Boolean).join(', ') }, el('table', null, el('thead', null, el('tr', null, x.t[0].map(h => el('th', null, h)))), el('tbody', null, x.t.slice(1).map(r => el('tr', null, r.map((c, i) => i ? el('td', null, zengin(c)) : el('th', { scope: 'row' }, zengin(c))))))));
  if (x.akis) return el('ol', { class: 'akis' }, x.akis.map(a => el('li', null, el('b', null, a[0]), el('span', null, a[1]))));
  if (x.kod) return el('pre', null, x.kod.join('\n'));
};

/* ---- ana sayfa: her öğrenme birimi okulda bir oda, tamamlanan uygulama odanın ışığını açar ---- */
function anaSayfa() {
  const bit = biten(UYG), sira = UYG.find(u => !kayit.u[u.id]);
  const oda = b => { const ks = birimK(b), us = ks.flatMap(k => konuU(k.no)), n = biten(us), o = n / us.length;
    return el('section', { class: 'oda' + (o === 1 ? ' tam' : ''), style: `--isik:${o}`, 'aria-label': `${b.no}. öğrenme birimi: ${b.ad}` }, el('header', null, el('span', { class: 'lamba', 'aria-hidden': 'true' }), el('span', { class: 'o-ik' }, ik(b.ik, 30)), el('div', null, el('small', null, `${b.no}. birim · ${b.oda}`), el('h2', null, b.ad))),
      el('ul', null, ks.map(k => el('li', null, el('a', { href: '#k/' + k.no }, el('span', null, k.ad), el('small', null, `${biten(konuU(k.no))}/${konuU(k.no).length}`, el('span', { class: 'gizli' }, ' uygulama tamamlandı')))))));
  };
  ana.replaceChildren(el('div', { class: 'gece' }, el('div', { class: 'kap giris' },
    el('div', { class: 'giris-m' }, el('h1', null, 'Okulun ışıklarını yak'), el('p', { class: 'on' }, 'Siber güvenliği uydurma bir okulun ağında öğren. Her birim bir oda. Saldırıyı simülasyonda gör, savunmayı kur, odanın ışığı açılsın.'),
      el('div', { class: 'dugmeler' }, sira ? el('a', { class: 'dugme isikli', href: '#u/' + sira.id }, bit ? 'Kaldığın yerden devam et' : 'İlk uygulamayı aç') : el('a', { class: 'dugme isikli', href: '#karne' }, 'Karneni aç')), el('p', { class: 'say' }, `${KONU.length} konu, ${UYG.length} uygulama. ` + (bit ? `${bit} uygulamayı tamamladın.` : 'Kurulum ve üyelik gerekmez.'))),
    el('div', { class: 'okul' }, el('div', { class: 'cati', 'aria-hidden': 'true' }), el('div', { class: 'bina' }, BIRIM.map(oda)), el('div', { class: 'zemin', 'aria-hidden': 'true' })))));
}

/* ---- ders sayfası ---- */
const uygBag = u => el('li', null, el('a', { href: '#u/' + u.id, class: 'uygb' + (kayit.u[u.id] ? ' tam' : '') }, el('i', { class: 'led', 'aria-hidden': 'true' }), el('span', null, el('b', null, u.ad), el('small', null, kayit.u[u.id] ? 'Tamamlandı' : u.hedef.length > 1 ? u.hedef.length + ' hedef' : 'Tek hedef'))));
function dersSayfasi(no) {
  const i = KONU.findIndex(k => k.no === no), k = KONU[i]; if (!k) return anaSayfa();
  const b = birim(no), on = KONU[i - 1], so = KONU[i + 1];
  ana.replaceChildren(el('article', { class: 'kap ders' },
    el('nav', { class: 'yol', 'aria-label': 'Konum' }, el('a', { href: '#' }, 'Konular'), el('span', null, b.no + '. ' + b.ad)),
    el('header', null, el('h1', null, k.ad), el('p', { class: 'on' }, k.ozet), el('p', { class: 'kaynak' }, 'Kitaptaki yeri: ' + k.kitap)),
    el('div', { class: 'ders-iki' },
      el('div', { class: 'metin' }, k.b.map(([h, ...x]) => el('section', null, el('h2', null, h), x.map(icerik))), el('aside', { class: 'savun' }, ik('kilit', 30), el('div', null, el('h2', null, 'Savunma notu'), el('p', null, zengin(k.sav))))),
      el('aside', { class: 'uygl', 'aria-label': 'Uygulamalar' }, el('h2', null, 'Uygulamalar'), el('ul', null, konuU(no).map(uygBag)))),
    testCiz(k),
    el('nav', { class: 'onson', 'aria-label': 'Konular arasında geçiş' }, on ? el('a', { href: '#k/' + on.no }, el('small', null, 'Önceki konu'), on.ad) : el('span'), so ? el('a', { href: '#k/' + so.no }, el('small', null, 'Sonraki konu'), so.ad) : el('span'))));
}
function testCiz(k) {
  const kok = el('section', { class: 'test' });
  const ciz = () => {
    const ver = {}, son = el('p', { class: 'test-son', role: 'status' });
    kok.replaceChildren(el('h2', null, 'Kendini dene'), kayit.t[k.no] != null ? el('p', { class: 'kaynak' }, `En iyi sonucun: ${kayit.t[k.no]} / ${k.soru.length}`) : '',
      el('ol', null, k.soru.map(([s, sec, ac], n) => { const g = el('p', { class: 'geri', role: 'status' }), dogru = sec[0];
        const li = el('li', null, el('fieldset', null, el('legend', null, `${n + 1}. `, zengin(s)), el('div', { class: 'sikler' }, karistir(sec).map(x => el('button', { type: 'button', 'data-d': x === dogru ? 1 : 0, onclick: e => {
          if (ver[n] != null) return; ver[n] = x === dogru; li.querySelectorAll('.sikler button').forEach(q => { q.disabled = true; if (q.dataset.d === '1') q.classList.add('dogru'); }); if (x !== dogru) e.currentTarget.classList.add('yanlis');
          g.replaceChildren(el('b', null, x === dogru ? 'Doğru. ' : 'Yanlış. '), ...zengin(ac));
          if (Object.keys(ver).length === k.soru.length) { const d = Object.values(ver).filter(Boolean).length; kayit.t[k.no] = Math.max(kayit.t[k.no] || 0, d); sakla(); son.replaceChildren(`${d} / ${k.soru.length} doğru. `, el('button', { type: 'button', class: 'baglanti', onclick: ciz }, 'Yeniden çöz')); }
        } }, zengin(x)))), g)); return li; })), son);
  };
  ciz(); return kok;
}

/* ---- uygulama ekranı ---- */
const YASAL = ['2.2', '3.1', '3.2', '4.1', '4.2', '4.3', '6.1', '6.2', '7.1', '7.2', '8.1', '8.2', '9.2', '10.2', '10.3', '10.4'];
let acik = null;
function uygulama(u) {
  const konu = KONU.find(k => k.no === u.k), hed = el('ol', { class: 'hedefler' }), ger = el('p', { class: 'geribildirim', role: 'status' }), kok = el('div', { class: 'alan' }), bitk = el('div', { class: 'bitti', hidden: true });
  let ok = new Set();
  const hedCiz = () => { const ac = [...hed.querySelectorAll('li')].map(l => { const d = l.querySelector('details'); return !!d && d.open; }); hed.replaceChildren(...u.hedef.map(([m, ip], i) => el('li', { class: ok.has(i) ? 'tam' : null }, el('i', { class: 'led', 'aria-hidden': 'true' }), el('div', null, m, ok.has(i) ? el('span', { class: 'gizli' }, ' (tamamlandı)') : el('details', { open: ac[i] }, el('summary', null, 'İpucu'), el('p', null, ip)))))); };
  const k = { kok, geri(m, iyi) { ger.textContent = m; ger.className = 'geribildirim ' + (iyi ? 'iyi' : 'kotu'); }, tamam(i) {
    if (ok.has(i)) return; ok.add(i); hedCiz(); if (ok.size < u.hedef.length) return;
    kayit.u[u.id] = kayit.u[u.id] || tarih(); sakla(); const so = UYG[UYG.indexOf(u) + 1]; bitk.hidden = false;
    bitk.replaceChildren(el('span', { class: 'lamba', 'aria-hidden': 'true' }), el('div', null, el('b', null, 'Uygulama tamamlandı'), el('div', { class: 'dugmeler' }, so ? el('a', { class: 'dugme', href: '#u/' + so.id }, 'Sıradaki: ' + so.ad) : el('a', { class: 'dugme', href: '#karne' }, 'Karneni aç'), el('a', { class: 'dugme ikinci', href: '#k/' + u.k }, 'Konuya dön')))); } };
  const kur = () => { Z.dur(); ok = new Set(); hed.replaceChildren(); kok.replaceChildren(); bitk.hidden = true; ger.textContent = ''; ger.className = 'geribildirim'; delete k.coz; hedCiz(); u.kur(k); };
  acik = { k, ok: () => ok.size };
  ana.replaceChildren(el('div', { class: 'kap uygulama' },
    el('nav', { class: 'yol', 'aria-label': 'Konum' }, el('a', { href: '#' }, 'Konular'), el('a', { href: '#k/' + u.k }, konu.ad)),
    el('div', { class: 'u-iki' },
      el('aside', { class: 'gorev' }, el('h1', null, u.ad), el('p', null, u.amac), el('h2', null, 'Hedefler'), hed, el('div', { class: 'dugmeler' }, el('button', { type: 'button', class: 'dugme ikinci kucuk', onclick: kur }, 'Baştan başla')), YASAL.includes(u.k) ? el('p', { class: 'yasa' }, 'Bu ağ uydurmadır. Aynısını gerçek bir sistemde izinsiz denemek suçtur (TCK 243 ve 244).') : null, el('p', { class: 'kaynak' }, 'Kitapta: s. ' + u.s)),
      el('div', { class: 'tezgah' }, kok, el('div', { class: 'alt-cubuk' }, ger, bitk)))));
  kur();
}

/* ---- bütün uygulamalar, karne, öğretmen ---- */
function hepsi() {
  ana.replaceChildren(el('div', { class: 'kap sayfa' }, el('h1', null, 'Uygulamalar'), el('p', { class: 'on' }, `${UYG.length} simülasyon ve alıştırma. İstediğinden başlayabilirsin.`), BIRIM.map(b => el('section', null, el('h2', null, `${b.no}. ${b.ad}`), el('ul', { class: 'ulist' }, birimK(b).flatMap(k => konuU(k.no)).map(uygBag))))));
}
function karne() {
  const bit = biten(UYG);
  ana.replaceChildren(el('div', { class: 'kap sayfa karne' }, el('h1', null, 'Karne'), el('div', { class: 'k-ust' }, el('div', null, el('label', { for: 'ad' }, 'Ad soyad'), el('input', { type: 'text', id: 'ad', value: kayit.ad, autocomplete: 'off', oninput: e => { kayit.ad = e.target.value; sakla(); } })), el('p', null, el('b', { class: 'buyuk' }, `${bit} / ${UYG.length}`), ' uygulama'), el('p', { class: 'kaynak' }, 'Tarih: ' + tarih())),
    el('p', { class: 'yazma' }, 'İlerlemen yalnızca bu tarayıcıda saklanır, bir yere gönderilmez. Öğretmenine vermek için yazdır ya da PDF olarak kaydet.'), el('div', { class: 'dugmeler yazma' }, el('button', { class: 'dugme', type: 'button', onclick: () => print() }, 'Yazdır'), el('button', { class: 'dugme ikinci', type: 'button', onclick: () => { if (confirm('Bütün ilerlemen silinsin mi? Bu işlem geri alınamaz.')) { kayit.u = {}; kayit.t = {}; kayit.ad = ''; sakla(); karne(); } } }, 'İlerlemeyi sıfırla')),
    BIRIM.map(b => el('section', null, el('h2', null, `${b.no}. ${b.ad}`), el('div', { class: 'tablo', tabIndex: 0, role: 'region', 'aria-label': b.ad }, el('table', null, el('thead', null, el('tr', null, ['Konu', 'Uygulama', 'Test'].map(t => el('th', null, t)))), el('tbody', null, birimK(b).map(k => el('tr', null, el('th', { scope: 'row' }, el('a', { href: '#k/' + k.no }, k.ad)), el('td', null, `${biten(konuU(k.no))} / ${konuU(k.no).length}`), el('td', null, kayit.t[k.no] == null ? '-' : `${kayit.t[k.no]} / ${k.soru.length}`))))))))));
}
function ogretmen() {
  ana.replaceChildren(el('div', { class: 'kap sayfa karne' }, el('h1', null, 'Öğretmen köşesi'), el('div', { class: 'metin' }, el('section', null, el('h2', null, 'Derste kullanım'),
    el('ul', null, ['Konular kitabın sırasını izler. Her konuda anlatım, en az bir uygulama ve dört soruluk test vardır.', 'Uygulamalarda her hedefin yanında ipucu bulunur. İpucu kapalı başlar; öğrenci önce kendi dener.', 'İlerleme öğrencinin tarayıcısında tutulur. Karne sayfası yazdırılabilir ya da PDF olarak kaydedilebilir.', 'Ortak bilgisayarlarda önceki öğrencinin kaydını karne sayfasından sıfırlayabilirsiniz.'].map(t => el('li', null, t)))),
    el('section', null, el('h2', null, 'Simülasyonun sınırları'), el('p', null, 'Kitaptaki araçlar (Nmap, Wireshark, sqlmap, Bettercap ve diğerleri) burada gerçek ağa bağlanmaz. Terminaller yalnızca uydurma adreslerde çalışır, saldırı uygulamaları etkisini gösterip savunmayı kurmaya yönlendirir. MD5, SHA-256, DES, RSA, Diffie-Hellman ve resme mesaj gizleme uygulamaları ise gerçek hesap yapar.'), el('p', null, 'Hizmet engelleme araçlarının kullanım adımlarına bilerek yer verilmedi. Kitaptaki o uygulamalar yalnızca dışarıya kapalı sanal makinelerde yapılmalıdır.')),
    el('section', null, el('h2', null, 'Kitaptan farklı olan yerler'), el('ul', null, ['Hatalı güvenlik yapılandırması kitapta OWASP listesinin altıncı sırasındadır; 2025 listesinde ikinci sıradadır.', 'SOME’leri kurma ve denetleme görevi 2025’te 7545 sayılı yasayla Siber Güvenlik Başkanlığına verildi. Kitap USOM’u BTK bünyesinde anlatır.', 'MD5, DES, TrueCrypt ve WEP kitapta anlatılır; sitede artık güvenli sayılmadıkları belirtilir.'].map(t => el('li', null, t))))),
    el('h2', null, 'Konu ve uygulama listesi'), el('div', { class: 'tablo', tabIndex: 0, role: 'region', 'aria-label': 'Konu ve uygulama listesi' }, el('table', null, el('thead', null, el('tr', null, ['Konu', 'Kitap bölümü', 'Uygulamalar (kitap sayfası)'].map(t => el('th', null, t)))), el('tbody', null, KONU.map(k => el('tr', null, el('th', { scope: 'row' }, el('a', { href: '#k/' + k.no }, k.ad)), el('td', null, k.kitap), el('td', null, el('ul', { class: 'sade' }, konuU(k.no).map(u => el('li', null, el('a', { href: '#u/' + u.id }, u.ad), ` (s. ${u.s})`)))))))))));
}

/* ---- yönlendirme ve tema ---- */
function git(ilk) {
  Z.dur(); acik = null; const [s, a] = location.hash.slice(1).split('/').map(x => { try { return decodeURIComponent(x); } catch (e) { return ''; } }), u = s === 'u' && UYG.find(x => x.id === a); let b = '';
  if (u) { uygulama(u); b = u.ad; } else if (s === 'k') { dersSayfasi(a); b = (KONU.find(k => k.no === a) || {}).ad; } else if (s === 'uygulamalar') { hepsi(); b = 'Uygulamalar'; } else if (s === 'karne') { karne(); b = 'Karne'; } else if (s === 'ogretmen') { ogretmen(); b = 'Öğretmen köşesi'; } else anaSayfa();
  document.title = b ? b + ' | ' + BAS : BAS;
  document.querySelectorAll('#menu a').forEach(x => x.getAttribute('href') === '#' + (s || '') ? x.setAttribute('aria-current', 'page') : x.removeAttribute('aria-current'));
  scrollTo(0, 0); if (ilk !== true) ana.focus({ preventScroll: true });
}
const temaD = document.getElementById('tema'), koyuMu = () => kayit.tema ? kayit.tema === 'koyu' : matchMedia('(prefers-color-scheme:dark)').matches;
const temaCiz = () => { if (kayit.tema) document.documentElement.dataset.tema = kayit.tema; temaD.textContent = koyuMu() ? 'Açık tema' : 'Koyu tema'; };
temaD.onclick = () => { kayit.tema = koyuMu() ? 'acik' : 'koyu'; sakla(); temaCiz(); };
temaCiz(); addEventListener('hashchange', git); git(true);
