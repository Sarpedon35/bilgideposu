/* editor.js: çalıştırılabilir kod kutusu. Ekran, girdi, kaplumbağa tuvali, dosyalar ve hata açıklaması burada. */
let kutuSayi = 0;
function Editor(o) {
  const no = ++kutuSayi, disk = {}; let ilk = o.kod, girdiler = o.girdi || [], kosuyor = 0;
  const hl = h('pre', { 'aria-hidden': 'true' }), nolar = h('div.satirno', { 'aria-hidden': 'true' });
  const ta = h('textarea', { spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off', autocorrect: 'off', wrap: 'off', 'aria-label': o.etiket || 'Python kodu. Düzenleyebilirsin.', 'aria-describedby': 'kip' + no });
  const alan = h('div.kod-alan', nolar, h('div.kod-yigin', hl, ta));
  const bCal = h('button.dugme.cal', { type: 'button', onclick: () => calistir() }, ikon('oynat'), 'Çalıştır');
  const bDur = h('button.dugme.durdur', { type: 'button', hidden: true, onclick: () => Motor.durdur() }, ikon('dur'), 'Durdur');
  const bSif = h('button.ikondugme', { type: 'button', title: 'Baştaki koda dön', 'aria-label': 'Baştaki koda dön', onclick: () => { yaz(ilk); temizle(); } }, ikon('sifir'));
  const bKop = h('button.ikondugme', { type: 'button', title: 'Kodu kopyala', 'aria-label': 'Kodu kopyala', onclick: async () => { try { await navigator.clipboard.writeText(ta.value); bildir('Kod kopyalandı.'); } catch (e) { ta.focus(); ta.select(); bildir('Kod seçildi. Ctrl+C ile kopyala.'); } } }, ikon('kopya'));
  const bLab = o.lab ? null : h('button.ikondugme', { type: 'button', title: 'Laboratuvarda aç', 'aria-label': 'Laboratuvarda aç', onclick: () => labdaAc(ta.value, disk) }, ikon('lab'));
  const ekran = h('div.ekran', { role: 'log', 'aria-label': 'Program çıktısı', hidden: true });
  const tuval = h('div.tuval', { hidden: true }), tuvalIc = h('div', { id: 'tuval' + no }); tuval.append(tuvalIc);
  const hata = h('div.hata', { role: 'alert', hidden: true });
  const dosyalar = h('details.dosyalar', { hidden: true });
  const cubuk = h('div.cubuk', bCal, bDur, o.ekDugme || null, h('span.bosluk'), bSif, bKop, bLab);
  const kok = h('div.editor' + (o.lab ? '.buyuk' : ''), o.ust || null, alan, h('span.gizli', { id: 'kip' + no }, 'Tab girinti ekler. Ctrl ve Enter çalıştırır. Editörden çıkmak için Escape, sonra Tab.'), cubuk, h('div.sonuc', ekran, tuval, hata), dosyalar);

  function boya() {
    hl.innerHTML = renklendir(ta.value) + '\n';
    const n = ta.value.split('\n').length;
    if (nolar.childElementCount !== n) nolar.innerHTML = Array.from({ length: n }, (_, i) => `<span>${i + 1}</span>`).join('');
    isaretle(0); if (o.degisti) o.degisti(ta.value);
  }
  function isaretle(s) { $$('span', nolar).forEach((e, i) => e.classList.toggle('hatali', i + 1 === s)); }
  function yaz(k) { ta.value = k; boya(); }
  function ekle(m) { if (!document.execCommand('insertText', false, m)) { ta.setRangeText(m, ta.selectionStart, ta.selectionEnd, 'end'); boya(); } }
  let kac = false;
  ta.addEventListener('input', boya);
  ta.addEventListener('keydown', e => {
    if (e.key === 'Escape') { kac = true; return; }
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) { e.preventDefault(); calistir(); return; }
    const v = ta.value, a = ta.selectionStart, b = ta.selectionEnd, bas = v.lastIndexOf('\n', a - 1) + 1;
    if (e.key === 'Tab' && !kac) {
      e.preventDefault();
      if (a !== b || e.shiftKey) {
        const son = v.indexOf('\n', b) < 0 ? v.length : v.indexOf('\n', b);
        const yeni = v.slice(bas, son).split('\n').map(s => e.shiftKey ? s.replace(/^ {1,4}/, '') : '    ' + s).join('\n');
        ta.setSelectionRange(bas, son); ekle(yeni); if (a !== b) ta.setSelectionRange(bas, bas + yeni.length); else ta.setSelectionRange(Math.max(bas, a - (son - bas - yeni.length)), Math.max(bas, a - (son - bas - yeni.length)));
      } else ekle('    ');
    } else if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault(); const s = v.slice(bas, a), g = s.match(/^ */)[0]; ekle('\n' + g + (/:\s*(#.*)?$/.test(s) ? '    ' : ''));
    } else if (e.key === 'Backspace' && a === b && a > bas && /^ +$/.test(v.slice(bas, a)) && (a - bas) % 4 === 0) {
      e.preventDefault(); ta.setSelectionRange(a - 4, a); if (!document.execCommand('delete')) { ta.setRangeText(''); boya(); }
    }
    if (e.key !== 'Shift') kac = false;
  });

  function temizle() { ekran.textContent = ''; ekran.hidden = true; hata.hidden = true; tuval.hidden = true; tuvalIc.innerHTML = ''; }
  let tampon = '', bekle = 0;
  function bosalt() { bekle = 0; if (!tampon) return; ekran.append(tampon); tampon = ''; ekran.scrollTop = ekran.scrollHeight; }
  function yazdir(t) { tampon += t; if (!bekle) bekle = requestAnimationFrame(bosalt); }
  function girdiAl(soru, i) {
    bosalt(); if (soru) ekran.append(soru);
    return new Promise(coz => {
      const g = h('input', { type: 'text', 'aria-label': soru || 'Program senden bir girdi bekliyor', autocomplete: 'off', autocapitalize: 'off' });
      const ver = d => { if (!f.isConnected) return; f.replaceWith(h('span.girilen', d), '\n'); coz(d); };
      const f = h('form.girdi', { onsubmit: e => { e.preventDefault(); ver(g.value); } }, g, h('button', { type: 'submit' }, 'Gir'), girdiler[i] !== undefined && girdiler[i].trim() ? h('button.ornek', { type: 'button', onclick: () => ver(girdiler[i]) }, 'Örnek: ' + girdiler[i].trim()) : null);
      ekran.append(f); ekran.scrollTop = ekran.scrollHeight; g.focus({ preventScroll: true });
      const alt = f.getBoundingClientRect().bottom; if (alt > innerHeight) scrollBy({ top: alt - innerHeight + 40, behavior: azHareket() ? 'auto' : 'smooth' });
    });
  }
  function mesgul(m) { bCal.hidden = m; bDur.hidden = !m; kok.classList.toggle('kosuyor', m); }
  async function calistir() {
    const bu = ++kosuyor; temizle(); isaretle(0); ekran.hidden = false; mesgul(true);
    const kod = ta.value, tur = /^\s*(import|from)\s+turtle/m.test(kod);
    try { await motorYukle(); } catch (e) { mesgul(false); ekran.textContent = 'Python motoru yüklenemedi. Sayfayı yenileyip tekrar dene.'; return; }
    if (tur) { tuval.hidden = false; ekran.hidden = true; }
    let i = 0;
    const r = await Motor.calistir(kod, { cikti: t => { if (bu !== kosuyor) return; ekran.hidden = false; yazdir(t); }, girdi: s => { ekran.hidden = false; return girdiAl(s, i++); }, tuval: tur ? tuvalIc : null, dosyalar: disk, disk, diskDegisti: diskCiz });
    if (bu !== kosuyor) return;
    bosalt(); mesgul(false); $$('form.girdi', ekran).forEach(f => f.remove()); diskCiz();
    if (r.durduruldu) { ekran.hidden = false; ekran.append(h('span.sistem', '\nProgram durduruldu.')); }
    else if (r.hata) hataGoster(r.hata);
    else if (!ekran.textContent && !tur) ekran.append(h('span.sistem', 'Program çalıştı ama ekrana bir şey yazdırmadı.'));
    if (o.calisti) o.calisti(r, ekran.textContent);
  }
  function hataGoster(e) {
    isaretle(e.satir); hata.hidden = false;
    hata.replaceChildren(h('code', (e.satir ? `Satır ${e.satir} · ` : '') + `${e.tur}: ${e.mesaj}`), e.aciklama ? h('p', e.aciklama) : '');
  }
  function diskCiz() {
    const adlar = Object.keys(disk); dosyalar.hidden = !adlar.length && !o.lab; if (dosyalar.hidden) return;
    const acik = dosyalar.open;
    dosyalar.replaceChildren(h('summary', ikon('dosya'), `Dosyalar (${adlar.length})`), adlar.length ? adlar.map(a => {
      const t = h('textarea', { rows: Math.min(8, disk[a].split('\n').length + 1), spellcheck: 'false', 'aria-label': a + ' dosyasının içeriği', oninput: e => { disk[a] = e.target.value; } }); t.value = disk[a];
      return h('div.dosya', h('div', h('b', a), h('button.metin', { type: 'button', onclick: () => { delete disk[a]; diskCiz(); } }, 'Sil')), t);
    }) : h('p', 'Henüz dosya yok. open() ile yazdıkların burada görünür.'));
    dosyalar.open = acik;
  }
  function yukle(k, g, d) { ilk = k; girdiler = g || []; for (const a in d || {}) if (!(a in disk)) disk[a] = d[a]; if (kosuyor && window.Motor) { kosuyor++; Motor.durdur(); mesgul(false); } yaz(k); temizle(); diskCiz(); }
  Object.assign(disk, o.dosyalar); yaz(o.baslangic || ilk); diskCiz();
  return { kok, calistir, yukle, kod: () => ta.value, yaz, tuvalAl: () => { tuval.hidden = false; tuvalIc.innerHTML = ''; return tuvalIc; }, durdur: () => { if (kosuyor && window.Motor) Motor.durdur(); }, disk, odak: () => ta.focus() };
}
function labdaAc(kod, disk) { durum.lab = { kod, disk: Object.assign({}, disk) }; kaydet(); location.hash = 'laboratuvar'; }
