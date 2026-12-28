/* Çözümü adım adım oynatan yardımcı. Adım yazımı:
   "Metin" tıkla · "*Metin" çift tıkla · "=Etiket=değer" alan doldur · "$komut" komut yaz · "@ist" makine değiştir · "~ms" bekle
   "!Metin" yalnız üstteki pencerede tıkla · "^Metin" üstteki pencerede bu sözle başlayan öğe · ">Metin" konsol ağacı · "#Metin" görev çubuğu */
'use strict';
L.gorunur = e => !!(e && e.isConnected && e.getClientRects().length);
L.araOge = metin => {
  const kap = [];
  if (L.acikMenu) kap.push(L.acikMenu);
  const m = L.S && L.m();
  if (m && metin === 'Başlat') return m.cubuk && m.cubuk.querySelector('.basbut');
  if (m) { const u = m.pencereler && L.ust(m); if (u) kap.push(u.e); if (m.masa) kap.push(m.masa); }
  const uy = e => (e.getAttribute('aria-label') === metin || e.textContent.trim() === metin) && !e.disabled && L.gorunur(e);
  for (const k of kap) {
    const l = [...k.querySelectorAll('button,label,input,td,th,a,summary,span,b')].filter(uy);
    const d = l.filter(e => !l.some(x => x !== e && e.contains(x)));
    const t = d.find(e => e.closest('button,label,a,summary,tr') || e.tagName === 'INPUT') || d[0];
    if (t) { const dis = t.closest('button'); if (!dis || !dis.disabled) return t; }
  }
  return null;
};
L.alanBul = et => {
  const m = L.m(), u = m.pencereler && L.ust(m), k = [u && u.e, m.masa].filter(Boolean);
  for (const x of k) { const l = [...x.querySelectorAll('.fa label')].find(q => q.textContent.trim() === et && L.gorunur(q)); if (l) return x.querySelector('#' + l.htmlFor); const a = [...x.querySelectorAll('input,textarea,select')].find(q => q.getAttribute('aria-label') === et && L.gorunur(q)); if (a) return a; }
  return null;
};
L.oynat = async (adimlar, { ara = 500, imlec = true, durdu = () => false, bildir } = {}) => {
  const uyu = ms => new Promise(r => setTimeout(r, ms));
  const mac = d => d.replace('%MAC%', L.S.m.ist ? L.S.m.ist.mac : '');
  const im = imlec ? el('div', { class: 'imlec', 'aria-hidden': 'true' }) : null; if (im) L.kok.append(im);
  const git = async e => { if (!im) return; e.scrollIntoView({ block: 'nearest', inline: 'nearest' }); const r = e.getBoundingClientRect(), k = L.kok.getBoundingClientRect(); im.style.transform = `translate(${r.left - k.left + Math.min(r.width / 2, 60)}px,${r.top - k.top + r.height / 2}px)`; await uyu(ara); im.classList.add('bas'); setTimeout(() => im.classList.remove('bas'), 200); };
  const bekle = async (f, ad) => { for (let i = 0; i < 160; i++) { if (durdu()) throw 'durdu'; const e = f(); if (e) return e; await uyu(50); } throw new Error('Bulunamadı: ' + ad); };
  const masayiGoster = async e => {
    const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
    if (!h || !h.closest('.pen')) return;
    for (const p of L.m().pencereler.filter(p => !p.modal && !p.kucuk).sort((a, b) => b.zi - a.zi)) { const k = p.bas.querySelector('.pk'); await git(k); k.click(); }
    await uyu(20); return true;
  };
  try {
    for (const a of adimlar) {
      if (durdu()) return false;
      if (bildir) bildir(a);
      const c = a[0], g = a.slice(1);
      if (c === '~') await uyu(+g);
      else if (c === '@') { const e = await bekle(() => L.sekme.querySelector(`[data-mak="${g}"]`), a); await git(e); e.click(); }
      else if (c === '=') {
        const i = g.indexOf('='), et = g.slice(0, i), d = mac(g.slice(i + 1)), e = await bekle(() => L.alanBul(et), a); await git(e);
        if (e.tagName === 'SELECT') { const o = [...e.options].find(o => o.text === d || o.value === d); if (!o) throw new Error('Seçenek yok: ' + a); e.value = o.value; e.dispatchEvent(new Event('change', { bubbles: true })); }
        else { e.value = d; e.dispatchEvent(new Event('input', { bubbles: true })); }
      }
      else if (c === '$') { const e = await bekle(() => { const u = L.ust(L.m()); return u && u.e.querySelector('.cmdf input'); }, a); await git(e); e.value = g; e.form.requestSubmit(); }
      else if (a === '!ara') { const f = await bekle(() => L.acikMenu && L.acikMenu.querySelector('form'), a); await git(f); f.requestSubmit(); }
      else if ('!^>#'.includes(c)) {
        const ust = () => { const u = L.ust(L.m()); return u && u.e; }, met = e => e.textContent.trim();
        const e = await bekle(() => {
          const k = c === '#' ? L.m().cubuk : ust(); if (!k) return null;
          const l = [...k.querySelectorAll(c === '>' ? '.dalb' : c === '#' ? '.gb' : 'button,label,td')].filter(x => L.gorunur(x) && !x.disabled);
          return c === '^' ? l.find(x => met(x).startsWith(g)) : c === '>' ? l.filter(x => met(x) === g).pop() : l.find(x => met(x) === g);
        }, a); await git(e); e.click();
      }
      else { const cift = c === '*', t = cift ? g : a, ilk = await bekle(() => L.araOge(t), a), e = ilk.closest('.mi') && await masayiGoster(ilk) ? await bekle(() => L.araOge(t), a) : ilk; await git(e); e.click(); if (cift) { await uyu(60); const e2 = L.araOge(t) || e; e2.dispatchEvent(new MouseEvent('dblclick', { bubbles: true })); } }
      await uyu(imlec ? ara * .6 : 25);
    }
    return true;
  } catch (e) { if (e === 'durdu') return false; throw e; } finally { if (im) im.remove(); }
};
