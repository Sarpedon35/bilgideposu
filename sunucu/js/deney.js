/* Sunucu masaüstü gerektirmeyen dört küçük uygulama. Her biri DENEY.ad(kok, bitti) biçiminde çalışır. */
'use strict';
const karistir = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const DENEY = {
  hizmet(kok, bitti) {
    const T = [['dosya', 'Dosya'], ['web', 'Web'], ['dhcp', 'DHCP'], ['dns', 'DNS'], ['dc', 'Etki alanı'], ['yazici', 'Yazdırma'], ['posta', 'E-posta']];
    const I = karistir([['Ortak klasördeki sınav takvimini aç.', 'dosya', 'Klasörleri dosya sunucusu paylaştırır.'], ['Okulun duyuru sayfasını göster.', 'web', 'Sayfaları web sunucusu yayınlar.'], ['Ağa yeni bağlandım, bana bir IP adresi ver.', 'dhcp', 'Adresleri DHCP dağıtır.'], ['www.okul.local adresinin IP’si nedir?', 'dns', 'Adları IP adresine DNS çevirir.'], ['Okul hesabımla oturum açmak istiyorum, parolamı doğrula.', 'dc', 'Merkezi hesapları etki alanı denetleyicisi doğrular.'], ['12 sayfalık ödevi zemin kattaki yazıcıya gönder.', 'yazici', 'Yazıcı kuyruğunu yazdırma sunucusu yönetir.'], ['Gelen kutumdaki yeni iletileri getir.', 'posta', 'İletileri e-posta sunucusu saklar.'], ['Bütün laboratuvar kullanıcılarına aynı masaüstü kısıtını uygula.', 'dc', 'Grup ilkeleri etki alanı denetleyicisinden dağıtılır.']]);
    let i = 0, hata = 0;
    const ist = el('p', { class: 'dn-istek', 'aria-live': 'polite' }), say = el('span', { class: 'dn-say' }), ger = el('p', { class: 'dn-geri', role: 'status' }), paket = el('i', { class: 'dn-paket' });
    const yaz = () => { say.textContent = (i + 1) + ' / ' + I.length; ist.textContent = I[i][0]; };
    const sec = (k, b) => {
      if (kilit) return;
      if (k !== I[i][1]) { hata++; ger.className = 'dn-geri yanlis'; ger.textContent = 'Bu istek ' + T.find(t => t[0] === k)[1] + ' sunucusunun işi değil. İsteği yeniden oku.'; return; }
      kilit = true; ger.className = 'dn-geri dogru'; ger.textContent = 'Doğru. ' + I[i][2];
      const r = b.getBoundingClientRect(), s = paket.parentNode.getBoundingClientRect(); paket.style.transform = `translate(${r.left - s.left + r.width / 2}px,${r.top - s.top + 8}px)`; b.classList.add('yan');
      setTimeout(() => { b.classList.remove('yan'); paket.style.transform = ''; kilit = false; if (++i < I.length) yaz(); else { ist.textContent = 'Bütün istekler karşılandı.'; ger.textContent = hata ? hata + ' yanlış yönlendirme yaptın.' : 'Hiç yanlış yapmadın.'; bitti(); } }, 1500 * L.hiz);
    };
    let kilit = false;
    kok.append(el('div', { class: 'dn hiz' }, el('div', { class: 'dn-pc' }, ik('pc', 44), el('div', null, say, ist)), el('div', { class: 'dn-raf' }, T.map(([k, a]) => { const b = el('button', { 'data-k': k, onclick: () => sec(k, b) }, ik({ dosya: 'klasor', web: 'dunya', dhcp: 'ag', dns: 'kitap', dc: 'grup', yazici: 'yazici', posta: 'belge' }[k], 30), el('span', null, a + ' sunucusu')); return b; })), ger, paket));
    yaz(); return { coz: () => kok.querySelector(`[data-k="${(I[i] || [])[1]}"]`) };
  },
  donanim(kok, bitti) {
    const G = [
      { ad: 'Server Core dosya sunucusu', a: 'Grafik arayüz yok. 20 kullanıcı küçük belgeler saklayacak. En düşük değerlerin altına inme, gereğinden fazlasını da alma.', c: 1.4, r: .5, d: 32, but: 260 },
      { ad: 'Masaüstü deneyimli okul sunucusu', a: 'Desktop Experience kurulacak. DHCP, DNS ve 200 GB ortak dosya çalışacak.', c: 1.4, r: 4, d: 250, but: 560 },
      { ad: 'Sanallaştırma sunucusu', a: 'Hyper-V üzerinde her biri 4 GB bellek ve 60 GB disk isteyen dört sanal makine çalışacak. Ana sistem için de 4 GB bellek ve 60 GB disk ayır.', c: 2.4, r: 20, d: 300, but: 1500 }];
    const C = [[1, 40], [1.4, 60], [2.4, 180], [3.2, 340]], R = [[.5, 20], [1, 30], [2, 45], [4, 70], [8, 120], [16, 210], [32, 380], [64, 720]], D = [[20, 30], [32, 40], [120, 60], [250, 90], [500, 140], [1000, 210], [2000, 330]];
    let i = 0; const yer = el('div', { class: 'dn' }); kok.append(yer);
    const say = n => String(n).replace('.', ','), bel = r => r < 1 ? '512 MB' : r + ' GB';
    const ciz = () => {
      const g = G[i], v = { c: 0, r: 0, d: 0 }, ger = el('p', { class: 'dn-geri', role: 'status' }), top = el('b'), cik = {};
      const hes = () => { const t = C[v.c][1] + R[v.r][1] + D[v.d][1]; top.textContent = t + ' / ' + g.but + ' birim'; top.parentNode.classList.toggle('asti', t > g.but); cik.c.textContent = say(C[v.c][0]) + ' GHz'; cik.r.textContent = bel(R[v.r][0]); cik.d.textContent = D[v.d][0] + ' GB'; return t; };
      const s = (k, ad, l) => { const id = 'dn-' + k; cik[k] = el('output', { for: id }); return el('div', { class: 'dn-ayar' }, el('label', { for: id }, ad), el('input', { id, type: 'range', min: 0, max: l.length - 1, value: 0, oninput: e => { v[k] = +e.target.value; hes(); } }), cik[k]); };
      yer.replaceChildren(el('p', { class: 'dn-say' }, 'Senaryo ' + (i + 1) + ' / ' + G.length), el('h3', null, g.ad), el('p', null, g.a), s('c', 'İşlemci', C), s('r', 'Bellek', R), s('d', 'Disk', D), el('p', { class: 'dn-butce' }, 'Bütçe: ', top), ger,
        el('button', { class: 'dugme', onclick: () => {
          const h = []; if (C[v.c][0] < g.c) h.push('İşlemci yetersiz.' + (g.c > 1.4 ? ' Dört sanal makine için daha hızlı bir işlemci seç.' : ' En az 1,4 GHz gerekir.'));
          if (R[v.r][0] < g.r) h.push(i === 2 ? 'Bellek yetersiz: 4 × 4 GB + 4 GB = 20 GB gerekiyor.' : i === 1 ? 'Bellek az. Masaüstü deneyimi en az 2 GB ister, roller için de yer bırak.' : 'Bellek en az 512 MB olmalı.');
          if (D[v.d][0] < g.d) h.push(i === 2 ? 'Disk yetersiz: 5 × 60 GB = 300 GB gerekiyor.' : i === 1 ? 'Disk yetersiz. 200 GB dosyanın yanında işletim sistemi için de en az 32 GB gerekir.' : 'Windows Server 2019 en az 32 GB disk ister.');
          if (hes() > g.but) h.push('Bütçeyi aştın. İhtiyaca en yakın değeri seç.');
          ger.className = 'dn-geri ' + (h.length ? 'yanlis' : 'dogru'); if (h.length) { ger.textContent = h.join(' '); return; }
          ger.textContent = 'Bu yapılandırma uygun.'; if (++i < G.length) setTimeout(ciz, 1200 * L.hiz); else { ger.textContent = 'Üç senaryoyu da tamamladın.'; bitti(); } } }, 'Yapılandırmayı dene')); hes();
    };
    ciz(); const X = [[1, 0, 1], [1, 3, 3], [2, 6, 4]];
    return { ayar: j => { const f = [...yer.querySelectorAll('input')]; f.forEach((e, n) => { e.value = X[j][n]; e.dispatchEvent(new Event('input')); }); return yer.querySelector('.dugme'); }, no: () => i };
  },
  katman(kok, bitti) {
    const G = [{ ad: 'Klasik yapı: her iş için ayrı fiziksel sunucu', d: ['Donanım', 'İşletim sistemi', 'Uygulama'] }, { ad: 'Tip 1: Hyper-V sunucusu', d: ['Donanım', 'Hipervizör', 'Sanal makineler', 'Konuk işletim sistemleri', 'Uygulamalar'] }, { ad: 'Tip 2: VirtualBox kullanan öğrenci bilgisayarı', d: ['Donanım', 'Ana işletim sistemi', 'Hipervizör programı', 'Sanal makine', 'Konuk işletim sistemi', 'Uygulama'] }];
    return DENEY._sira(kok, G, 'Katmanları alttan üste doğru sırayla ekle.', bitti, true);
  },
  _sira(kok, G, y, bitti, yigin) {
    let i = 0, n = 0; const yer = el('div', { class: 'dn' }); kok.append(yer);
    const ciz = () => {
      const g = G[i]; n = 0; const kule = el('ol', { class: yigin ? 'dn-kule' : 'dn-akis' }), ger = el('p', { class: 'dn-geri', role: 'status' });
      yer.replaceChildren(el('p', { class: 'dn-say' }, (i + 1) + ' / ' + G.length), el('h3', null, g.ad), el('p', null, y), el('div', { class: 'dn-iki' }, kule, el('div', { class: 'dn-parca' }, karistir(g.d).map(t => { const b = el('button', { 'data-t': t, onclick: () => {
        if (t !== g.d[n]) { ger.className = 'dn-geri yanlis'; ger.textContent = t + (n ? ', ' + g.d[n - 1] + ' katmanının hemen üstünde durmaz.' : ' en altta olamaz. Her şey neyin üstünde çalışır?'); return; }
        n++; b.disabled = true; kule.append(el('li', null, t)); ger.className = 'dn-geri dogru'; ger.textContent = '';
        if (n === g.d.length) { ger.textContent = 'Yapı tamam.'; if (++i < G.length) setTimeout(ciz, 1300 * L.hiz); else { ger.textContent = 'Üç yapıyı da kurdun. Tip 1 ile Tip 2 arasındaki farka bak: arada fazladan bir işletim sistemi var.'; bitti(); } } } }, t); return b; }))), ger);
    };
    ciz(); return { coz: () => { const g = G[Math.min(i, G.length - 1)]; return yer.querySelector(`[data-t="${g.d[n]}"]`); } };
  },
  dora(kok, bitti) {
    const A = [['Discover', 'ist', 'Yayın (broadcast)', 'Ağda DHCP sunucusu var mı?', '0.0.0.0 → 255.255.255.255'], ['Offer', 'srv', 'Yayın ya da tekil', 'Sana 192.168.1.50 adresini önerebilirim.', '192.168.1.254 → 255.255.255.255'], ['Request', 'ist', 'Yayın (broadcast)', '192.168.1.50 adresini istiyorum.', '0.0.0.0 → 255.255.255.255'], ['Acknowledge', 'srv', 'Yayın ya da tekil', 'Onaylandı. Adres 8 gün senin.', '192.168.1.254 → 255.255.255.255']];
    const NEDEN = ['Hiçbir şey başlamadı. İstemci önce sunucuyu aramalı.', 'İstemci sunucu arıyor. Şimdi yanıt sırası sunucuda.', 'Öneri geldi ama istemci daha kabul etmedi.', 'İstemci adresi istedi. Sunucu onaylamadan adres kullanılamaz.'];
    let n = 0; const ip = el('b', null, 'IP yok'), liste = el('ol', { class: 'dn-dora' }), ger = el('p', { class: 'dn-geri', role: 'status' }), yer = el('div', { class: 'dn' });
    yer.append(el('div', { class: 'dn-uc' }, el('span', null, ik('pc', 44), el('b', null, 'İstemci'), ip), el('span', null, ik('sunucu', 44), el('b', null, 'DHCP sunucusu'), '192.168.1.254')), liste, el('p', null, 'Sırada hangi paket var?'), el('div', { class: 'dn-parca yan' }, karistir(A).map(a => { const b = el('button', { 'data-t': a[0], onclick: () => {
      if (a !== A[n]) { ger.className = 'dn-geri yanlis'; ger.textContent = NEDEN[n]; return; }
      n++; b.disabled = true; liste.append(el('li', { class: a[1] }, el('b', null, 'DHCP ' + a[0]), el('span', null, a[3]), el('small', null, a[4] + ' · ' + a[2]))); ger.className = 'dn-geri dogru'; ger.textContent = '';
      if (n === 4) { ip.textContent = '192.168.1.50'; ger.textContent = 'İstemci adresini aldı.'; bitti(); } } }, 'DHCP ' + a[0]); return b; })), ger); kok.append(yer);
    return { coz: () => yer.querySelector(`[data-t="${(A[n] || [])[0]}"]`) };
  }
};
