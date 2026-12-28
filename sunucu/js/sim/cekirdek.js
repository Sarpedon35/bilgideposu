/* Sanal laboratuvar çekirdeği: durum, pencere yöneticisi, form, sihirbaz ve konsol bileşenleri */
'use strict';
const el = (t, p, ...c) => {
  const e = document.createElement(t);
  for (const k in p || {}) {
    const v = p[k];
    if (v == null || v === false) continue;
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (k === 'style' || k.includes('-') || k === 'role' || k === 'for' || k === 'colspan') e.setAttribute(k, v);
    else e[k] = v;
  }
  for (const x of c.flat(9)) if (x != null && x !== false) e.append(x.nodeType ? x : String(x));
  return e;
};

/* Tek renkli basit simgeler (24x24) */
const IK = {
  sunucu: ['#2f6f9f', 'M4 3h16v5H4zM4 10h16v5H4zM4 17h16v4H4zM7 5v1M7 12v1M7 18.5v1'],
  pc: ['#2b7bb9', 'M3 4h18v12H3zM9 20h6M12 16v4'],
  klasor: ['#d99a1c', 'M3 6h6l2 2h10v11H3z'],
  dosya: ['#6b7a86', 'M6 3h8l4 4v14H6zM14 3v4h4'],
  disk: ['#5b6b78', 'M3 8h18v9H3zM16 12.5h2'],
  kisi: ['#3d7f58', 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4 21c0-4 3-7 8-7s8 3 8 7z'],
  grup: ['#3d7f58', 'M8 6a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM17 7a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM2 20c0-4 2-6 6-6s6 2 6 6zM15 20c0-3-1-4-1-5 4-1 8 1 8 5z'],
  dunya: ['#1f7fb5', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c4 5 4 13 0 18M12 3c-4 5-4 13 0 18'],
  yazici: ['#5b6b78', 'M7 3h10v5H7zM4 8h16v8H4zM7 14h10v7H7z'],
  kalkan: ['#b5542b', 'M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z'],
  cark: ['#5b6b78', 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v4M12 18v4M2 12h4M18 12h4M5 5l3 3M16 16l3 3M19 5l-3 3M8 16l-3 3'],
  konsol: ['#20262b', 'M3 4h18v16H3zM6 9l3 3-3 3M11 16h6'],
  grafik: ['#2f8a5b', 'M3 3v18h18M6 15l4-5 4 3 5-8'],
  kitap: ['#7a5ba6', 'M5 3h14v18H5zM8 7h8M8 11h8'],
  ag: ['#2f6f9f', 'M9 3h6v5H9zM3 16h6v5H3zM15 16h6v5h-6zM12 8v4M6 16v-4h12v4'],
  saat: ['#7a5ba6', 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l4 2'],
  belge: ['#7a5ba6', 'M5 3h14v14H5zM9 17l3 4 3-4M8 8h8'],
  yedek: ['#2f6f9f', 'M4 5h16v14H4zM12 8v7M9 12l3 3 3-3'],
  uyari: ['#d08a00', 'M12 3l10 18H2zM12 10v5M12 17v1']
};
const ik = (ad, boy) => {
  const [r, d] = IK[ad] || IK.dosya, n = 'http://www.w3.org/2000/svg', s = document.createElementNS(n, 'svg'), p = document.createElementNS(n, 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ik'); s.setAttribute('aria-hidden', 'true');
  if (boy) { s.style.width = s.style.height = boy + 'px'; }
  p.setAttribute('d', d); p.setAttribute('fill', r + '2e'); p.setAttribute('stroke', r); p.setAttribute('stroke-width', '1.8'); p.setAttribute('stroke-linejoin', 'round'); p.setAttribute('stroke-linecap', 'round');
  s.append(p); return s;
};

const L = {
  S: null, uyg: {}, kok: null, z: 10, hiz: 1, sayac: 0, zamanlar: [],

  /* ---- olay izi ve durum ---- */
  iz(tur, veri) { L.S.olay.push({ tur, ...(veri || {}) }); L.degisti(); },
  oldu(tur, f) { return L.S.olay.some(o => o.tur === tur && (!f || f(o))); },
  degisti() {
    if (L.bekler) return;
    L.bekler = true;
    queueMicrotask(() => { L.bekler = false; if (L.S) { L.ciz(); L.denetle && L.denetle(); } });
  },
  bekle(f, ms) { const s = L.S, t = setTimeout(() => { if (L.S === s) f(); }, ms * L.hiz); L.zamanlar.push(t); return t; },
  m(id) { return L.S.m[id || L.S.aktif]; },
  tik(f, ms) { const t = setInterval(f, ms); L.zamanlar.push(t); return t; },

  /* ---- ekran ---- */
  basla(kok, S) {
    L.dur(); L.kok = kok; L.S = S; L.z = 10;
    kok.replaceChildren();
    L.sekme = el('div', { class: 'mak-sekme', role: 'group', 'aria-label': 'Makineler' });
    L.ekran = el('div', { class: 'ekran' });
    kok.append(L.sekme, L.ekran);
    for (const id in S.m) if (!S.m[id].gizli) L.masaKur(S.m[id]);
    L.ciz();
  },
  dur() { L.zamanlar.forEach(t => { clearTimeout(t); clearInterval(t); }); L.zamanlar = []; L.S = null; },
  masaKur(m) {
    m.masa = el('div', { class: 'masa ' + (m.tur === 'sunucu' ? 'masa-s' : 'masa-i') });
    m.ikonlar = el('div', { class: 'ikonlar' });
    m.cubuk = el('div', { class: 'cubuk' });
    m.pencereler = [];
    m.masa.append(m.ikonlar, m.cubuk);
    m.masa.addEventListener('pointerdown', e => { if (!e.target.closest('.menu,.basbut')) L.menuKapat(); });
    L.ekran.append(m.masa);
  },
  ciz() {
    const S = L.S, ids = Object.keys(S.m).filter(i => !S.m[i].gizli);
    ids.forEach(id => { if (!S.m[id].masa) L.masaKur(S.m[id]); });
    L.sekme.hidden = ids.length < 2;
    L.sekme.replaceChildren(...ids.map(id => el('button', { class: 'ms' + (id === S.aktif ? ' secili' : ''), 'aria-pressed': String(id === S.aktif), 'data-mak': id, onclick: () => L.makine(id) }, ik(S.m[id].tur === 'sunucu' ? 'sunucu' : 'pc'), S.m[id].etiket || S.m[id].ad)));
    for (const id of ids) {
      const m = S.m[id];
      m.masa.hidden = id !== S.aktif;
      if (m.ozelEkran) { m.ozelEkran(m); continue; }
      L.masaCiz(m);
      for (const p of m.pencereler) if (p.ciz) p.ciz();
    }
  },
  makine(id) { L.S.aktif = id; L.menuKapat(); L.iz('makine', { id }); },
  masaCiz(m) {
    if (m.kilit) { if (!m.kilitEl) L.kilitCiz(m); return; }
    if (m.kilitEl) { m.kilitEl.remove(); m.kilitEl = null; }
    m.ikonlar.replaceChildren(...L.masaUyg(m).map(a => {
      const u = L.uyg[a];
      return el('button', { class: 'mi', onclick: () => L.ac(a) }, ik(u.ikon, 34), el('span', null, u.kisa || L.ad(u, m)));
    }));
    const saatYok = L.ilke && L.ilke(m, 'saat');
    m.cubuk.replaceChildren(
      el('button', { class: 'basbut', 'aria-label': 'Başlat', title: 'Başlat', onclick: () => L.baslat(m) }, el('i'), el('i'), el('i'), el('i')),
      el('div', { class: 'gorevler' }, m.pencereler.filter(p => !p.modal).map(p => el('button', { class: 'gb' + (p === L.ust(m) ? ' secili' : ''), onclick: () => { p.kucuk = false; p.e.hidden = false; L.one(p); L.degisti(); } }, ik(p.ikon), el('span', null, p.baslik)))),
      el('div', { class: 'tepsi' }, el('span', { class: 'kul' }, L.oturumAd(m)), saatYok ? null : el('time', null, L.S.saat || '09:41')));
  },
  ad: (u, m) => (m.dil === 'en' && u.en) || u.ad,
  oturumAd: m => (m.etkiOturum ? L.S.ad.nb + '\\' : '') + m.oturum,
  ust(m) { return m.pencereler.filter(p => !p.kucuk).sort((a, b) => b.zi - a.zi)[0]; },
  masaUyg(m) { return m.tur === 'sunucu' ? ['sy', 'gezgin', 'cmd', 'tarayici', 'gorev', 'ayarlar'] : ['gezgin', 'cmd', 'tarayici', 'sistem', 'agb', 'aygit', 'mstsc']; },

  baslat(m) {
    if (L.acikMenu && L.acikMenu.classList.contains('basmenu')) return L.menuKapat();
    L.menuKapat();
    const liste = L.baslatUyg(m), en = m.dil === 'en', ul = el('div', { class: 'bm-liste' });
    const ciz = q => ul.replaceChildren(...liste.filter(a => !q || L.ad(L.uyg[a], m).toLocaleLowerCase('tr').includes(q)).map(a => el('button', { onclick: () => { L.menuKapat(); L.ac(a); } }, ik(L.uyg[a].ikon), L.ad(L.uyg[a], m))));
    ciz('');
    const git = e => {
      e.preventDefault();
      const q = e.target.elements[0].value.trim().toLocaleLowerCase('tr'), k = L.calistir[q.replace(/\.exe$/, '')];
      const b = k || liste.find(a => L.ad(L.uyg[a], m).toLocaleLowerCase('tr').includes(q));
      L.menuKapat();
      if (q && b && (L.uyg[b])) L.ac(b); else if (q) L.mesaj(en ? 'Search' : 'Arama', '"' + q + '" bulunamadı.');
    };
    const k = el('div', { class: 'menu basmenu' },
      el('form', { onsubmit: git }, el('input', { placeholder: en ? 'Type here to search' : 'Aramak için buraya yazın', 'aria-label': 'Arama', oninput: e => ciz(e.target.value.trim().toLocaleLowerCase('tr')) })),
      ul,
      el('div', { class: 'bm-alt' },
        el('button', { onclick: () => { L.menuKapat(); L.kilitle(m); } }, en ? 'Sign out' : 'Oturumu kapat'),
        el('button', { onclick: () => { L.menuKapat(); L.yenidenBaslat(m); } }, en ? 'Restart' : 'Yeniden başlat')));
    m.masa.append(k); L.acikMenu = k;
  },
  kilitle(m) { m.pencereler.slice().forEach(p => L.kapat(p)); m.kilit = true; L.iz('kilit', { m: m.id }); },
  yenidenBaslat(m, sonra) {
    m.pencereler.slice().forEach(p => L.kapat(p));
    const k = el('div', { class: 'acilis' }, el('div', { class: 'donen' }), el('p', null, m.dil === 'en' && !m.bekleyenDil ? 'Restarting' : 'Yeniden başlatılıyor'));
    m.masa.append(k);
    L.bekle(() => {
      k.remove();
      if (m.bekleyenAd) { m.ad = m.bekleyenAd; m.bekleyenAd = null; }
      if (m.bekleyenDil) { m.dil = m.bekleyenDil; m.bekleyenDil = null; }
      m.yeniden = false; m.kilit = true;
      if (sonra) sonra();
      if (L.acilista) L.acilista(m);
      L.iz('yeniden', { m: m.id });
    }, 1600);
  },
  kilitCiz(m) {
    const uyari = L.ilkeDeger ? [L.ilkeDeger(m, 'baslik'), L.ilkeDeger(m, 'metin')] : [];
    const k = m.kilitEl = el('div', { class: 'kilit' });
    const kisiler = () => {
      const hata = el('p', { class: 'kilit-h', role: 'status' });
      k.replaceChildren(el('div', { class: 'kilit-k' }, el('h3', null, m.dil === 'en' ? 'Sign in' : 'Oturum aç'), el('p', null, 'Hesabı seç. Simülasyonda parola senin yerine yazılır.'),
        el('div', { class: 'kisiler' }, L.hesaplar(m).map(h => el('button', { onclick: () => { const e = L.oturumAc(m, h); if (e) hata.textContent = e; } }, ik('kisi', 30), h.gor))), hata));
    };
    const ilk = () => k.replaceChildren(el('div', { class: 'kilit-k' }, el('p', { class: 'bsaat' }, L.S.saat || '09:41'), el('p', null, m.dil === 'en' ? 'Press Ctrl+Alt+Delete to unlock.' : 'Kilidi açmak için Ctrl+Alt+Delete tuşlarına basın.'),
      el('button', { class: 'cad', onclick: () => uyari[0] || uyari[1] ? iletim() : kisiler() }, 'Ctrl + Alt + Delete')));
    const iletim = () => { k.replaceChildren(el('div', { class: 'kilit-k' }, el('h3', null, uyari[0] || ''), el('p', null, uyari[1] || ''), el('button', { class: 'cad', onclick: kisiler }, 'Tamam'))); L.iz('iletiGoruldu', { m: m.id, b: uyari[0], t: uyari[1] }); };
    ilk(); m.masa.append(k);
  },
  hesaplar(m) {
    const y = Object.keys(m.kul).map(k => ({ ad: k, gor: k }));
    if (m.etki && L.S.ad) {
      const nb = L.S.ad.nb;
      const e = L.S.ad.n.filter(n => n.tip === 'k').map(n => ({ ad: n.ad, etki: true, n, gor: nb + '\\' + n.ad }));
      return m.dc ? e : e.concat(y);
    }
    return y;
  },
  oturumAc(m, h) {
    if (h.n && h.n.etkin === false) return 'Hesabınız devre dışı bırakılmış. Sistem yöneticinize başvurun.';
    if (m.dc && h.n && !L.S.ad || (m.dc && h.n && !L.gruplar(m, h.ad, true).includes('Domain Admins'))) return 'Etki alanı denetleyicisinde yalnızca yöneticiler oturum açabilir.';
    m.kilit = false; m.oturum = h.ad; m.etkiOturum = !!h.etki;
    if (L.ilkeUygula) L.ilkeUygula(m);
    L.iz('oturum', { m: m.id, kul: h.ad, etki: !!h.etki });
  },

  /* ---- pencereler ---- */
  ac(a, arg) {
    const m = L.m(), u = L.uyg[a];
    L.menuKapat();
    if (u.engel) { const e = u.engel(m); if (e) return L.mesaj(L.ad(u, m), e); }
    if (!u.cok) { const p = m.pencereler.find(p => p.uyg === a); if (p) { p.kucuk = false; p.e.hidden = false; L.one(p); if (arg && p.git) p.git(arg); L.degisti(); return p; } }
    const r = u.ac(m, arg);
    if (r) { r.uyg = a; }
    L.iz('ac', { uyg: a, m: m.id });
    return r;
  },
  pencere({ baslik, ikon, w = 760, h = 480, modal, m, ciz, govde }) {
    m = m || L.m();
    const g = govde || el('div', { class: 'pg' });
    const p = { baslik, ikon: ikon || 'cark', modal, m, g, kucuk: false };
    const say = m.pencereler.length;
    p.bas = el('div', { class: 'pb' }, ik(p.ikon), el('span', { class: 'pbt' }, baslik),
      modal ? null : el('button', { 'aria-label': 'Simge durumuna küçült', class: 'pk', onclick: () => { p.kucuk = true; p.e.hidden = true; L.degisti(); } }, '–'),
      modal ? null : el('button', { 'aria-label': 'Ekranı kapla', class: 'pk pbuyut', onclick: () => p.e.classList.toggle('tam') }, '□'),
      el('button', { 'aria-label': 'Pencereyi kapat', class: 'pk px', onclick: () => { L.kapat(p); L.degisti(); } }, '×'));
    p.e = el('section', { class: 'pen' + (modal ? ' modal' : ''), style: `--w:${w}px;--h:${h ? h + 'px' : 'auto'};--x:${(say % 5) * 22}px;--y:${(say % 5) * 18}px`, 'aria-label': baslik, onpointerdown: () => { if (p !== L.ust(m)) { L.one(p); } } }, p.bas, g);
    if (modal) { p.perde = el('div', { class: 'perde' }, p.e); m.masa.append(p.perde); } else m.masa.append(p.e);
    L.surukle(p);
    if (ciz) { p.ciz = () => ciz(p); }
    m.pencereler.push(p); L.one(p);
    if (p.ciz) p.ciz();
    return p;
  },
  baslikYaz(p, t) { p.baslik = t; p.bas.querySelector('.pbt').textContent = t; },
  one(p) { p.zi = ++L.z; (p.perde || p.e).style.zIndex = p.zi; },
  kapat(p) { (p.perde || p.e).remove(); const a = p.m.pencereler, i = a.indexOf(p); if (i >= 0) a.splice(i, 1); if (p.kapaninca) p.kapaninca(); L.menuKapat(); },
  surukle(p) {
    p.bas.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || p.e.classList.contains('tam')) return;
      const r = p.e.getBoundingClientRect(), k = p.m.masa.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
      const mv = ev => { p.e.style.left = Math.max(-r.width + 90, Math.min(k.width - 90, ev.clientX - k.left - dx)) + 'px'; p.e.style.top = Math.max(0, Math.min(k.height - 80, ev.clientY - k.top - dy)) + 'px'; p.e.style.transform = 'none'; p.e.style.margin = 0; p.e.classList.add('tasindi'); };
      const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
      addEventListener('pointermove', mv); addEventListener('pointerup', up);
    });
  },

  /* ---- menü, ileti ---- */
  menuKapat() { if (L.acikMenu) { L.acikMenu.remove(); L.acikMenu = null; } },
  menu(e, ogeler) {
    e.preventDefault(); e.stopPropagation(); L.menuKapat();
    ogeler = (ogeler || []).filter(Boolean);
    if (!ogeler.length) return;
    const m = L.m(), k = m.masa.getBoundingClientRect();
    const n = el('div', { class: 'menu', role: 'menu' }, ogeler.map(([t, f, kapali]) => el('button', { role: 'menuitem', disabled: !!kapali, onclick: () => { L.menuKapat(); f(); } }, t)));
    const r = e.currentTarget && !e.clientX && !e.clientY ? e.currentTarget.getBoundingClientRect() : null, mx = r ? r.left : e.clientX, my = r ? r.bottom : e.clientY;
    m.masa.append(n); L.acikMenu = n;
    n.style.left = Math.max(0, Math.min(mx - k.left, k.width - n.offsetWidth - 4)) + 'px';
    n.style.top = Math.max(0, Math.min(my - k.top, k.height - n.offsetHeight - 4)) + 'px';
  },
  mesaj(baslik, metin, dugmeler, tur) {
    const p = L.pencere({ baslik, ikon: tur || 'uyari', w: 440, h: 0, modal: true });
    p.g.classList.add('mesaj');
    p.g.append(el('div', { class: 'mm' }, String(metin).split('\n').map(s => el('p', null, s))),
      el('div', { class: 'dug' }, (dugmeler || [['Tamam']]).map(([t, f], i) => el('button', { class: 'wb' + (i ? '' : ' ana'), onclick: () => { L.kapat(p); if (f) f(); L.degisti(); } }, t))));
    return p;
  },
  onay(b, t, f) { return L.mesaj(b, t, [['Evet', f], ['Hayır']]); },

  /* ---- alanlar: [anahtar, etiket, tip, varsayılan, seçenek] ---- */
  alanlar(liste, v, yenile) {
    return liste.filter(Boolean).map(a => {
      if (a.nodeType) return a;
      if (typeof a === 'string') return el('p', { class: 'fb' }, a);
      const [k, et, tip = 'metin', vs, op] = a, id = 'a' + (++L.sayac);
      if (v[k] === undefined && vs !== undefined) v[k] = vs;
      const on = e => { v[k] = e.target.value; };
      if (tip === 'kutu') return el('label', { class: 'fk' }, el('input', { type: 'checkbox', checked: !!v[k], onchange: e => { v[k] = e.target.checked; if (op && op.yenile) yenile(); } }), et);
      if (tip === 'radyo') return el('fieldset', { class: 'fr' }, et ? el('legend', null, et) : null, op.map(([d, t, ac]) => el('label', { class: 'fk' }, el('input', { type: 'radio', name: id, checked: v[k] === d, onchange: () => { v[k] = d; yenile && yenile(); } }), el('span', null, el('span', { class: 'rt' }, t), ac ? el('small', null, ac) : null))));
      if (tip === 'cok') {
        v[k] = v[k] || [];
        return el('fieldset', { class: 'fc' }, et ? el('legend', null, et) : null, el('div', { class: 'fcl' }, op.map(([d, t, o = {}]) => el('label', { class: 'fk', style: o.ic ? 'padding-left:24px' : null },
          el('input', { type: 'checkbox', checked: v[k].includes(d), disabled: !!o.kapali, onchange: e => { const c = e.target.checked; v[k] = c ? [...v[k], d] : v[k].filter(x => x !== d); if (o.on) o.on(c, e.target, v); } }), t))));
      }
      if (tip === 'sec') return el('div', { class: 'fa' }, el('label', { for: id }, et), el('select', { id, onchange: e => { on(e); if (a[5]) yenile(); } }, op.map(o => { const [d, t] = Array.isArray(o) ? o : [o, o]; return el('option', { value: d, selected: v[k] === d }, t); })));
      if (tip === 'alan') return el('div', { class: 'fa' }, el('label', { for: id }, et), el('textarea', { id, rows: 5, value: v[k] || '', oninput: on }));
      return el('div', { class: 'fa' }, el('label', { for: id }, et), el('input', { id, type: tip === 'parola' ? 'password' : 'text', inputMode: tip === 'sayi' ? 'numeric' : null, autocomplete: tip === 'parola' ? 'new-password' : 'off', spellcheck: false, value: v[k] == null ? '' : v[k], oninput: on }));
    });
  },
  form({ b, ikon, alan, ok = 'Tamam', tamam, v = {}, w = 460, kapaninca, ek }) {
    const p = L.pencere({ baslik: b, ikon, w, h: 0, modal: true });
    const hata = el('p', { class: 'hata', role: 'alert' });
    const govde = el('div', { class: 'fgovde' });
    const ciz = () => govde.replaceChildren(...L.alanlar(typeof alan === 'function' ? alan(v) : alan, v, ciz));
    ciz();
    const f = el('form', { class: 'form', noValidate: true, onsubmit: e => {
      e.preventDefault();
      const s = tamam ? tamam(v, p) : null;
      if (typeof s === 'string') { hata.textContent = s; return; }
      if (s !== false) L.kapat(p);
      L.degisti();
    } }, govde, hata, el('div', { class: 'dug' }, el('button', { class: 'wb ana', type: 'submit' }, ok), ek || null, el('button', { class: 'wb', type: 'button', onclick: () => { L.kapat(p); if (kapaninca) kapaninca(); L.degisti(); } }, 'İptal')));
    p.g.append(f); p.ciz2 = ciz; p.v = v;
    return p;
  },
  /* sihirbaz: adim:{ad, alan:[..]|v=>[..], kontrol:v=>hata, atla:v=>bool} */
  sihir({ b, ikon, adim, son = 'Son', sure, surerken, bitti, bitir, v = {}, w = 700, h = 470, kapat }) {
    const p = L.pencere({ baslik: b, ikon, w, h, modal: true });
    p.g.classList.add('sihir');
    p.v = v;
    const sonraki = (j, y) => { do j += y; while (adim[j] && adim[j].atla && adim[j].atla(v)); return j; };
    const ilk = sonraki(-1, 1); let i = ilk;
    const ciz = () => {
      const a = adim[i], hata = el('p', { class: 'hata', role: 'alert' }), sonmu = !adim[sonraki(i, 1)];
      const govde = el('div', { class: 'sg' });
      const doldur = () => govde.replaceChildren(el('h4', null, a.ad), ...L.alanlar(typeof a.alan === 'function' ? a.alan(v) : a.alan, v, doldur));
      doldur();
      const ileri = e => {
        e.preventDefault();
        const s = a.kontrol && a.kontrol(v);
        if (s) { if (typeof s === 'string') hata.textContent = s; return; }
        if (!sonmu) { i = sonraki(i, 1); ciz(); return; }
        calis();
      };
      p.g.replaceChildren(
        el('ol', { class: 'sa' }, adim.map((x, j) => x.atla && x.atla(v) ? null : el('li', { class: j === i ? 'simdi' : j < i ? 'gecti' : null, 'aria-current': j === i ? 'step' : null }, x.ad))),
        el('form', { class: 'sf', noValidate: true, onsubmit: ileri }, govde, hata, el('div', { class: 'dug' },
          el('button', { class: 'wb', type: 'button', disabled: i === ilk, onclick: () => { i = sonraki(i, -1); ciz(); } }, 'Geri'),
          el('button', { class: 'wb ana', type: 'submit' }, sonmu ? son : 'İleri'),
          el('button', { class: 'wb', type: 'button', onclick: () => { L.kapat(p); L.degisti(); } }, 'İptal'))));
    };
    const calis = () => {
      if (!sure) { L.kapat(p); bitir(v); L.degisti(); return; }
      const c = el('i'), t = el('p', { role: 'status' }, surerken || 'İşlem sürüyor...');
      const dg = el('div', { class: 'dug' });
      p.g.replaceChildren(el('div', { class: 'sf tek' }, el('div', { class: 'sg' }, el('h4', null, 'İlerleme'), t, el('div', { class: 'ilerle' }, c)), dg));
      let y = 0; const ad = () => {
        y = Math.min(100, y + 12); c.style.width = y + '%';
        if (y < 100) return L.bekle(ad, sure / 9);
        bitir(v); const s = typeof bitti === 'function' ? bitti(v) : bitti;
        t.textContent = s || 'İşlem tamamlandı.';
        dg.append(el('button', { class: 'wb ana', onclick: () => { L.kapat(p); if (kapat) kapat(v); L.degisti(); } }, 'Kapat')); L.degisti();
      }; L.bekle(ad, sure / 9);
    };
    ciz(); return p;
  },
  /* tablo: satir {h:[..], k:anahtar, ik, menu:[[ad,fn]], ac:fn} */
  tablo(p, basliklar, satirlar, bos) {
    if (!satirlar.length) return el('p', { class: 'bos' }, bos || 'Bu görünümde gösterilecek öğe yok.');
    return el('table', { class: 'tb' }, el('thead', null, el('tr', null, basliklar.map(x => el('th', null, x)))),
      el('tbody', null, satirlar.map(s => {
        const k = s.k || s.h[0];
        const sec = () => { if (p.sr === k) return; p.sr = k; if (p.ciz) p.ciz(); };
        return el('tr', { class: p.sr === k ? 'secili' : null, tabIndex: 0,
          onclick: sec, ondblclick: () => s.ac && s.ac(), onkeydown: e => { if (e.key === 'Enter' && s.ac) s.ac(); if (e.key === ' ') { e.preventDefault(); sec(); } },
          oncontextmenu: e => { p.sr = k; if (p.ciz) p.ciz(); L.menu(e, s.menu); } },
          s.h.map((x, i) => el('td', null, i === 0 && s.ik ? ik(s.ik) : null, x && x.nodeType ? x : el('span', null, x == null ? '' : x))));
      })));
  },
  /* MMC benzeri üç bölmeli konsol. agac:()=>düğüm {id,ad,ik,menu,alt,ic:p=>Element,satirlar,basliklar,bos} */
  konsol({ m, b, ikon, w = 860, h = 500, agac, sec, ek }) {
    const p = L.pencere({ m, baslik: b, ikon, w, h, ciz: () => {} });
    p.g.classList.add('mmc'); p.sec = sec; p.kapali = {};
    p.ciz = () => {
      const kok = agac(p), hepsi = {}; const gez = (n, u) => { hepsi[n.id] = n; n.ust = u; (n.alt || []).forEach(x => gez(x, n)); }; gez(kok);
      if (!hepsi[p.sec]) p.sec = sec && hepsi[sec] ? sec : kok.id;
      const dal = (n, d) => el('li', null, el('div', { class: 'dal' + (n.id === p.sec ? ' secili' : ''), style: `padding-left:${d * 14 + 4}px` },
        n.alt && n.alt.length ? el('button', { class: 'ok', 'aria-label': (p.kapali[n.id] ? 'Genişlet: ' : 'Daralt: ') + n.ad, onclick: () => { p.kapali[n.id] = !p.kapali[n.id]; p.ciz(); } }, p.kapali[n.id] ? '▸' : '▾') : el('i', { class: 'ok' }),
        el('button', { class: 'dalb', onclick: () => { p.sec = n.id; p.sr = null; if (n.gor) n.gor(); p.ciz(); L.degisti(); }, oncontextmenu: e => { p.sec = n.id; p.sr = null; p.ciz(); L.menu(e, n.menu); } }, ik(n.ik || 'klasor'), n.ad)),
        n.alt && n.alt.length && !p.kapali[n.id] ? el('ul', null, n.alt.map(x => dal(x, d + 1))) : null);
      const n = hepsi[p.sec];
      let ic, satir;
      if (n.ic) ic = n.ic(p);
      else {
        const s = n.satirlar ? n.satirlar(p) : (n.alt || []).map(x => ({ h: [x.ad, x.tur || ''], k: 'dal-' + x.id, ik: x.ik || 'klasor', menu: x.menu, ac: () => { p.sec = x.id; p.sr = null; p.ciz(); } }));
        ic = L.tablo(p, n.basliklar || ['Ad', 'Tür'], s, n.bos); satir = s.find(x => (x.k || x.h[0]) === p.sr);
      }
      const eylem = (b, mm) => mm && mm.filter(Boolean).length ? [el('h5', null, b), mm.filter(Boolean).map(([t, f, kp]) => el('button', { disabled: !!kp, onclick: f }, t))] : null;
      const kay = p.g.querySelector('.mi-ic'), st = kay ? kay.scrollTop : 0, ag = p.g.querySelector('.mi-ag'), at = ag ? ag.scrollTop : 0;
      p.g.replaceChildren(ek ? ek(p) : '', el('div', { class: 'uc' }, el('nav', { class: 'mi-ag', 'aria-label': 'Konsol ağacı' }, el('ul', null, dal(kok, 0))), el('div', { class: 'mi-ic' }, ic), el('aside', { class: 'mi-ey', 'aria-label': 'Eylemler' }, el('h4', null, 'Eylemler'), eylem(n.ad, n.menu), satir ? eylem(satir.h[0].nodeType ? satir.k : satir.h[0], satir.menu) : null)));
      p.g.querySelector('.mi-ic').scrollTop = st; p.g.querySelector('.mi-ag').scrollTop = at;
    };
    p.git = id => { p.sec = id; p.ciz(); };
    p.ciz(); return p;
  }
};
L.calistir = { lpksetup: 'lpksetup', cmd: 'cmd', mstsc: 'mstsc', 'rsop.msc': 'rsop', taskmgr: 'gorev', perfmon: 'perfmon', eventvwr: 'olaylar', 'diskmgmt.msc': 'diskyon', 'gpmc.msc': 'gpmc', 'dsa.msc': 'aduc', 'wf.msc': 'fw', notepad: 'notdef' };

/* ---- genel yardımcılar ---- */
const ipG = /^(25[0-5]|2[0-4]\d|1?\d?\d)(\.(25[0-5]|2[0-4]\d|1?\d?\d)){3}$/;
const ipTam = s => ipG.test((s || '').trim());
const ipN = s => s.split('.').reduce((a, b) => a * 256 + +b, 0);
const nIp = n => [24, 16, 8, 0].map(k => Math.floor(n / 2 ** k) % 256).join('.');
const agAyni = (a, b) => a && b && a.split('.').slice(0, 3).join('.') === b.split('.').slice(0, 3).join('.');
const kucuk = s => String(s || '').trim().toLocaleLowerCase('en');
const esit = (a, b) => String(a || '').trim().toLocaleLowerCase('tr') === String(b || '').trim().toLocaleLowerCase('tr') || kucuk(a) === kucuk(b);
const mb = n => n >= 1024 ? (n / 1024).toFixed(2).replace('.', ',') + ' GB' : (Number.isInteger(n) ? n : n.toFixed(1).replace('.', ',')) + ' MB';
