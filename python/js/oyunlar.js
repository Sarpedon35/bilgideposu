/* oyunlar.js: beş oyun. Her biri {ad, oz, kur(kutu) -> durdur()} biçimindedir. */
function rekorYaz(id, p) { const e = durum.rekor[id] || 0; if (p > e) { durum.rekor[id] = p; kaydet(); if (e || p) bildir('Yeni rekor: ' + p); return true; } return false; }

const OYUNLAR = {
'tur-avcisi': { ad: 'Tür avcısı', renk: 'cini', oz: 'Yılanı istenen veri türüne götür. "7" ile 7 aynı şey değil!', konu: 'int, float, str, bool', hedef: 12, kur(kutu) {
  const N = 12, H = 480 / N, cv = h('canvas', { width: 480, height: 480, tabindex: 0, 'aria-label': 'Oyun alanı. Ok tuşlarıyla yönet.' }), c = cv.getContext('2d');
  const hedefE = h('b.hedef'), puanE = h('b', '0'), canE = h('span.canlar'), not = h('p.oyun-not', { role: 'status' }, 'Başla’ya bas. Ok tuşları, kaydırma ya da düğmelerle yönet.');
  const bas = h('button.dugme', { type: 'button', onclick: basla }, ikon('oynat'), 'Başla');
  const TUR = { int: () => String(arasi(-9, 99)), float: () => secRast(['0.5', '3.14', '-1.5', '20.0', '7.25', '9.9', '1e3', '-0.1']), str: () => secRast(['"7"', '"evet"', '"3.5"', "'a'", '"True"', '" "', "'10'", '"Pito"']), bool: () => secRast(['True', 'False', '3 > 1', '2 == 5', 'not True', '4 != 4']) };
  let y, yon, sonYon, tas, can = 3, puan = 0, hedef = 'int', t = null, oynuyor = false, sar = 0;
  const bos = () => { for (let k = 0; k < 300; k++) { const x = arasi(0, N - 3), yy = arasi(0, N - 1); if (!y.some(q => q[1] === yy && q[0] >= x - 2 && q[0] <= x + 3) && !tas.some(q => Math.abs(q.y - yy) < 2 && Math.abs(q.x - x) < 4)) return [x, yy]; } return [0, 0]; };
  function dagit() { tas = []; const ts = Object.keys(TUR); for (const k of [hedef, hedef, ...karistir(ts.filter(q => q !== hedef))]) { const [x, yy] = bos(); let v; do v = TUR[k](); while (tas.some(q => q.v === v)); tas.push({ x, y: yy, k, v }); } }
  function yeniHedef() { hedef = secRast(Object.keys(TUR).filter(k => k !== hedef)); hedefE.textContent = hedef; dagit(); }
  function basla() { y = [[4, 6], [3, 6], [2, 6]]; yon = sonYon = [1, 0]; can = 3; puan = 0; tas = []; oynuyor = true; bas.hidden = true; not.textContent = 'Yalnızca hedef türdeki değerleri ye.'; yeniHedef(); yazi(); cv.focus({ preventScroll: true }); kutu.scrollIntoView({ block: 'start' }); clearTimeout(t); adim(); }
  function yazi() { puanE.textContent = puan; canE.textContent = 'Can: ' + can; }
  function adim() {
    if (!oynuyor || !cv.isConnected) return; sonYon = yon;
    const b = [(y[0][0] + yon[0] + N) % N, (y[0][1] + yon[1] + N) % N];
    if (y.some((q, i) => i < y.length - 1 && q[0] === b[0] && q[1] === b[1])) { can--; not.textContent = 'Kendi kuyruğunu ısırdın!'; y = y.slice(0, 3); sar = 4; if (can <= 0) return bitir(); yazi(); }
    y.unshift(b);
    const i = tas.findIndex(q => q.y === b[1] && b[0] >= q.x && b[0] <= q.x + 2);
    if (i >= 0) {
      const q = tas[i]; tas.splice(i, 1);
      if (q.k === hedef) { puan++; not.textContent = `${q.v} bir ${q.k}. Afiyet olsun!`; if (puan % 2 === 0) yeniHedef(); }
      else { can--; sar = 4; y.pop(); not.textContent = `${q.v} bir ${q.k}, hedef ise ${hedef} idi.`; if (can <= 0) return bitir(); yeniHedef(); }
      yazi();
    } else y.pop();
    ciz(); t = setTimeout(adim, Math.max(130, 260 - puan * 5));
  }
  function bitir() { oynuyor = false; yazi(); ciz(); bas.hidden = false; bas.lastChild.textContent = 'Yeniden oyna'; rekorYaz('tur-avcisi', puan); if (puan >= 12) kazan('oyun:tur-avcisi', 30, 'Tür avcısı oldun.'); not.textContent += ` Oyun bitti, puanın ${puan}. Rekorun ${durum.rekor['tur-avcisi'] || 0}.`; }
  function ciz() {
    const koyu = getComputedStyle(document.body).colorScheme === 'dark' || document.documentElement.classList.contains('koyu');
    for (let a = 0; a < N; a++) for (let b = 0; b < N; b++) { c.fillStyle = (a + b) % 2 ? (koyu ? '#2c1a46' : '#ffe9a3') : (koyu ? '#331f50' : '#ffe28a'); c.fillRect(a * H, b * H, H, H); }
    for (const q of tas || []) { c.fillStyle = '#25123b'; c.beginPath(); c.roundRect(q.x * H + 1, q.y * H + 1, H * 3 - 2, H - 2, 9); c.fill(); c.fillStyle = '#fff'; c.font = '700 24px "JetBrains Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(q.v, (q.x + 1.5) * H, (q.y + .54) * H, H * 3 - 10); }
    (y || []).forEach((q, i) => { c.fillStyle = sar > 0 ? '#f2545b' : '#00a19a'; c.beginPath(); c.roundRect(q[0] * H + 1, q[1] * H + 1, H - 2, H - 2, i ? 8 : 12); c.fill(); if (i) { c.fillStyle = i % 2 ? '#ffcb2e' : '#fff'; const x = (q[0] + .5) * H, z = (q[1] + .5) * H; c.beginPath(); c.moveTo(x - 7, z); c.lineTo(x, z - 7); c.lineTo(x + 7, z); c.lineTo(x, z + 7); c.fill(); } else for (const s of [-1, 1]) { const x = (q[0] + .5) * H + yon[0] * 5 + yon[1] * s * 7, z = (q[1] + .5) * H + yon[1] * 5 + yon[0] * s * 7; c.fillStyle = '#fff'; c.beginPath(); c.arc(x, z, 5, 0, 7); c.fill(); c.fillStyle = '#25123b'; c.beginPath(); c.arc(x + yon[0] * 2, z + yon[1] * 2, 2.5, 0, 7); c.fill(); } });
    if (sar > 0) sar--;
  }
  const don = (a, b) => { if (oynuyor && (a !== -sonYon[0] || b !== -sonYon[1])) yon = [a, b]; };
  const YON = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], w: [0, -1], s: [0, 1], a: [-1, 0], d: [1, 0] };
  const tus = e => { const q = YON[e.key]; if (q && oynuyor && !/INPUT|TEXTAREA/.test(e.target.tagName)) { e.preventDefault(); don(...q); } };
  document.addEventListener('keydown', tus);
  let d0; cv.addEventListener('pointerdown', e => { d0 = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!d0) return; const a = e.clientX - d0[0], b = e.clientY - d0[1]; if (Math.max(Math.abs(a), Math.abs(b)) > 22) { Math.abs(a) > Math.abs(b) ? don(Math.sign(a), 0) : don(0, Math.sign(b)); d0 = [e.clientX, e.clientY]; } });
  cv.addEventListener('pointerup', () => d0 = null);
  const ok = (i, a, b, ad) => h('button.ikondugme', { type: 'button', 'aria-label': ad, onclick: () => don(a, b) }, ikon(i));
  y = [[6, 6], [5, 6], [4, 6], [3, 6]]; yon = sonYon = [1, 0]; tas = [{ x: 8, y: 6, v: '42' }, { x: 1, y: 2, v: '"42"' }, { x: 6, y: 10, v: '4.2' }]; ciz(); if (document.fonts) document.fonts.ready.then(() => cv.isConnected && !oynuyor && ciz());
  kutu.append(h('div.skor', h('span', 'Hedef tür: ', hedefE), h('span', 'Puan: ', puanE), canE), h('div.saha', cv, h('div.kumanda', ok('yukari', 0, -1, 'Yukarı'), ok('sol', -1, 0, 'Sola'), ok('sag', 1, 0, 'Sağa'), ok('asagi', 0, 1, 'Aşağı'))), h('div.dugmeler', bas), not); hedefE.textContent = '?'; yazi();
  return () => { oynuyor = false; clearTimeout(t); document.removeEventListener('keydown', tus); };
} },

'kod-yapbozu': { ad: 'Kod yapbozu', renk: 'kobalt', oz: 'Dağılmış satırları sıraya diz, girintileri ayarla, programı kurtar.', konu: 'sıra ve girinti', hedef: 8, kur(kutu) {
  const Y = [
    ['Adını sorup selam ver.', 'ad = input("Adın: ")\nprint("Selam", ad)', ['Ece']],
    ['Bir kenarı 5 olan karenin alanını yazdır.', 'kenar = 5\nalan = kenar ** 2\nprint(alan)'],
    ['3’ten geriye say, sonra Hop! de.', 'for i in range(3, 0, -1):\n    print(i)\nprint("Hop!")'],
    ['Çift mi tek mi, karar ver.', 'sayi = 7\nif sayi % 2 == 0:\n    print("Çift")\nelse:\n    print("Tek")'],
    ['Listedeki en uzun kelimeyi bul.', 'kelimeler = ["at", "fil", "zürafa", "kedi"]\nen_uzun = ""\nfor k in kelimeler:\n    if len(k) > len(en_uzun):\n        en_uzun = k\nprint(en_uzun)'],
    ['Pil bitene kadar oyna.', 'pil = 30\nwhile pil > 0:\n    print("Pil:", pil)\n    pil -= 10\nprint("Kapandı")'],
    ['İki sayının büyüğünü döndüren fonksiyon.', 'def buyuk(a, b):\n    if a > b:\n        return a\n    return b\nprint(buyuk(4, 9))'],
    ['Harfleri say.', 'sayim = {}\nfor harf in "baba":\n    sayim[harf] = sayim.get(harf, 0) + 1\nprint(sayim)'],
    ['Hatalı girişte çökme.', 'try:\n    sayi = int("on")\n    print(sayi)\nexcept ValueError:\n    print("Rakam yaz")'],
    ['Yıldızlardan üçgen.', 'for satir in range(1, 4):\n    for i in range(satir):\n        print("*", end="")\n    print()\nprint("Bitti")'],
  ];
  let no = Math.min(durum.rekor['kod-yapbozu'] || 0, Y.length - 1), dizi, havuz;
  const bas = h('p.yonerge'), ust = h('ol.dizi.kod'), alt = h('div.havuz.kod'), son = h('p.cevap', { role: 'status' }), say = h('b');
  const den = h('button.dugme.denetle', { type: 'button', onclick: bak }, ikon('tik'), 'Denetle'), ileri = h('button.dugme', { type: 'button', hidden: true, onclick: () => { no = (no + 1) % Y.length; ac(); } }, 'Sıradaki', ikon('sag'));
  function ac() { const s = Y[no][1].split('\n'); havuz = karistir(s.map((x, i) => ({ y: x.trim(), i }))); if (havuz.every((x, i) => x.i === i)) havuz.reverse(); dizi = []; bas.textContent = Y[no][0]; say.textContent = `${no + 1} / ${Y.length}`; son.textContent = ''; ileri.hidden = true; den.hidden = false; ciz(); }
  function ciz(odak) {
    ust.replaceChildren(...dizi.map((x, i) => h('li', { style: `--g:${x.g}` }, h('button.ikondugme', { type: 'button', 'aria-label': 'Girintiyi azalt', disabled: !x.g, onclick: () => { x.g--; ciz([i, 0]); } }, ikon('sol')), h('button.ikondugme', { type: 'button', 'aria-label': 'Girintiyi artır', disabled: x.g > 2, onclick: () => { x.g++; ciz([i, 1]); } }, ikon('sag')), h('button.satir', { type: 'button', title: 'Havuza geri koy', html: renklendir(x.y), onclick: () => { dizi.splice(i, 1); havuz.push(x); ciz(); } }))));
    ust.classList.toggle('bos', !dizi.length); alt.replaceChildren(...havuz.map(x => h('button', { type: 'button', html: renklendir(x.y), onclick: () => { havuz = havuz.filter(q => q !== x); const o = dizi[dizi.length - 1]; x.g = o ? o.g : 0; dizi.push(x); ciz(); } })));
    den.disabled = havuz.length > 0; if (odak && ust.children[odak[0]]) { const b = ust.children[odak[0]].children[odak[1]]; (b.disabled ? ust.children[odak[0]].children[1 - odak[1]] : b).focus(); }
  }
  async function bak() {
    son.textContent = 'Pito deniyor…'; await motorYukle();
    const kos = async k => { let c = '', i = 0; const g = Y[no][2] || []; const r = await Motor.calistir(k, { cikti: t => c.length < 3000 && (c += t), girdi: () => g[i++] || '', sure: 1200 }); return [c, r]; };
    const [c1] = await kos(Y[no][1]), [c2, r] = await kos(dizi.map(x => '    '.repeat(x.g) + x.y).join('\n'));
    if (r.ok && c1 === c2) { son.textContent = 'Program kurtuldu! Çıktı: ' + c2.trim().replace(/\n/g, ' | '); den.hidden = true; ileri.hidden = false; rekorYaz('kod-yapbozu', no + 1); if (no === 7) kazan('oyun:kod-yapbozu', 30, 'Sekiz yapboz tamam.'); }
    else son.textContent = r.hata ? `${r.hata.satir ? r.hata.satir + '. satır: ' : ''}${r.hata.aciklama || r.hata.mesaj}` : 'Program çalıştı ama beklenen sonucu vermedi. Sırayı ve girintileri gözden geçir.';
  }
  kutu.append(h('div.skor', h('span', 'Yapboz: ', say), h('span.kucuk', 'Satıra dokununca eklenir. Oklar girintiyi değiştirir.')), bas, ust, alt, h('div.dugmeler', den, ileri, h('button.metin', { type: 'button', onclick: ac }, 'Baştan diz')), son); ac(); return () => {};
} },

'hata-avi': { ad: 'Hata avı', renk: 'mercan', oz: 'Kodun içine bir güve girmiş. Bozuk satırı bul, doğru ilacı seç.', konu: 'hata ayıklama', hedef: 8, kur(kutu) {
  /* [kod, hatalı satır, [doğru düzeltme, yanlışlar], açıklama] */
  const S = [
    ['puan = 80\nif puan > 50\n    print("Geçti")', 2, ['if puan > 50:', 'if (puan > 50)', 'if puan => 50:'], 'if satırı iki nokta ile biter.'],
    ['yas = input("Yaş: ")\nseneye = yas + 1\nprint(seneye)', 1, ['yas = int(input("Yaş: "))', 'yas = input(int("Yaş: "))', 'yas = str(input("Yaş: "))'], 'input() metin verir, hesap için int() gerekir.'],
    ['renkler = ["mor", "sarı"]\nprint(renkler[0])\nprint(renkler[2])', 3, ['print(renkler[1])', 'print(renkler[3])', 'print(renkler(2))'], 'İki elemanın sıraları 0 ve 1’dir.'],
    ['i = 1\nwhile i <= 3:\n    print(i)\n    i - 1', 4, ['i += 1', 'i -= 1', 'i == i + 1'], 'Sayaç hiç değişmiyordu, döngü sonsuza giderdi.'],
    ['a = 60\nb = 80\nort = a + b / 2\nprint(ort)', 3, ['ort = (a + b) / 2', 'ort = a + (b / 2)', 'ort = a + b // 2'], 'Bölme önce yapılır, toplamı paranteze almalısın.'],
    ['def topla(a, b):\n    sonuc = a + b\n    print(sonuc)\n\nx = topla(2, 3) * 10', 3, ['return sonuc', 'print sonuc', 'break sonuc'], 'print değer geri vermez, x None * 10 olurdu.'],
    ['parola = "1234"\nif parola = "1234":\n    print("Açıldı")', 2, ['if parola == "1234":', 'if parola := 1234:', 'if parola === "1234":'], 'Karşılaştırma çift eşittir ile yapılır.'],
    ['ad = "Ela"\nyas = 15\nprint(ad + " " + yas)', 3, ['print(ad, yas)', 'print(ad + yas)', 'print(ad - " " - yas)'], 'Metin ile sayı + ile birleşmez.'],
    ['not_ortalama = 90\nif not_ortalama >= 50:\n    print("Geçti")\nelif not_ortalama >= 85:\n    print("Takdir")', 2, ['if not_ortalama >= 50 and not_ortalama < 85:', 'if not_ortalama <= 50:', 'elif not_ortalama >= 50:'], '90 ilk koşula takılıyordu, Takdir satırı ölü koddu.'],
    ['stok = {"kalem": 4}\nurun = "silgi"\nprint(stok[urun])', 3, ['print(stok.get(urun, 0))', 'print(stok(urun))', 'print(stok.urun)'], 'Olmayan anahtarda KeyError çıkar, get() varsayılan verir.'],
    ['for i in range(1, 5):\n    print(i)\n# 1 2 3 4 5 yazmalı', 1, ['for i in range(1, 6):', 'for i in range(5):', 'for i in range(0, 5):'], 'range bitiş sayısını dâhil etmez.'],
    ['import random\nzar = random.randint(1.6)\nprint(zar)', 2, ['zar = random.randint(1, 6)', 'zar = randint(1, 6)', 'zar = random(1, 6)'], 'İki sınır virgülle ayrılır.'],
    ['with open("not.txt", "w") as f:\n    f.write("Yeni satır\\n")\n# eski notlar silinmesin!', 1, ['with open("not.txt", "a") as f:', 'with open("not.txt", "r") as f:', 'with open("not.txt", "x") as f:'], '"w" eskiyi siler, "a" sona ekler.'],
    ['toplam = 0\nfor n in [4, 6]:\n    toplam = n\nprint(toplam)', 3, ['toplam += n', 'toplam == n', 'n += toplam'], 'Her turda üstüne yazılıyordu, biriktirmek için += gerekir.'],
  ];
  let sira, i, puan; const kod = h('div.av-kod'), sec = h('div.secenekler'), son = h('p.cevap', { role: 'status' }), pE = h('b'), nE = h('b'), ileri = h('button.dugme', { type: 'button', hidden: true, onclick: () => { i++; i < 10 ? soru() : bitir(); } }, 'Sıradaki', ikon('sag'));
  function bas() { sira = karistir(S).slice(0, 10); i = 0; puan = 0; kod.hidden = false; soru(); }
  function soru() {
    const [k, satir, sc, ac] = sira[i]; let ilk = true; ileri.hidden = true; sec.replaceChildren(); son.textContent = 'Hatanın olduğu satıra dokun.'; pE.textContent = puan; nE.textContent = `${i + 1} / 10`;
    kod.replaceChildren(...k.split('\n').map((s, n) => h('button', { type: 'button', html: `<small>${n + 1}</small>` + (renklendir(s) || ' '), onclick: e => {
      if (n + 1 !== satir) { ilk = false; e.currentTarget.classList.add('masum'); e.currentTarget.disabled = true; son.textContent = 'Bu satır masum. Aramaya devam.'; return; }
      $$('button', kod).forEach(b => b.disabled = true); e.currentTarget.classList.add('suclu'); son.textContent = 'Yakaladın! Yerine hangisi gelmeli?'; const hedef = e.currentTarget;
      sec.replaceChildren(...karistir(sc).map(x => h('button.kodlu', { type: 'button', html: renklendir(x), onclick: ev => {
        if (x !== sc[0]) { ilk = false; ev.currentTarget.classList.add('yanlis'); ev.currentTarget.disabled = true; son.textContent = 'Bu ilaç işe yaramaz.'; return; }
        $$('button', sec).forEach(b => b.disabled = true); ev.currentTarget.classList.add('dogru'); hedef.className = 'iyi'; hedef.innerHTML = `<small>${n + 1}</small>` + s.match(/^ */)[0] + renklendir(x); if (ilk) puan++; pE.textContent = puan; son.textContent = ac; ileri.hidden = false; ileri.focus({ preventScroll: true });
      } })));
    } })));
  }
  function bitir() { kod.hidden = true; sec.replaceChildren(h('button.dugme', { type: 'button', onclick: bas }, 'Yeni av')); ileri.hidden = true; rekorYaz('hata-avi', puan); if (puan >= 8) kazan('oyun:hata-avi', 30, 'Keskin göz!'); son.textContent = `10 hatanın ${puan} tanesini ilk denemede çözdün. ${puan >= 8 ? 'Harika göz!' : '8 ve üstü rozet kazandırır.'}`; }
  kutu.append(h('div.skor', h('span', 'Soru: ', nE), h('span', 'İlk denemede: ', pE)), kod, son, sec, h('div.dugmeler', ileri)); bas(); return () => {};
} },

'ne-yazdirir': { ad: 'Ne yazdırır?', renk: 'portakal', oz: '60 saniyede kaç kodu kafandan çalıştırabilirsin? Kodlar her seferinde değişir.', konu: 'kod okuma', hedef: 10, kur(kutu) {
  const a = arasi, U = [
    () => { const x = a(2, 9), y = a(2, 9), z = a(2, 5); return [`print(${x} + ${y} * ${z})`, (x + y) * z, x + y + z, x * y + z]; },
    () => { const x = a(13, 49), y = a(3, 9); return [`print(${x} // ${y}, ${x} % ${y})`, `${x % y} ${x / y | 0}`, `${(x / y | 0) + 1} ${x % y}`, `${x / y | 0} 0`]; },
    () => { const x = a(2, 9), n = a(2, 4); return [`x = "${x}"\nprint(x * ${n})`, x * n, x + n, `${x} * ${n}`]; },
    () => { const s = a(1, 4), e = s + a(3, 5); return [`for i in range(${s}, ${e}):\n    print(i, end=" ")`, Array.from({ length: e - s + 1 }, (_, i) => s + i).join(' '), Array.from({ length: e }, (_, i) => i).join(' '), Array.from({ length: e - s - 1 }, (_, i) => s + i + 1).join(' ')]; },
    () => { const x = a(3, 9), y = a(2, 5), z = a(2, 4); return [`x = ${x}\nx += ${y}\nx *= ${z}\nprint(x)`, x + y * z, x * z, x + y + z]; },
    () => { const m = karistir(['elma', 'nar', 'kivi', 'muz']), i = a(-1, 2); return [`m = ["${m.join('", "')}"]\nprint(m[${i}])`, ...m.filter((_, j) => j !== (i + 4) % 4)]; },
    () => { const p = a(30, 95), e = secRast([50, 60, 70]); return [`p = ${p}\nif p > ${e}:\n    print("A")\nelif p > ${e - 20}:\n    print("B")\nelse:\n    print("C")`, 'A', 'B', 'C', 'A B']; },
    () => { const n = a(3, 5), k = a(2, 4); return [`t = 0\nfor i in range(${n}):\n    t += ${k}\nprint(t)`, n + k, (n - 1) * k, (n + 1) * k]; },
    () => { const x = a(2, 9), y = a(2, 9); return [`def f(a, b=${y}):\n    return a - b\nprint(f(${x}))`, y - x, x + y, x * y]; },
    () => { const x = a(1, 9), y = a(1, 9), z = a(1, 9); return [`l = [${x}, ${y}]\nl.append(${z})\nprint(len(l), l[1])`, `3 ${z}`, `2 ${y}`, `3 ${x}`]; },
    () => { const x = a(1, 9), y = a(1, 9); return [`print(${x} > ${y} or ${y} == ${y})`, 'False', String(x), 'Hata']; },
    () => { const x = a(1, 9), y = a(1, 9); return [`print(${x} < ${y} and ${x} != ${x})`, 'True', String(y), 'Hata']; },
    () => { const x = a(1, 9), y = a(10, 19); return [`d = {"a": ${x}}\nd["b"] = ${y}\nd["a"] = ${x + 1}\nprint(d["a"], len(d))`, `${x} 2`, `${x + 1} 3`, `${x} 3`]; },
    () => { const n = a(5, 9), k = a(2, 4); return [`i = ${n}\nwhile i > ${k}:\n    i -= 2\nprint(i)`, k, k - 2, n - 2, k + 1]; },
    () => { const x = a(3, 9) + .5; return [`print(int(${x}) + 1)`, x + 1, Math.round(x) + 1, Math.floor(x)]; },
  ];
  let sure, puan, zaman, son = -1, aktif = false; const sE = h('b', '60'), pE = h('b', '0'), kod = h('div'), sec = h('div.secenekler.ikili-sec'), not = h('p.cevap', { role: 'status' }, 'Süre, Başla’ya basınca işlemeye başlar. Yanlış cevap 3 saniye götürür.'), bas = h('button.dugme', { type: 'button', onclick: basla }, ikon('oynat'), 'Başla');
  async function basla() { bas.hidden = true; not.textContent = 'Hazırlanıyor…'; await motorYukle(); sure = 60; puan = 0; aktif = true; pE.textContent = 0; not.textContent = ''; clearInterval(zaman); zaman = setInterval(() => { sure--; sE.textContent = Math.max(0, sure); if (sure <= 0 || !kutu.isConnected) bitir(); }, 1000); sE.textContent = 60; soru(); }
  async function soru() {
    let i; do i = arasi(0, U.length - 1); while (i === son); son = i; const [k, ...y] = U[i](); let c = '';
    await Motor.calistir(k, { cikti: t => c += t }); c = c.trim(); if (!aktif) return;
    const s = [c]; for (const x of karistir(y.map(String))) if (!s.includes(x) && s.length < 4) s.push(x);
    for (let n = 1; s.length < 4; n++) { const x = /^-?\d+$/.test(c) ? String(+c + n) : ['Hata', 'None', '0'][n - 1]; if (!s.includes(x)) s.push(x); }
    kod.replaceChildren(kodKutusu(k)); sec.replaceChildren(...karistir(s).map(x => h('button.kodlu', { type: 'button', onclick: e => { if (!aktif) return; if (x === c) { puan++; pE.textContent = puan; not.textContent = 'Doğru!'; soru(); } else { sure -= 3; e.currentTarget.disabled = true; e.currentTarget.classList.add('yanlis'); not.textContent = 'Olmadı, 3 saniye gitti.'; } } }, x)));
  }
  function bitir() { if (!aktif) return; aktif = false; clearInterval(zaman); sec.replaceChildren(); kod.replaceChildren(); bas.hidden = false; bas.lastChild.textContent = 'Yeniden oyna'; rekorYaz('ne-yazdirir', puan); if (puan >= 10) kazan('oyun:ne-yazdirir', 30, 'Zihnin bir yorumlayıcı!'); not.textContent = `Süre doldu. ${puan} kod çözdün. Rekorun ${durum.rekor['ne-yazdirir'] || 0}.`; }
  kutu.append(h('div.skor', h('span', 'Süre: ', sE), h('span', 'Puan: ', pE)), kod, sec, h('div.dugmeler', bas), not); return () => { aktif = false; clearInterval(zaman); };
} },

'desen-studyosu': { ad: 'Desen stüdyosu', renk: 'gul', oz: 'Sürgülerle oyna, kaplumbağa deseni çizsin, kodu da kendiliğinden yazılsın.', konu: 'turtle ve döngü', kur(kutu) {
  const d = { kenar: 4, boy: 90, tekrar: 24, kalin: 2 }; let renk = 0, z;
  const PAL = { 'Çini': ['teal', 'navy', 'crimson'], 'Lale': ['crimson', 'orange', 'purple'], 'Gece': ['navy', 'purple', 'teal'], 'Bahar': ['green', 'gold', 'deeppink'] };
  const kod = () => `import turtle\nk = turtle.Turtle()\nk.speed(0)\nk.pensize(${d.kalin})\nrenkler = ["${Object.values(PAL)[renk].join('", "')}"]\n\nfor i in range(${d.tekrar}):\n    k.color(renkler[i % 3])\n    for j in range(${d.kenar}):\n        k.forward(${d.boy})\n        k.right(360 / ${d.kenar})\n    k.right(360 / ${d.tekrar})`;
  const ed = Editor({ kod: kod() });
  const surgu = (k, ad, a, b) => { const o = h('output', d[k]); return h('label.surgu', h('span', ad, o), h('input', { type: 'range', min: a, max: b, value: d[k], oninput: e => { d[k] = +e.target.value; o.textContent = d[k]; yenile(); } })); };
  function yenile() { ed.yaz(kod()); clearTimeout(z); z = setTimeout(() => { if (kutu.isConnected) ed.calistir(); }, 450); }
  kutu.append(h('div.studyo', h('div', surgu('kenar', 'Kenar sayısı', 3, 9), surgu('boy', 'Kenar uzunluğu', 20, 110), surgu('tekrar', 'Tekrar', 1, 36), surgu('kalin', 'Kalem kalınlığı', 1, 8), sekme(Object.keys(PAL), i => { renk = i; yenile(); }, 'Renk paleti'), h('button.dugme', { type: 'button', onclick: () => { const s = $$('input[type=range]', kutu); s.forEach(e => { e.value = arasi(+e.min, +e.max); e.dispatchEvent(new Event('input')); }); } }, 'Şaşırt beni')), ed.kok));
  setTimeout(() => kutu.isConnected && ed.calistir(), 300); return () => { clearTimeout(z); ed.durdur(); };
} },
};
