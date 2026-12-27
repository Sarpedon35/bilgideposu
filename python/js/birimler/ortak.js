/* ortak.js: ders içeriğini kısa yazmak için yardımcılar. Yeni ders eklerken bunları kullan. */
const py = String.raw;
const BIRIMLER = [];
const Birim = b => BIRIMLER.push(b);
const P = h => ({ t: 'p', h });                                   // açıklama (HTML)
const K = (v, not) => ({ t: 'kod', v: v.map(([ad, k, g, ek]) => Object.assign({ ad, k: k.trim(), g: g || [] }, ek)), not }); // çalıştırılabilir örnekler: [ad, kod, örnek girdiler, {dosyalar, kaplumbaga, hata}]
const T = (k, s, d, a) => ({ t: 'tahmin', k: k.trim(), s, d, a });  // "ne yazdırır?" sorusu
const G = g => Object.assign({ t: 'gorev' }, g, { k: g.k.trim(), c: g.c.trim() }); // otomatik denetlenen görev
const N = (b, h) => ({ t: 'not', b, h });                         // kısa bilgi
const S = (m, a, s) => ({ t: 'sirala', m, a, s });                // sıraya diz
const B = (m, k, o) => ({ t: 'kutu', m, k, o });                  // doğru kutuya koy
const TB = (b, r) => ({ t: 'tablo', b, r });                      // tablo
const IZ = (id, k, g) => ({ t: 'iz', id, k: k.trim(), g: g || [] }); // adım adım izleme (izler.js'den)
