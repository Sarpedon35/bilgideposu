/* Uygulamalar 1: Sunucu Yöneticisi, sistem ve ağ ayarları, dosya gezgini, Not Defteri, komut istemi, tarayıcı */
'use strict';
const ARAC = [
  ['aduc', 'adds'], ['gpmc', 'gpmc'], ['yonetim', null], ['dfs', 'dfs'], ['dhcp', 'dhcp'], ['dns', 'dns'], ['fsrm', 'fsrm'], ['fw', null], ['hyperv', 'hyperv'], ['iis', 'iis'],
  ['kaynak', null], ['olaylar', null], ['perfmon', null], ['sbackup', 'backup'], ['print', 'print'], ['wds', 'wds']
];
const aracAcik = (m, r) => !r || (r === 'dfs' ? L.rolVar(m, 'dfsn') || L.rolVar(m, 'dfsr') : L.rolVar(m, r));
L.baslatUyg = m => m.tur === 'sunucu'
  ? ['sy', 'ayarlar', 'gezgin', 'gorev', 'fwstd', 'kullanicilar', 'cmd', 'notdef', 'tarayici', 'sistem', 'agb', ...ARAC.filter(a => aracAcik(m, a[1])).map(a => a[0]), ...(m.kayitliProg || [])]
  : ['aygit', 'agb', 'cmd', 'gezgin', 'notdef', 'sistem', 'tarayici', 'mstsc'];

L.rolKur = (m, liste) => {
  liste.forEach(r => { if (!m.roller.includes(r)) m.roller.push(r); });
  if (liste.includes('iis') && !m.fw.kural.some(k => k.port === 80)) {
    m.fw.kural.push({ ad: 'World Wide Web Hizmetleri (HTTP Trafiği-Gelen)', tur: 'onceden', port: 80, proto: 'TCP', etkin: true, eylem: 'izin', profil: ['etki', 'ozel', 'ortak'] }, { ad: 'World Wide Web Hizmetleri (HTTPS Trafiği-Gelen)', tur: 'onceden', port: 443, proto: 'TCP', etkin: true, eylem: 'izin', profil: ['etki', 'ozel', 'ortak'] });
    L.S.iis.site.push({ ad: 'Default Web Site', yol: 'C:\\inetpub\\wwwroot', proto: 'http', port: 80, host: '', belge: ['Default.htm', 'Default.asp', 'index.htm', 'index.html', 'iisstart.htm', 'default.aspx'], gozat: false, calis: true });
  }
  if (liste.includes('print')) { L.S.yzRol = true; if (!m.fw.kural.some(k => k.port === 80)) m.fw.kural.push({ ad: 'World Wide Web Hizmetleri (HTTP Trafiği-Gelen)', tur: 'onceden', port: 80, proto: 'TCP', etkin: true, eylem: 'izin', profil: ['etki', 'ozel', 'ortak'] }); }
};
const rolSecenek = (m, kaldir) => ROLLER.map(([k, a, ic]) => [k, a, { ic, kapali: kaldir ? !m.roller.includes(k) : m.roller.includes(k), on: (c, inp, v) => {
  if (kaldir || !c || !['hyperv', 'dhcp', 'dns', 'iis', 'adds', 'print', 'wds', 'dfsn', 'dfsr', 'fsrm'].includes(k)) return;
  L.mesaj('Rol ve Özellik Ekleme Sihirbazı', a + ' için gerekli olan özellikler eklensin mi?\nYönetim araçları (Remote Server Administration Tools) da yüklenir.', [['Özellik Ekle'], ['İptal', () => { inp.checked = false; v.rol = v.rol.filter(x => x !== k); }]]);
} }]);

function rolSihirbazi(m, kaldir) {
  const bilgi = v => v.rol.includes('hyperv');
  if (kaldir) return L.sihir({ b: 'Rol ve Özellik Kaldırma Sihirbazı', ikon: 'sunucu', v: { rol: m.roller.filter(r => ROLLER.some(x => x[0] === r)), oz: m.roller.filter(r => OZELLIKLER.some(x => x[0] === r)) }, son: 'Kaldır', sure: 1800, surerken: 'Özellikler ' + m.ad + ' üzerinden kaldırılıyor...', bitti: 'Kaldırma başarılı.',
    adim: [
      { ad: 'Sunucu Seçimi', alan: ['Rol ve özelliklerin kaldırılacağı sunucuyu seçin.', ['sun', 'Sunucu Havuzu', 'radyo', m.ad, [[m.ad, m.ad, m.ag.ip + ' · Microsoft Windows Server 2019 Standard']]]] },
      { ad: 'Sunucu Rolleri', alan: ['Kaldırmak istediğin rolün işaretini kaldır.', ['rol', 'Roller', 'cok', [], rolSecenek(m, true)]] },
      { ad: 'Özellikler', alan: ['Kaldırılacak özellik yoksa ilerle.', ['oz', 'Özellikler', 'cok', [], OZELLIKLER.map(o => [o[0], o[1], { kapali: !m.roller.includes(o[0]) }])]] },
      { ad: 'Onay', alan: v => { const k = m.roller.filter(r => !v.rol.includes(r) && !v.oz.includes(r)); return [k.length ? 'Aşağıdaki roller ve özellikler kaldırılacak:' : 'Hiçbir rolün işareti kaldırılmadı.', ...k.map(r => '• ' + rolAd(r))]; }, kontrol: v => m.roller.every(r => v.rol.includes(r) || v.oz.includes(r)) ? 'Kaldırılacak bir rol seçmedin. Geri dönüp bir işaret kaldır.' : null }],
    bitir: v => { const k = m.roller.filter(r => !v.rol.includes(r) && !v.oz.includes(r)); m.roller = m.roller.filter(r => !k.includes(r)); L.iz('rolKaldir', { m: m.id, rol: k }); } });
  const rdsMi = v => v.tur === 'rds';
  return L.sihir({ b: 'Rol ve Özellik Ekleme Sihirbazı', ikon: 'sunucu', son: 'Yükle', sure: 2200, surerken: 'Özellik yüklemesi ' + m.ad + ' üzerinde sürüyor...', v: { rol: [], oz: [] },
    bitti: v => v.rol.includes('adds') ? 'Yükleme başarılı. Bu sunucunun etki alanı denetleyicisi olması için ek adımlar gerekiyor: Sunucu Yöneticisi penceresindeki bildirimden devam et.' : v.rol.includes('dhcp') ? 'Yükleme başarılı. DHCP Administrators ve DHCP Users grupları oluşturuldu.' : 'Yükleme başarılı.',
    adim: [
      { ad: 'Başlamadan Önce', alan: ['Bu sihirbaz sunucuya rol, rol hizmeti ve özellik yüklemene yardım eder.', '• Administrator hesabının güçlü bir parolası olmalı.', '• Sabit IP adresi gibi ağ ayarları yapılmış olmalı.', '• En son güvenlik güncelleştirmeleri yüklü olmalı.', el('p', null, 'Rol kaldırmak için: ', el('button', { type: 'button', class: 'lnk', onclick: () => { L.kapat(L.ust(m)); rolSihirbazi(m, true); } }, 'Rol ve Özellik Kaldırma Sihirbazını başlatın'))] },
      { ad: 'Yükleme Türü', alan: [['tur', '', 'radyo', 'rol', [['rol', 'Rol tabanlı veya özellik tabanlı yükleme', 'Tek bir sunucuyu rol, rol hizmeti ve özellik ekleyerek yapılandır.'], ['rds', 'Uzak Masaüstü Hizmetleri yüklemesi', 'Sanal makine veya oturum tabanlı masaüstü dağıtımı oluştur.']]]] },
      { ad: 'Dağıtım Türü', atla: v => !rdsMi(v), alan: [['dt', '', 'radyo', 'hizli', [['std', 'Standart dağıtım', 'Hizmetleri birden fazla sunucuya dağıt.'], ['hizli', 'Hızlı Başlangıç', 'Tüm hizmetleri tek sunucuya kur.']]]] },
      { ad: 'Dağıtım Senaryosu', atla: v => !rdsMi(v), alan: [['ds', '', 'radyo', 'oturum', [['vm', 'Sanal makine tabanlı masaüstü dağıtımı', 'Her kullanıcı bir sanal bilgisayara bağlanır.'], ['oturum', 'Oturum tabanlı masaüstü dağıtımı', 'Kullanıcılar sunucudaki oturumlara bağlanır.']]]] },
      { ad: 'Sunucu Seçimi', alan: [['sun', 'Sunucu Havuzu', 'radyo', m.ad, [[m.ad, m.ad, (m.ag.ip || 'IP yok') + ' · Microsoft Windows Server 2019 Standard']]]], kontrol: v => rdsMi(v) && m.dc ? 'Uzak Masaüstü Hizmetleri etki alanı denetleyicisine kurulmamalı. Etki alanına üye başka bir sunucu seç.' : rdsMi(v) && !m.etki ? 'Bu dağıtım için sunucu bir etki alanına üye olmalı.' : null },
      { ad: 'Sunucu Rolleri', atla: rdsMi, alan: [['rol', 'Roller (File and Storage Services bileşenleri girintili gösterilir)', 'cok', [], rolSecenek(m)]] },
      { ad: 'Özellikler', atla: rdsMi, alan: [['oz', 'Özellikler', 'cok', [], OZELLIKLER.map(o => [o[0], o[1], { kapali: m.roller.includes(o[0]) }])]], kontrol: v => v.rol.length + v.oz.length ? null : 'Henüz bir rol ya da özellik seçmedin. Geri dönüp seçim yap ya da burada bir özellik işaretle.' },
      { ad: 'Hyper-V', atla: v => !bilgi(v), alan: ['Hyper-V rolü sanal makine oluşturmanı ve yönetmeni sağlar.', 'Başlamadan önce sunucudaki ağ bağlantılarını belirle; sanal anahtarlar bunları kullanır.'] },
      { ad: 'Sanal Anahtarlar', atla: v => !bilgi(v), alan: ['Sanal anahtar için ağ bağdaştırıcısı seçebilirsin. Sonradan da oluşturulabildiği için boş bırakabilirsin.', ['va', 'Ağ bağdaştırıcıları', 'cok', [], [['e0', 'Ethernet0 · Intel(R) 82574L Gigabit']]]] },
      { ad: 'Geçiş', atla: v => !bilgi(v), alan: ['Dinamik geçiş, çalışan sanal makineyi başka sunucuya taşır.', ['gc', 'Bu sunucunun dinamik geçiş göndermesine ve almasına izin ver', 'kutu', false]] },
      { ad: 'Varsayılan Depolar', atla: v => !bilgi(v), alan: [['vhd', 'Sanal sabit disk dosyalarının konumu', 'metin', 'C:\\Hyper-V\\Virtual Hard Disks'], ['vmy', 'Yapılandırma dosyalarının konumu', 'metin', 'C:\\Hyper-V']] },
      { ad: 'Rol Hizmetleri', atla: v => !v.rol.includes('rds'), alan: ['Uzak Masaüstü Hizmetleri için rol hizmetlerini seç.', ['rh', 'Rol hizmetleri', 'cok', ['sh'], [['cb', 'Remote Desktop Connection Broker'], ['gw', 'Remote Desktop Gateway'], ['li', 'Remote Desktop Licensing'], ['sh', 'Remote Desktop Session Host'], ['vh', 'Remote Desktop Virtualization Host'], ['wa', 'Remote Desktop Web Access']]]] },
      { ad: 'WDS Rol Hizmetleri', atla: v => !v.rol.includes('wds'), alan: [['wh', 'Rol hizmetleri', 'cok', ['dep', 'tra'], [['dep', 'Deployment Server'], ['tra', 'Transport Server']]]] },
      { ad: 'Yazdırma Rol Hizmetleri', atla: v => !v.rol.includes('print'), alan: [['ph', 'Rol hizmetleri', 'cok', ['ps', 'ip'], [['ps', 'Print Server'], ['ip', 'Internet Printing'], ['lpd', 'LPD Service']]]] },
      { ad: 'Onay', alan: v => ['Aşağıdaki öğeler ' + m.ad + ' üzerine yüklenecek:', ...(rdsMi(v) ? ['• Remote Desktop Connection Broker', '• Remote Desktop Session Host', '• Remote Desktop Web Access'] : [...v.rol, ...v.oz].map(r => '• ' + rolAd(r))), ['yb', 'Gerekirse hedef sunucuyu otomatik olarak yeniden başlat', 'kutu', false]] }],
    bitir: v => { const l = rdsMi(v) ? ['rds'] : [...v.rol, ...v.oz]; L.rolKur(m, l); if (rdsMi(v)) L.S.rds = { tur: v.dt, sen: v.ds }; if (l.includes('hyperv')) m.yeniden = true; L.iz('rolEkle', { m: m.id, rol: l }); } });
}

L.uyg.sy = { ad: 'Sunucu Yöneticisi', en: 'Server Manager', ikon: 'sunucu', ac(m) {
  let sayfa = 'pano';
  const p = L.pencere({ baslik: 'Sunucu Yöneticisi', ikon: 'sunucu', w: 900, h: 540, ciz: p => {
    const git = s => () => { sayfa = s; p.ciz(); };
    const rolr = m.roller.filter(r => ROLLER.some(x => x[0] === r));
    const bild = L.rolVar(m, 'adds') && !m.dc;
    const pr = m.etki ? 'Etki Alanı' : 'Özel';
    const satir = (a, t, f) => el('tr', null, el('th', null, a), el('td', null, f ? el('button', { class: 'lnk', onclick: f }, t) : t));
    p.g.classList.add('sy');
    p.g.replaceChildren(
      el('div', { class: 'sy-ust' }, el('b', null, sayfa === 'yerel' ? 'Yerel Sunucu' : sayfa === 'pano' ? 'Pano' : rolAd(sayfa)),
        bild ? el('button', { class: 'bildirim', onclick: e => L.menu(e, [['Bu sunucuyu etki alanı denetleyicisine yükselt', () => L.dcpromo(m)]]) }, ik('uyari'), 'Bildirim') : null,
        el('button', { onclick: e => L.menu(e, [['Rol ve Özellik Ekle', () => rolSihirbazi(m)], ['Rolleri ve Özellikleri Kaldır', () => rolSihirbazi(m, true)]]) }, 'Yönet'),
        el('button', { onclick: e => L.menu(e, ARAC.filter(a => aracAcik(m, a[1])).map(a => [L.uyg[a[0]].arac || L.uyg[a[0]].ad, () => L.ac(a[0])])) }, 'Araçlar')),
      el('nav', { class: 'sy-sol' }, [['pano', 'Pano'], ['yerel', 'Yerel Sunucu'], ...rolr.filter(r => r !== 'fserver' && !['dfsn', 'dfsr', 'fsrm'].includes(r)).map(r => [r, rolAd(r)])].map(([k, t]) => el('button', { class: sayfa === k ? 'secili' : null, onclick: git(k) }, t))),
      el('div', { class: 'sy-ic' }, sayfa === 'pano' ? [
        el('div', { class: 'hizli' }, el('h4', null, 'Sunucu Yöneticisi’ne hoş geldin'), el('ol', null, [['Bu yerel sunucuyu yapılandır', git('yerel')], ['Rol ve özellik ekle', () => rolSihirbazi(m)], ['Yönetilecek diğer sunucuları ekle', null], ['Bir sunucu grubu oluştur', null]].map(([t, f]) => el('li', null, f ? el('button', { class: 'lnk', onclick: f }, t) : t)))),
        el('div', { class: 'karolar' }, [...rolr, 'yerel'].map(r => el('div', { class: 'karo' }, el('b', null, r === 'yerel' ? 'Yerel Sunucu' : rolAd(r)), el('span', null, '↑ Yönetilebilirlik'), el('span', null, 'Olaylar'), el('span', null, 'Hizmetler'))))]
        : sayfa === 'yerel' ? el('table', { class: 'ozl' }, el('tbody', null,
          satir('Bilgisayar adı', m.ad, () => sistemOzellik(m)), satir(m.etki ? 'Etki alanı' : 'Çalışma grubu', m.etki || m.wg, () => sistemOzellik(m)),
          satir('Windows Defender Güvenlik Duvarı', pr + ': ' + (m.fw.acik[m.etki ? 'etki' : 'ozel'] ? 'Açık' : 'Kapalı'), () => L.ac('fwstd')), satir('Uzak Masaüstü', m.uzak ? 'Etkin' : 'Devre dışı', () => sistemOzellik(m, 'uzak')),
          satir('Ethernet0', m.ag.dhcp ? 'DHCP tarafından atanan IPv4 adresi, IPv6 etkin' : m.ag.ip + ', IPv6 etkin', () => L.ac('agb')), satir('İşletim sistemi', 'Microsoft Windows Server 2019 Standard'), satir('Windows Update', L.S.gun.bekleyen.length ? 'Yüklenmeyi bekleyen güncelleştirmeler var' : 'Güncel', () => L.ac('ayarlar')), satir('Son yedek', L.S.yedek.kayit.length ? L.S.yedek.kayit[0].zaman : 'Yok')),
          m.yeniden || m.bekleyenAd ? el('tbody', null, el('tr', null, el('td', { colspan: 2 }, el('p', { class: 'serit' }, 'Değişikliklerin uygulanması için sunucu yeniden başlatılmalı. ', el('button', { class: 'lnk', onclick: () => L.yenidenBaslat(m) }, 'Şimdi yeniden başlat'))))) : null)
          : el('div', null, el('h4', null, rolAd(sayfa)), el('p', null, 'Bu rol ' + m.ad + ' üzerinde çalışıyor. Yönetmek için Araçlar menüsünü kullan.'), L.tablo({}, ['Sunucu adı', 'IPv4 adresi', 'Yönetilebilirlik'], [{ h: [m.ad, m.ag.ip, 'Çevrimiçi'] }]))));
  } });
  p.git = s => { sayfa = s; p.ciz(); };
  return p;
} };

/* ---- Sistem özellikleri ---- */
function adDegistir(m) {
  L.form({ b: 'Bilgisayar Adı/Etki Alanı Değişiklikleri', ikon: 'pc', v: { ad: m.bekleyenAd || m.ad, uye: m.etki ? 'etki' : 'wg', wg: m.wg, etki: m.etki || '' },
    alan: ['Bilgisayar adı ve üyeliği ağ kaynaklarına erişimi etkileyebilir.', ['ad', 'Bilgisayar adı'], ['uye', 'Üyelik', 'radyo', 'wg', [['etki', 'Etki alanı'], ['wg', 'Çalışma grubu']]], ['etki', 'Etki alanı adı'], ['wg', 'Çalışma grubu adı']],
    tamam: v => {
      const ad = v.ad.trim();
      if (!/^[A-Za-z0-9-]{1,15}$/.test(ad)) return 'Bilgisayar adı en fazla 15 karakter olmalı; yalnızca İngilizce harf, rakam ve kısa çizgi içermeli.';
      if (Object.values(L.S.m).some(x => x !== m && esit(x.ad, ad))) return 'Bu ad ağdaki başka bir bilgisayarda kullanılıyor.';
      if (m.dc && !esit(ad, m.ad)) return 'Etki alanı denetleyicisinin adı bu pencereden değiştirilmemeli.';
      const adDegis = () => { if (ad !== m.ad) { m.bekleyenAd = ad; m.yeniden = true; } };
      if (v.uye === 'wg') { if (!v.wg.trim()) return 'Çalışma grubu adı yaz.'; if (m.etki && !m.dc) m.etki = null; m.wg = v.wg.trim().toUpperCase(); adDegis(); m.yeniden = true; L.mesaj('Bilgisayar Adı/Etki Alanı Değişiklikleri', 'Değişikliklerin uygulanması için bilgisayarı yeniden başlatmalısın.', [['Tamam']], 'pc'); return; }
      if (m.etki && esit(m.etki, v.etki)) { adDegis(); return; }
      const s = L.dnsSunucu(m), A = L.S.ad;
      if (!v.etki.trim()) return 'Etki alanı adını yaz.';
      if (!A || !(esit(v.etki, A.etki) || esit(v.etki, A.nb)) || !s || !L.dnsSor(s, A.etki, 'A')) { L.iz('katilHata'); return '"' + v.etki + '" etki alanı için Active Directory etki alanı denetleyicisine ulaşılamadı. Etki alanı adını ve bu bilgisayarın DNS sunucu adresini kontrol et.'; }
      L.form({ b: 'Windows Güvenliği', ikon: 'kalkan', alan: ['Etki alanına katma izni olan bir hesabın adını ve parolasını gir.', ['k', 'Kullanıcı adı', 'metin', ''], ['p', 'Parola', 'parola', '']], tamam: q => {
        const k = q.k.trim().replace(/^.*\\/, '').replace(/@.*$/, '');
        if (!L.adN(k) || !L.gruplar(m, k, true).includes('Domain Admins')) return 'Bu hesabın etki alanına bilgisayar katma yetkisi yok. Administrator hesabını dene.';
        if (!q.p) return 'Parolayı yaz.';
        const eski = m.ad; if (ad !== m.ad) m.ad = ad; L.uyeYap(m); m.yeniden = true; L.iz('katil', { m: m.id, eski });
        L.mesaj('Bilgisayar Adı/Etki Alanı Değişiklikleri', A.etki + ' etki alanına hoş geldiniz.\nDeğişikliklerin uygulanması için bilgisayarı yeniden başlatmalısın.', [['Şimdi yeniden başlat', () => L.yenidenBaslat(m)], ['Sonra']], 'pc');
      } });
    } });
}
function sistemOzellik(m, sekme = 'ad') {
  const p = L.pencere({ baslik: 'Sistem Özellikleri', ikon: 'pc', w: 480, h: 0, modal: true });
  const ciz = () => {
    const tb = [['ad', 'Bilgisayar Adı'], ['gelismis', 'Gelişmiş'], ['uzak', 'Uzak']];
    const ic = { ad: () => [el('table', { class: 'ozl' }, el('tbody', null, el('tr', null, el('th', null, 'Tam bilgisayar adı'), el('td', null, L.makineAd(m))), el('tr', null, el('th', null, m.etki ? 'Etki alanı' : 'Çalışma grubu'), el('td', null, m.etki || m.wg)))), m.bekleyenAd ? el('p', { class: 'serit' }, 'Yeni ad (' + m.bekleyenAd + ') yeniden başlatınca geçerli olacak.') : null, el('p', null, 'Bu bilgisayarı yeniden adlandırmak ya da etki alanını değiştirmek için:'), el('button', { class: 'wb', onclick: () => adDegistir(m) }, 'Değiştir...')],
      gelismis: () => [el('p', null, 'Performans: görsel efektler, işlemci zamanlaması ve bellek kullanımı'), el('button', { class: 'wb', onclick: () => L.form({ b: 'Performans Seçenekleri', ikon: 'cark', v: { e: L.S.perf.efekt }, alan: ['Bu bilgisayardaki görünüm ve performans ayarını seç.', ['e', 'Görsel Efektler', 'radyo', 'oto', [['oto', 'Bilgisayarım için en iyisini Windows seçsin'], ['gorunum', 'En iyi görünüm için ayarla'], ['perf', 'En iyi performans için ayarla'], ['ozel', 'Özel']]]], tamam: v => { L.S.perf.efekt = v.e; m.masa.classList.toggle('sade', v.e === 'perf'); L.iz('efekt', { e: v.e }); } }) }, 'Ayarlar...')],
      uzak: () => { const v = { u: m.uzak ? 'izin' : 'yok', nla: m.nla !== false };
        return [...L.alanlar([['u', 'Uzak Masaüstü', 'radyo', 'yok', [['yok', 'Bu bilgisayara uzak bağlantılara izin verme'], ['izin', 'Bu bilgisayara uzak bağlantılara izin ver']]], ['nla', 'Yalnızca Ağ Düzeyinde Kimlik Doğrulaması kullanan bağlantılara izin ver (önerilir)', 'kutu']], v, () => {}),
          el('div', { class: 'dug sol' }, el('button', { class: 'wb ana', onclick: () => { m.uzak = v.u === 'izin'; m.nla = v.nla; const r = m.fw.kural.find(k => k.port === 3389); if (r) r.etkin = m.uzak; L.iz('uzakIzin', { m: m.id, a: m.uzak }); ciz(); } }, 'Uygula'),
            el('button', { class: 'wb', disabled: !m.uzak, onclick: () => uzakKullanici(m) }, 'Kullanıcıları Seç...')), m.uzak ? el('p', { class: 'fb' }, 'Uzak bağlantı açık. Güvenlik duvarında 3389 numaralı bağlantı noktası izinli.') : null]; } };
    p.g.replaceChildren(el('div', { class: 'sekmeler', role: 'tablist' }, tb.map(([k, t]) => el('button', { role: 'tab', 'aria-selected': String(sekme === k), onclick: () => { sekme = k; ciz(); } }, t))), el('div', { class: 'sekic' }, ic[sekme]()), el('div', { class: 'dug' }, el('button', { class: 'wb', onclick: () => { L.kapat(p); L.degisti(); } }, 'Kapat')));
  };
  p.ciz = ciz; ciz();
}
function uzakKullanici(m) {
  const var_ = m.dc ? L.adN('Remote Desktop Users').uye : m.uzakKul;
  L.form({ b: 'Uzak Masaüstü Kullanıcıları', ikon: 'grup', alan: ['Yöneticiler zaten bağlanabilir. Eklediğin kullanıcı Remote Desktop Users grubuna üye olur.', var_.length ? 'Ekli kullanıcılar: ' + var_.join(', ') : 'Henüz kullanıcı eklenmedi.', ['k', 'Eklenecek kullanıcı adı']], tamam: v => {
    const k = v.k.trim(); const hv = m.dc || m.etki ? (L.adN(k) || {}).ad : null, yer = Object.keys(m.kul).find(x => esit(x, k));
    if (!hv && !yer) return '"' + k + '" adında bir kullanıcı bulunamadı.';
    if (!var_.includes(hv || yer)) var_.push(hv || yer); if (yer && !hv) m.kul[yer].grup.push('Remote Desktop Users'); L.iz('uzakKul', { ad: hv || yer });
  } });
}
L.uyg.sistem = { ad: 'Sistem', kisa: 'Sistem', en: 'System', ikon: 'pc', engel: m => L.ilke(m, 'denetim') ? 'Bu işlem, bu bilgisayarda etkin olan kısıtlamalar nedeniyle iptal edildi. Sistem yöneticinize başvurun.' : null, ac(m) {
  return L.pencere({ baslik: 'Sistem', ikon: 'pc', w: 620, h: 380, ciz: p => {
    const r = (a, b) => el('tr', null, el('th', null, a), el('td', null, b));
    p.g.replaceChildren(el('div', { class: 'dolgu' }, el('h4', null, 'Bilgisayarınız hakkında temel bilgiler'), el('table', { class: 'ozl' }, el('tbody', null, r('Windows sürümü', m.tur === 'sunucu' ? 'Windows Server 2019 Standard' : 'Windows 10 Pro'), r('İşlemci', m.tur === 'sunucu' ? '2,40 GHz (4 çekirdek)' : '2,10 GHz'), r('Yüklü bellek', m.tur === 'sunucu' ? '16,0 GB' : '8,00 GB'), r('Bilgisayar adı', m.ad), r(m.etki ? 'Etki alanı' : 'Çalışma grubu', m.etki || m.wg))),
      m.yeniden || m.bekleyenAd ? el('p', { class: 'serit' }, 'Değişiklikler için yeniden başlatma gerekiyor. ', el('button', { class: 'lnk', onclick: () => L.yenidenBaslat(m) }, 'Şimdi yeniden başlat')) : null,
      el('div', { class: 'dug sol' }, el('button', { class: 'wb', onclick: () => sistemOzellik(m) }, 'Ayarları değiştir'), el('button', { class: 'wb', onclick: () => sistemOzellik(m, 'gelismis') }, 'Gelişmiş sistem ayarları'), el('button', { class: 'wb', onclick: () => sistemOzellik(m, 'uzak') }, 'Uzak ayarları'))));
  } });
} };

/* ---- Ağ bağlantıları ---- */
function ipv4(m) {
  const a = m.ag;
  L.form({ b: 'Internet Protocol Version 4 (TCP/IPv4) Özellikleri', ikon: 'ag', v: { t: a.dhcp ? 'oto' : 'el', ip: a.dhcp ? '' : a.ip, mask: a.dhcp ? '' : a.mask, gw: a.dhcp ? '' : a.gw, dt: a.dnsOto ? 'oto' : 'el', dns: a.dnsOto ? '' : a.dns },
    alan: v => [['t', 'IP adresi', 'radyo', 'oto', [['oto', 'Otomatik olarak bir IP adresi al'], ['el', 'Aşağıdaki IP adresini kullan']]], ...(v.t === 'el' ? [['ip', 'IP adresi'], ['mask', 'Alt ağ maskesi'], ['gw', 'Varsayılan ağ geçidi']] : []), ['dt', 'DNS sunucusu', 'radyo', 'oto', [['oto', 'DNS sunucu adresini otomatik olarak al'], ['el', 'Aşağıdaki DNS sunucu adreslerini kullan']]], ...(v.dt === 'el' ? [['dns', 'Tercih edilen DNS sunucusu']] : [])],
    tamam: v => {
      if (v.t === 'el') {
        if (!ipTam(v.ip)) return 'Geçerli bir IP adresi yaz. Örnek: 192.168.1.254';
        if (!ipTam(v.mask) || !/^255\./.test(v.mask.trim())) return 'Geçerli bir alt ağ maskesi yaz. Örnek: 255.255.255.0';
        if (v.gw && !ipTam(v.gw)) return 'Varsayılan ağ geçidi geçerli bir IP adresi değil.';
        const c = L.ipMakine(v.ip.trim()); if (c && c !== m) return 'IP çakışması: ' + v.ip + ' adresini ' + c.ad + ' kullanıyor.';
      }
      if (v.dt === 'el' && !ipTam(v.dns)) return 'Geçerli bir DNS sunucu adresi yaz.';
      a.dnsOto = v.dt === 'oto'; if (v.dt === 'el') a.dns = v.dns.trim(); m.dnsBellek = [];
      if (v.t === 'el') { L.S.dhcp.kapsam.forEach(k => { k.kira = k.kira.filter(x => x.mac !== m.mac); }); const eski = a.ip; Object.assign(a, { dhcp: false, ip: v.ip.trim(), mask: v.mask.trim(), gw: v.gw.trim(), verildi: null }); L.S.m.srv === m && m.dns.bolge.forEach(b => b.k.forEach(k => { if (m.dc && k.deger === eski) k.deger = a.ip; })); } else { a.dhcp = true; L.dhcpAl(m); }
      L.iz('ip', { m: m.id });
    } });
}
L.uyg.agb = { ad: 'Ağ Bağlantıları', kisa: 'Ağ Bağlantıları', en: 'Network Connections', ikon: 'ag', engel: L.uyg.sistem.engel, ac(m) {
  return L.pencere({ baslik: 'Ağ Bağlantıları', ikon: 'ag', w: 600, h: 380, ciz: p => {
    const oz = () => { const q = L.pencere({ baslik: 'Ethernet0 Özellikleri', ikon: 'ag', w: 460, h: 0, modal: true }); q.sr = 'v4';
      q.ciz = () => q.g.replaceChildren(el('div', { class: 'sekic' }, el('p', null, 'Bu bağlantı aşağıdaki öğeleri kullanır:'), L.tablo(q, ['Öğe'], [{ h: ['Microsoft Ağları İçin İstemci'], k: 'c' }, { h: ['Microsoft Ağları için Dosya ve Yazıcı Paylaşımı'], k: 's' }, { h: ['Internet Protocol Version 6 (TCP/IPv6)'], k: 'v6' }, { h: ['Internet Protocol Version 4 (TCP/IPv4)'], k: 'v4', ac: () => ipv4(m) }]), el('div', { class: 'dug sol' }, el('button', { class: 'wb', disabled: q.sr !== 'v4', onclick: () => ipv4(m) }, 'Özellikler'))), el('div', { class: 'dug' }, el('button', { class: 'wb ana', onclick: () => { L.kapat(q); L.degisti(); } }, 'Kapat'))); q.ciz(); };
    const dur = () => { const a = m.ag, r = (x, y) => ({ h: [x, y || '-'] }); L.iz('agDurum', { m: m.id }); const q = L.pencere({ baslik: 'Ağ Bağlantısı Ayrıntıları', ikon: 'ag', w: 480, h: 0, modal: true }); q.g.append(el('div', { class: 'sekic' }, L.tablo({}, ['Özellik', 'Değer'], [r('Fiziksel Adres', m.mac), r('DHCP Etkin', a.dhcp ? 'Evet' : 'Hayır'), r('IPv4 Adresi', a.ip), r('IPv4 Alt Ağ Maskesi', a.mask), r('IPv4 Varsayılan Ağ Geçidi', a.gw), r('IPv4 DHCP Sunucusu', a.verildi), r('IPv4 DNS Sunucusu', a.dns), r('IPv4 WINS Sunucusu', a.dhcp && a.verildi ? a.wins : '')])), el('div', { class: 'dug' }, el('button', { class: 'wb ana', onclick: () => { L.kapat(q); L.degisti(); } }, 'Kapat'))); };
    p.g.replaceChildren(el('div', { class: 'arac' }, el('button', { onclick: dur }, 'Durum ve ayrıntılar'), el('button', { onclick: oz }, 'Bu bağlantının ayarlarını değiştir')),
      el('div', { class: 'dolgu' }, el('button', { class: 'bag', oncontextmenu: e => L.menu(e, [['Durum', dur], ['Özellikler', oz]]), ondblclick: oz }, ik('ag', 40), el('span', null, el('b', null, 'Ethernet0'), el('br'), m.etki || 'Ağ', el('br'), (m.ag.ip || 'IP adresi yok') + (m.ag.dhcp ? ' (otomatik)' : ' (elle)')))));
  } });
} };

/* ---- Yerel kullanıcılar ---- */
L.uyg.kullanicilar = { ad: 'Kullanıcı Hesapları', en: 'User Accounts', ikon: 'kisi', ac(m) {
  const yeni = () => L.form({ b: 'Kullanıcı Ekle', ikon: 'kisi', alan: [['ad', 'Kullanıcı adı'], ['p', 'Parola', 'parola'], ['t', 'Hesap türü', 'sec', 'Standart', ['Standart', 'Yönetici']]], ok: 'Oluştur', tamam: v => { const a = (v.ad || '').trim(); if (!a) return 'Kullanıcı adı yaz.'; if (Object.keys(m.kul).some(k => esit(k, a))) return 'Bu ad zaten kullanılıyor.'; m.kul[a] = { grup: v.t === 'Yönetici' ? ['Administrators'] : [] }; L.iz('kulEkle', { ad: a }); } });
  return L.pencere({ baslik: 'Kullanıcı Hesapları', ikon: 'kisi', w: 560, h: 380, ciz: p => {
    if (m.dc) return p.g.replaceChildren(el('p', { class: 'bos' }, 'Bu sunucu etki alanı denetleyicisi. Hesapları Active Directory Kullanıcıları ve Bilgisayarları penceresinden yönet.'));
    p.g.replaceChildren(el('div', { class: 'arac' }, el('button', { onclick: yeni }, 'Kullanıcı hesabı ekle'), el('button', { disabled: !p.sr || p.sr === 'Administrator' || p.sr === m.oturum, onclick: () => { delete m.kul[p.sr]; p.sr = null; L.degisti(); } }, 'Hesabı sil')), L.tablo(p, ['Kullanıcı', 'Hesap türü'], Object.keys(m.kul).map(k => ({ h: [k, m.kul[k].grup.includes('Administrators') ? 'Yönetici' : 'Standart'], ik: 'kisi' }))));
  } });
} };

/* ---- Dosya Gezgini ---- */
const IZINLER = [['tam', 'Tam denetim'], ['degistir', 'Değiştir'], ['yurut', 'Okuma ve yürütme'], ['listele', 'Klasör içeriğini listele'], ['oku', 'Okuma'], ['yaz', 'Yazma']];
const ALTIZ = { tam: ['degistir', 'yurut', 'listele', 'oku', 'yaz'], degistir: ['yurut', 'listele', 'oku', 'yaz'], yurut: ['listele', 'oku'] };
const kisiVar = (m, k) => { const l = ['Everyone', 'Users', 'Administrators', ...Object.keys(m.dc ? {} : m.kul), ...(m.etki && L.S.ad ? L.S.ad.n.filter(n => n.tip === 'k' || n.tip === 'g').map(n => n.ad) : [])]; return l.find(x => esit(x, k.replace(/^.*\\/, ''))) || null; };

function izinDuzenle(m, yol, bas, g, izinler, alt, bitince) {
  const p = L.pencere({ baslik: bas, ikon: 'kalkan', w: 480, h: 0, modal: true });
  p.sr = Object.keys(g)[0];
  p.ciz = () => {
    const s = g[p.sr], kut = (i, tur) => el('input', { type: 'checkbox', 'aria-label': i[1] + ' ' + (tur === 'izin' ? 'izin ver' : 'reddet'), checked: !!s && s[tur].includes(i[0]), disabled: !s, onchange: e => { const h = [i[0], ...(alt[i[0]] || [])], diger = tur === 'izin' ? 'red' : 'izin'; if (e.target.checked) { s[tur] = [...new Set([...s[tur], ...h])]; s[diger] = s[diger].filter(x => !h.includes(x)); } else s[tur] = s[tur].filter(x => x !== i[0] && !(alt[x] || []).includes(i[0])); L.degisti(); } });
    p.g.replaceChildren(el('div', { class: 'sekic' }, el('p', null, 'Grup veya kullanıcı adları'), L.tablo(p, ['Ad'], Object.keys(g).map(k => ({ h: [k], ik: /s$|one$/.test(k) ? 'grup' : 'kisi' }))),
      el('div', { class: 'dug sol' }, el('button', { class: 'wb', onclick: () => L.form({ b: 'Kullanıcı veya Grup Seç', ikon: 'grup', alan: [['k', 'Seçilecek nesne adını girin']], tamam: v => { const k = kisiVar(m, (v.k || '').trim()); if (!k) return 'Bu adda bir nesne bulunamadı. Yazımı kontrol et.'; if (!g[k]) g[k] = { izin: alt === ALTIZ ? ['yurut', 'listele', 'oku'] : ['oku'], red: [] }; p.sr = k; } }) }, 'Ekle...'), el('button', { class: 'wb', disabled: !s, onclick: () => { delete g[p.sr]; p.sr = Object.keys(g)[0]; L.degisti(); } }, 'Kaldır')),
      el('table', { class: 'tb izt' }, el('thead', null, el('tr', null, el('th', null, (p.sr || '') + ' izinleri'), el('th', null, 'İzin Ver'), el('th', null, 'Reddet'))), el('tbody', null, izinler.map(i => el('tr', null, el('td', null, i[1]), el('td', null, kut(i, 'izin')), el('td', null, kut(i, 'red')))))),
      el('div', { class: 'dug' }, el('button', { class: 'wb ana', onclick: () => { L.kapat(p); bitince && bitince(g); L.degisti(); } }, 'Tamam'))));
  };
  p.ciz(); return p;
}
function klasorOzellik(m, yol, sekme = 'genel') {
  const n = L.bul(m, yol), p = L.pencere({ baslik: n.ad + ' Özellikleri', ikon: n.t === 'k' ? 'klasor' : 'dosya', w: 480, h: 0, modal: true });
  const yetkili = () => L.ntfs(m, yol, m.oturum, m.etkiOturum).has('t');
  p.ciz = () => {
    const sekmeler = [['genel', 'Genel'], ...(n.t === 'k' ? [['paylasim', 'Paylaşım']] : []), ['guvenlik', 'Güvenlik']];
    const dev = [], z = L.zincir(m, yol).reverse(); for (const x of z) { for (const k in x.acl.g) if (!dev.some(d => d.k === k && d.x === x)) dev.push({ k, x, i: x.acl.g[k] }); if (!x.acl.dev) break; }
    const metin = i => [i.red.length ? 'Reddet: ' + (IZINLER.find(q => i.red.includes(q[0])) || [])[1] : '', i.izin.length ? (IZINLER.find(q => i.izin.includes(q[0])) || [])[1] : ''].filter(Boolean).join(', ') || '-';
    const ic = {
      genel: () => el('table', { class: 'ozl' }, el('tbody', null, [['Tür', n.t === 'k' ? 'Dosya Klasörü' : 'Dosya'], ['Konum', yol.split('\\').slice(0, -1).join('\\')], ['Boyut', mb(+L.boyut(n).toFixed(2))]].map(r => el('tr', null, el('th', null, r[0]), el('td', null, r[1]))))),
      paylasim: () => [el('p', null, 'Ağ yolu: ' + (n.pay ? '\\\\' + m.ad + '\\' + n.pay.ad : 'Paylaşılmıyor')), el('button', { class: 'wb', onclick: () => {
        if (!yetkili()) return L.mesaj('Paylaşım', 'Bu ayarı değiştirmek için tam denetim iznin olmalı.');
        const izin = n.pay ? L.kopya(n.pay.izin) : { Everyone: ['oku'] }; let g = {}; for (const k in izin) g[k] = { izin: izin[k], red: [] };
        L.form({ b: 'Gelişmiş Paylaşım', ikon: 'klasor', v: { p: !!n.pay, ad: n.pay ? n.pay.ad : n.ad }, alan: [['p', 'Bu klasörü paylaş', 'kutu'], ['ad', 'Paylaşım adı'], ['s', 'Aynı anda bağlanacak kullanıcı sınırı', 'sayi', '16777216'], el('button', { type: 'button', class: 'wb', onclick: () => izinDuzenle(m, yol, n.ad + ' için paylaşım izinleri', g, [['tam', 'Tam Denetim'], ['degistir', 'Değiştir'], ['oku', 'Okuma']], { tam: ['degistir', 'oku'], degistir: ['oku'] }) }, 'İzinler')],
          tamam: v => { if (!v.p) { n.pay = null; L.iz('paylasim', { yol, a: false }); return; } if (!v.ad.trim()) return 'Paylaşım adı yaz.'; const iz = {}; for (const k in g) iz[k] = g[k].izin.filter(x => ['tam', 'degistir', 'oku'].includes(x)); n.pay = { ad: v.ad.trim(), izin: iz }; L.iz('paylasim', { yol, a: true }); } });
      } }, 'Gelişmiş Paylaşım...')],
      guvenlik: () => [el('p', null, 'Nesne adı: ' + yol), L.tablo({}, ['Grup veya kullanıcı', 'İzin', 'Kaynak'], dev.map(d => ({ h: [d.k, metin(d.i), d.x === n ? 'Bu öğe' : 'Devralındı: ' + d.x.ad] }))), el('div', { class: 'dug sol' },
        el('button', { class: 'wb', onclick: () => { if (!yetkili()) return L.mesaj('Güvenlik', 'İzinleri değiştirme yetkin yok.'); const g = L.kopya(n.acl.g); const miras = dev.filter(d => d.x !== n).map(d => d.k); if (miras.length && !L.oldu('mirasNot')) { L.iz('mirasNot'); } izinDuzenle(m, yol, n.ad + ' için izinler', g, IZINLER.filter(i => n.t === 'k' || i[0] !== 'listele'), ALTIZ, g => { n.acl.g = g; L.iz('acl', { yol }); }); } }, 'Düzenle...'),
        el('button', { class: 'wb', onclick: () => gelismisGuv(m, yol) }, 'Gelişmiş'))]
    };
    if (!sekmeler.some(s => s[0] === sekme)) sekme = 'genel';
    p.g.replaceChildren(el('div', { class: 'sekmeler', role: 'tablist' }, sekmeler.map(([k, t]) => el('button', { role: 'tab', 'aria-selected': String(k === sekme), onclick: () => { sekme = k; p.ciz(); } }, t))), el('div', { class: 'sekic' }, ic[sekme]()), el('div', { class: 'dug' }, el('button', { class: 'wb ana', onclick: () => { L.kapat(p); L.degisti(); } }, 'Kapat')));
  };
  p.ciz(); return p;
}
function gelismisGuv(m, yol) {
  const n = L.bul(m, yol), p = L.pencere({ baslik: n.ad + ' İçin Gelişmiş Güvenlik Ayarları', ikon: 'kalkan', w: 560, h: 0, modal: true });
  const birles = () => { const r = {}; for (const x of L.zincir(m, yol).reverse().slice(1)) { for (const k in x.acl.g) { r[k] = r[k] || { izin: [], red: [] }; r[k].izin = [...new Set([...r[k].izin, ...x.acl.g[k].izin])]; r[k].red = [...new Set([...r[k].red, ...x.acl.g[k].red])]; } if (!x.acl.dev) break; } return r; };
  p.ciz = () => p.g.replaceChildren(el('div', { class: 'sekic' }, el('p', null, 'Ad: ' + yol), el('p', null, n.acl.dev ? 'Bu klasör izinlerini üst klasörden devralıyor.' : 'Devralma kapalı. İzinler yalnızca bu klasörde tanımlı.'), L.tablo({}, ['Sorumlu', 'Devralındığı yer'], [...Object.keys(n.acl.g).map(k => ({ h: [k, 'Hiçbiri'] })), ...(n.acl.dev ? Object.keys(birles()).map(k => ({ h: [k, 'Üst klasör'], k: 'u' + k })) : [])]),
    el('div', { class: 'dug sol' }, n.acl.dev ? el('button', { class: 'wb', onclick: () => L.mesaj('Devralmayı Engelle', 'Devralınan geçerli izinlerle ne yapmak istiyorsun?', [['Bu nesnede devralınan izinleri açık izinlere dönüştürün', () => { const b = birles(); for (const k in b) if (!n.acl.g[k]) n.acl.g[k] = b[k]; n.acl.dev = false; L.iz('devral', { yol, a: false, yon: 'donustur' }); }], ['Bu nesneden devralınan tüm izinleri kaldırın', () => { n.acl.dev = false; L.iz('devral', { yol, a: false, yon: 'kaldir' }); }], ['İptal']]) }, 'Devralmayı Devre Dışı Bırak') : el('button', { class: 'wb', onclick: () => { n.acl.dev = true; L.degisti(); } }, 'Devralmayı Etkinleştir'))),
    el('div', { class: 'dug' }, el('button', { class: 'wb ana', onclick: () => { L.kapat(p); L.degisti(); } }, 'Tamam')));
  p.ciz();
}
const ORNEK = [['rapor.docx', 2.4], ['butce.xlsx', 1.1], ['sunum.pptx', 12], ['foto.jpg', 4.2], ['muzik.mp3', 6.5], ['ders-videosu.mp4', 320], ['kurulum.iso', 450], ['oyun.exe', 85]];

L.uyg.gezgin = { ad: 'Dosya Gezgini', en: 'File Explorer', ikon: 'klasor', cok: true, ac(m, arg) {
  let yer = { m, yol: arg || 'C:' }, ag = null, pano = L.pano || null;
  /* ağ yolu çözme: \\ad\paylaşım\... */
  const agGit = (adres, kul, etki) => {
    const pr = adres.replace(/^\\\\/, '').split('\\').filter(Boolean), A = L.S.ad;
    if (A && (esit(pr[0], A.etki) || esit(pr[0], A.nb))) { const ns = L.S.dfs.ns.find(x => x.tur === 'etki' && esit(x.ad, pr[1] || '')); if (!L.dnsSunucu(m) && !m.dc) return { h: 'Ağ yolu bulunamadı.' }; if (pr[1] && !ns) return { h: adres + ' bulunamadı.' }; return ns ? dfsGit(ns, pr, adres, kul, etki) : { liste: L.S.dfs.ns.filter(x => x.tur === 'etki').map(x => ({ ad: x.ad, t: 'k' })), kok: '\\\\' + pr[0] }; }
    const ip = L.coz(m, pr[0]), h = ip && (ip === '127.0.0.1' ? m : L.ipMakine(ip));
    if (!h || !L.ulasir(m, ip)) return { h: '\\\\' + pr[0] + ' ağ yolu bulunamadı. Adı ya da IP adresini kontrol et.' };
    if (h !== m && !L.portAcik(h, 445)) return { h: '\\\\' + pr[0] + ' yanıt vermiyor. Güvenlik duvarında dosya paylaşımı kapalı olabilir.' };
    if (!pr[1]) return { kimlik: h, liste: [...L.paylasimlar(h).map(x => ({ ad: x.ad, t: 'k' })), ...(h.id === 'srv' ? L.S.dfs.ns.map(x => ({ ad: x.ad, t: 'k' })) : []), ...(h.id === 'srv' ? L.S.yazici.filter(y => y.pay).map(y => ({ ad: y.pay, t: 'y' })) : [])], kok: '\\\\' + pr[0] };
    const ns = h.id === 'srv' && L.S.dfs.ns.find(x => esit(x.ad, pr[1])); if (ns) return dfsGit(ns, pr, adres, kul, etki);
    const s = L.paylasimlar(h).find(x => esit(x.ad, pr[1])); if (!s) return { h: adres + ' bulunamadı.' };
    return { kimlik: h, hm: h, pay: s, yol: [s.yol, ...pr.slice(2)].join('\\') };
  };
  const dfsGit = (ns, pr, adres, kul, etki) => {
    if (!pr[2]) { L.iz('dfsGor', { ad: ns.ad, m: m.id }); return { liste: ns.klasor.map(k => ({ ad: k.ad, t: 'k' })), kok: '\\\\' + pr[0] + '\\' + pr[1] }; }
    const k = ns.klasor.find(x => esit(x.ad, pr[2])); if (!k) return { h: adres + ' bulunamadı.' };
    const r = agGit([k.hedef, ...pr.slice(3)].join('\\'), kul, etki); return r;
  };
  let adres = yer.yol, hata = '', kimlik = null, bilgi = null;
  const kim = () => kimlik ? [kimlik.k, kimlik.etki] : [m.oturum, m.etkiOturum];
  const git = (a, zorla) => {
    hata = ''; a = a.trim();
    if (a.startsWith('\\\\')) {
      const r = agGit(a); if (r.h) { hata = r.h; L.iz('agHata', { a }); p.ciz(); return; }
      const h = r.kimlik; if (h && !kimlik && h !== m && !(m.etkiOturum && h.etki)) return sor(h, () => git(a));
      if (r.hm) {
        const [k, e] = kim(), pi = L.paylasimIzni(r.hm, r.pay.n, k, e || r.hm.dc), ni = L.ntfs(r.hm, r.yol, k, e || r.hm.dc);
        if (!pi.has('o') || !ni.has('o')) { hata = a + ' erişilebilir değil. Erişim engellendi. (' + k + ')'; L.iz('agErisim', { a, kul: k, sonuc: 'red' }); p.ciz(); return; }
        bilgi = { m: r.hm, yol: r.yol, hak: new Set([...pi].filter(x => ni.has(x))) }; ag = null; L.iz('agErisim', { a, kul: k, sonuc: [...bilgi.hak].join('') });
        L.cogalt();
      } else { ag = r; bilgi = null; L.iz('agListe', { a }); }
      adres = a; p.sr = null; p.ciz(); return;
    }
    if (/^[a-z]$/i.test(a)) a += ':';
    if (a === 'Bu Bilgisayar') { ag = { liste: [m.fs, ...Object.keys(m.surucu || {}).map(h => m.surucu[h])].map(x => ({ ad: x.ad, t: 's' })), kok: '' }; bilgi = null; adres = a; p.sr = null; p.ciz(); return; }
    const n = L.bul(m, a); if (!n || n.t !== 'k') { hata = '"' + a + '" bulunamadı.'; p.ciz(); return; }
    const hak = L.ntfs(m, a, m.oturum, m.etkiOturum);
    if (!hak.has('o')) { hata = 'Bu klasöre erişim izniniz yok. (' + m.oturum + ')'; L.iz('erisim', { yol: a, kul: m.oturum, sonuc: 'red' }); p.ciz(); return; }
    L.iz('erisim', { yol: a, kul: m.oturum, sonuc: [...hak].join('') });
    bilgi = { m, yol: a, hak }; ag = null; adres = a; p.sr = null; p.ciz();
  };
  const sor = (h, son) => L.form({ b: 'Windows Güvenliği', ikon: 'kalkan', alan: ['Ağ kimlik bilgilerini girin: ' + h.ad + ' üzerindeki bir hesap', ['k', 'Kullanıcı adı', 'metin', ''], ['p', 'Parola', 'parola', '1']], tamam: v => {
    const k = (v.k || '').trim().replace(/^.*\\/, ''), y = Object.keys(h.kul).find(x => esit(x, k)), e = h.etki && L.adN(k);
    if (!y && !(e && e.tip === 'k')) return 'Kullanıcı adı veya parola hatalı. ' + h.ad + ' üzerinde tanımlı bir hesap yaz.';
    kimlik = { k: e && e.tip === 'k' ? e.ad : y, etki: !!(e && e.tip === 'k') }; L.bekle(son, 10);
  } });
  const p = L.pencere({ m, baslik: 'Dosya Gezgini', ikon: 'klasor', w: 780, h: 470, ciz: p => {
    const y = bilgi, k = y && L.bul(y.m, y.yol);
    if (y && !k) { bilgi = null; adres = 'C:'; return git('C:'); }
    const liste = ag ? ag.liste : k ? k.ic : [], sec = liste.find(n => n.ad === p.sr), yaz = y && y.hak.has('y'), yerel = y && y.m === m && !adres.startsWith('\\\\');
    const gor = n => { if (n.t !== 'd' || m.uzanti) return n.ad; return n.ad.replace(/\.[^.]+$/, ''); };
    const red = () => L.mesaj('Hedef Klasöre Erişim Engellendi', 'Bu işlemi gerçekleştirmek için izniniz yok. (' + kim()[0] + ')', [['Tamam', () => L.iz('yazma', { yol: y.yol, kul: kim()[0], ok: false })]]);
    const ekleF = n => { if (!yaz) return red(); const s = L.ekle(y.m, y.yol, n); if (s) L.mesaj('Dosya işlemi tamamlanamadı', s); else L.iz('yazma', { yol: y.yol, kul: kim()[0], ok: true, ad: n.ad, ag: !yerel }); };
    const ac = n => { if (n.t === 'y') return; if (n.t !== 'd') return git(adres === 'Bu Bilgisayar' ? n.ad : (ag ? ag.kok : adres) + '\\' + n.ad); if (/\.exe$/.test(n.ad)) { const u = { 'calc.exe': 'hesapm', 'cmd.exe': 'cmd', 'mspaint.exe': 'paint' }[n.ad]; if (u) L.ac(u); return; } L.iz('dosyaAc', { ad: n.ad, kul: kim()[0], yol: y.yol }); L.ac('notdef', { n, yaz, kul: kim()[0], yol: y.yol }); };
    const yeniAd = t => L.form({ b: t === 'k' ? 'Yeni klasör' : 'Yeni metin belgesi', ikon: t === 'k' ? 'klasor' : 'dosya', alan: [['ad', 'Ad', 'metin', t === 'k' ? 'Yeni klasör' : 'Yeni Metin Belgesi']], tamam: v => { const a = (v.ad || '').trim(); if (!a || /[\\/:*?"<>|]/.test(a)) return 'Dosya adı boş olamaz ve \\ / : * ? " < > | içeremez.'; ekleF(t === 'k' ? KL(a) : DS(m.uzanti && /\.\w+$/.test(a) ? a : a + '.txt')); } });
    const adlandir = () => L.form({ b: 'Yeniden adlandır', ikon: 'dosya', alan: [['ad', 'Yeni ad', 'metin', gor(sec)]], tamam: v => { let a = (v.ad || '').trim(); if (!a) return 'Bir ad yaz.'; if (sec.t === 'd' && !m.uzanti) a += (sec.ad.match(/\.[^.]+$/) || [''])[0]; if (k.ic.some(x => x !== sec && esit(x.ad, a))) return 'Bu ad zaten kullanılıyor.'; sec.ad = a; p.sr = a; L.iz('yazma', { yol: y.yol, kul: kim()[0], ok: true, ad: a }); } });
    const silF = () => L.onay('Sil', '"' + sec.ad + '" kalıcı olarak silinsin mi?', () => { k.ic.splice(k.ic.indexOf(sec), 1); p.sr = null; L.iz('sil', { ad: sec.ad, kul: kim()[0], yol: y.yol }); });
    const w = f => () => yaz ? f() : red(), oz = () => klasorOzellik(m, y.yol + '\\' + sec.ad);
    const menu = n => n.t === 'y' ? [['Bağlan', () => { m.yazici.push({ ad: n.ad, yol: adres + '\\' + n.ad, kul: m.oturum }); L.iz('yaziciBagla', { ad: n.ad }); L.mesaj('Yazıcılar', n.ad + ' yazıcısı eklendi.', null, 'yazici'); }]] : ag ? [['Aç', () => ac(n)]] : [['Aç', () => ac(n)], ['Kopyala', () => { L.pano = L.kopya(n); L.degisti(); }], ['Yeniden adlandır', w(adlandir)], ['Sil', w(silF)], yerel ? ['Özellikler', oz] : null];
    const b = (t, f, d) => el('button', { disabled: !!d, onclick: f }, t);
    p.g.replaceChildren(
      el('div', { class: 'arac' }, b('Yeni klasör', () => yaz ? yeniAd('k') : red(), !y), b('Yeni metin belgesi', () => yaz ? yeniAd('d') : red(), !y), b('Dosya getir', () => L.form({ b: 'Örnek dosya kopyala', ikon: 'dosya', alan: ['Bilgisayarındaki örnek dosyalardan birini bu klasöre kopyala.', ['d', 'Dosya', 'sec', 'rapor.docx', ORNEK.map(o => [o[0], o[0] + ' (' + mb(o[1]) + ')'])]], ok: 'Kopyala', tamam: v => { const o = ORNEK.find(o => o[0] === v.d); L.bekle(() => ekleF(DS(o[0], o[1])), 10); } }), !y), b('Yapıştır', () => ekleF(L.kopya(L.pano)), !y || !L.pano),
        el('label', { class: 'fk' }, el('input', { type: 'checkbox', checked: m.uzanti, onchange: e => { m.uzanti = e.target.checked; L.iz('uzanti', { a: m.uzanti }); } }), 'Dosya adı uzantıları')),
      el('form', { class: 'adres', onsubmit: e => { e.preventDefault(); git(e.target.elements.ad.value); } }, b('↑', () => { const u = adres.startsWith('\\\\') ? adres.split('\\').length > 3 ? adres.split('\\').slice(0, -1).join('\\') : 'Bu Bilgisayar' : adres.includes('\\') ? adres.split('\\').slice(0, -1).join('\\') : 'Bu Bilgisayar'; git(u); }), el('input', { name: 'ad', 'aria-label': 'Adres çubuğu', value: adres, spellcheck: false, autocomplete: 'off' }), el('button', { type: 'submit' }, 'Git')),
      kimlik ? el('p', { class: 'serit' }, 'Ağ kimliği: ' + kimlik.k + ' ', el('button', { class: 'lnk', onclick: () => { kimlik = null; git('Bu Bilgisayar'); } }, 'Farklı hesapla bağlan')) : '',
      hata ? el('p', { class: 'hata dolgu', role: 'alert' }, hata) : '',
      el('div', { class: 'gz' }, L.tablo(p, ['Ad', 'Tür', 'Boyut'], liste.map(n => ({ h: [gor(n), n.t === 'k' ? 'Dosya klasörü' : n.t === 's' ? 'Yerel disk' : n.t === 'y' ? 'Paylaşılan yazıcı' : ((n.ad.match(/\.([^.]+)$/) || [])[1] || '').toUpperCase() + ' dosyası', n.t === 'd' ? mb(n.boyut) : ''], k: n.ad, ik: n.t === 'k' ? 'klasor' : n.t === 's' ? 'disk' : n.t === 'y' ? 'yazici' : 'dosya', ac: () => ac(n), menu: menu(n) })), 'Bu klasör boş.')),
      sec ? el('div', { class: 'secim' }, el('b', null, sec.ad), menu(sec).filter(Boolean).map(([t, f]) => el('button', { onclick: f }, t))) : '');
  } });
  p.git = git; if (adres === 'C:' || arg) git(adres);
  return p;
} };

L.uyg.notdef = { ad: 'Not Defteri', en: 'Notepad', ikon: 'dosya', cok: true, ac(m, d) {
  const g = el('div', { class: 'not' }), ta = el('textarea', { 'aria-label': 'Metin', spellcheck: false, value: d ? d.n.metin || '' : '' }), du = el('span', { class: 'fb', role: 'status' });
  const kaydet = () => { if (!d) return L.mesaj('Not Defteri', 'Kaydetmek için önce Dosya Gezgini ile bir belge oluşturup onu aç.'); if (!d.yaz) { L.iz('yazma', { yol: d.yol, kul: d.kul, ok: false }); return L.mesaj('Not Defteri', 'Bu dosyayı kaydetme izniniz yok. (' + d.kul + ')'); } d.n.metin = ta.value; du.textContent = 'Kaydedildi'; L.iz('kaydet', { ad: d.n.ad, kul: d.kul, yol: d.yol }); L.iz('yazma', { yol: d.yol, kul: d.kul, ok: true, ad: d.n.ad }); };
  g.append(el('div', { class: 'arac' }, el('button', { onclick: kaydet }, 'Kaydet'), L.S.ornekMetin ? el('button', { onclick: () => { ta.value = L.S.ornekMetin; du.textContent = 'Örnek eklendi, kaydetmeyi unutma'; } }, 'Örnek içeriği ekle') : null, du), ta);
  return L.pencere({ m, baslik: (d ? d.n.ad : 'Adsız') + ' - Not Defteri', ikon: 'dosya', w: 560, h: 360, govde: g });
} };
L.uyg.hesapm = { ad: 'Hesap Makinesi', ikon: 'cark', ac(m) { L.islemEkle('Hesap Makinesi', 'calc.exe', 0.4, 22); const o = el('output', null, '0'); let s = ''; const p = L.pencere({ baslik: 'Hesap Makinesi', ikon: 'cark', w: 260, h: 340 }); p.g.append(el('div', { class: 'hesap' }, o, [...'789/456*123-0.=+'].map(c => el('button', { onclick: () => { if (c === '=') { const t = s.match(/^(-?[\d.]+)([-+*/])([\d.]+)$/); if (t) s = String(+({ '+': +t[1] + +t[3], '-': t[1] - t[3], '*': t[1] * t[3], '/': t[1] / t[3] }[t[2]]).toFixed(6)); } else s += c; o.textContent = s; } }, c)))); p.kapaninca = () => L.islemSil('calc.exe'); return p; } };
L.uyg.paint = { ad: 'Paint', ikon: 'belge', ac(m) { L.islemEkle('Paint', 'mspaint.exe', 0.9, 41); const c = el('canvas', { width: 480, height: 280, class: 'tuval' }); let cz = false; const x = c.getContext('2d'); x.lineWidth = 3; x.strokeStyle = '#c2410c'; const k = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * 480 / r.width, (e.clientY - r.top) * 280 / r.height]; }; c.onpointerdown = e => { cz = true; x.beginPath(); x.moveTo(...k(e)); }; c.onpointermove = e => { if (cz) { x.lineTo(...k(e)); x.stroke(); } }; c.onpointerup = () => { cz = false; }; const p = L.pencere({ baslik: 'Adsız - Paint', ikon: 'belge', w: 520, h: 350 }); p.g.append(c); p.kapaninca = () => L.islemSil('mspaint.exe'); return p; } };
L.islemEkle = (a, d, c, b) => { if (L.m().id === 'srv') L.S.perf.islem.push([a, d, c, b]); };
L.islemSil = d => { L.S.perf.islem = L.S.perf.islem.filter(x => x[1] !== d); };

/* ---- Komut istemi ---- */
L.komut = (m, satir) => {
  const [k, ...a] = satir.trim().split(/\s+/), ag = m.ag, K = kucuk(k), A = a.map(kucuk);
  const s = [], y = (...x) => s.push(...x);
  const sat = (e, d) => '   ' + (e + ' ').padEnd(38, '. ') + ': ' + (d || '');
  L.iz('komut', { m: m.id, s: kucuk(satir).replace(/\s+/g, ' ') });
  if (K === 'ping') {
    if (!a[0]) return ['Kullanım: ping hedef_adı'];
    const ip = L.coz(m, a[0]); if (!ip) { L.iz('ping', { m: m.id, h: A[0], ok: false }); return ['Ping isteği ' + a[0] + ' ana bilgisayarını bulamadı. Lütfen adı denetleyip yeniden deneyin.']; }
    const ok = L.ping(m, ip); L.iz('ping', { m: m.id, h: A[0], ip, ok });
    y('', (A[0] === ip ? ip : a[0] + ' [' + ip + ']') + ' için 32 bayt veri ile ping atılıyor:');
    for (let i = 0; i < 4; i++) y(ok ? ip + ' cevabı: bayt=32 süre<1ms TTL=128' : agAyni(ag.ip, ip) ? 'İstek zaman aşımına uğradı.' : 'Hedef ana bilgisayara erişilemiyor.');
    y('', ip + ' için Ping istatistikleri:', '    Paket: Giden = 4, Gelen = ' + (ok ? 4 : 0) + ', Kaybolan = ' + (ok ? 0 : 4) + ' (%' + (ok ? 0 : 100) + ' kayıp)'); return s;
  }
  if (K === 'ipconfig') {
    const o = A[0] || '';
    if (o === '/release') { if (!ag.dhcp) return ['Bağdaştırıcı otomatik IP almıyor; bırakılacak adres yok.']; L.dhcpBirak(m); L.iz('ipconfig', { m: m.id, o }); return ['', 'Ethernet bağdaştırıcı Ethernet0:', '', sat('Varsayılan Ağ Geçidi', '')]; }
    if (o === '/renew') { if (!ag.dhcp) return ['Bağdaştırıcı otomatik IP almıyor; yenilenecek adres yok.']; const ok = L.dhcpAl(m); L.iz('ipconfig', { m: m.id, o, ok }); y(...(ok ? [] : ['DHCP sunucusuyla bağlantı kurulamadı. İstek zaman aşımına uğradı.'])); }
    if (o === '/flushdns') { m.dnsBellek = []; L.iz('ipconfig', { m: m.id, o }); return ['DNS Çözümleyici Önbelleği başarıyla temizlendi.']; }
    if (o === '/displaydns') { L.iz('ipconfig', { m: m.id, o, n: m.dnsBellek.length }); return m.dnsBellek.length ? m.dnsBellek.flatMap(d => ['', '    ' + d.ad, '    ----------------------------------------', '    Kayıt Türü . . . . . : 1', '    Yaşam Süresi . . . . : 3598', '    A (Ana Bilgisayar) Kaydı: ' + d.ip]) : ['DNS çözümleyici önbelleği boş.']; }
    if (o && !['/all', '/renew'].includes(o)) return ['Hata: tanınmayan parametre: ' + a[0], 'Seçenekler: /all /release /renew /displaydns /flushdns'];
    y('', 'Windows IP Yapılandırması', '');
    if (o === '/all') y(sat('Ana Bilgisayar Adı', m.ad), sat('Birincil DNS Soneki', m.etki), '');
    y('Ethernet bağdaştırıcı Ethernet0:', '');
    if (o === '/all') y(sat('Fiziksel Adres', m.mac), sat('DHCP Etkin', ag.dhcp ? 'Evet' : 'Hayır'));
    y(sat(ag.ip.startsWith('169.254') ? 'Otomatik Yapılandırma IPv4 Adresi' : 'IPv4 Adresi', ag.ip), sat('Alt Ağ Maskesi', ag.ip && ag.mask), sat('Varsayılan Ağ Geçidi', ag.gw));
    if (o === '/all') { if (ag.verildi) y(sat('Kira Süresi', ag.kira), sat('DHCP Sunucusu', ag.verildi)); y(sat('DNS Sunucuları', ag.dns)); if (ag.dhcp && ag.wins && ag.verildi) y(sat('Birincil WINS Sunucusu', ag.wins)); }
    if (o !== '/renew') L.iz('ipconfig', { m: m.id, o }); return s;
  }
  if (K === 'nslookup') {
    let t = 'A', h = a.filter(x => { const q = kucuk(x).match(/^-(?:q|type|querytype)=(\w+)$/); if (q) { t = q[1].toUpperCase(); return false; } return true; })[0];
    const sn = L.dnsSunucu(m); if (!sn) { L.iz('nslookup', { m: m.id, h, ok: false }); return ['DNS isteği zaman aşımına uğradı.', '    zaman aşımı 2 saniyeydi.', 'Sunucu:  Bilinmiyor', 'Adres:  ' + (ag.dns || '-')]; }
    y('Sunucu:  ' + kucuk(L.makineAd(sn)), 'Adres:  ' + ag.dns, ''); if (!h) return s;
    const r = L.dnsSor(sn, h, t); L.iz('nslookup', { m: m.id, h: kucuk(h), t: r ? (r.takma ? 'CNAME' : r.t) : t, ok: !!r, deger: r && r.deger });
    if (!r) y('*** ' + kucuk(L.makineAd(sn)) + ' ' + h + ' adını bulamıyor: Non-existent domain');
    else if (r.t === 'MX') r.liste.forEach(x => y(h + '   MX preference = ' + (x.on || 10) + ', mail exchanger = ' + x.deger));
    else if (r.t === 'PTR') y('Ad:     ' + r.deger, 'Adres:  ' + r.ad);
    else y('Ad:     ' + r.ad, 'Adres:  ' + r.deger, ...(r.takma ? ['Diğer adlar:  ' + r.takma] : []));
    return s;
  }
  if (K === 'hostname') return [m.ad];
  if (K === 'whoami') return [kucuk((m.etkiOturum ? L.S.ad.nb : m.ad) + '\\' + m.oturum)];
  if (K === 'gpupdate') { if (!m.etki) return ['Bilgisayar bir etki alanına üye değil. Yerel ilke güncelleştirildi.']; L.ilkeUygula(m); L.iz('gpupdate', { m: m.id, z: A.includes('/force') }); return ['İlke güncelleştiriliyor...', '', 'Bilgisayar İlkesi güncelleştirmesi başarıyla tamamlandı.', 'Kullanıcı İlkesi güncelleştirmesi başarıyla tamamlandı.']; }
  if (K === 'gpresult') { if (A[0] !== '/r') return ['Kullanım: gpresult /r']; L.iz('gpresult', { m: m.id }); const g = (b, x) => [b, '-'.repeat(b.length), '    Uygulanan Grup İlkesi Nesneleri', ...((x && x._uyg && x._uyg.length ? [...new Set(x._uyg)] : ['Yok']).map(q => '        ' + q)), '']; return ['Microsoft (R) Windows (R) İlke Sonuç aracı', '', ...g('BİLGİSAYAR AYARLARI (' + m.ad + ')', m.ilkeB), ...g('KULLANICI AYARLARI (' + m.oturum + ')', m.ilkeK)]; }
  if (K === 'rsop.msc' || K === 'mstsc' || K === 'lpksetup' || K === 'notepad' || K === 'taskmgr') { L.ac(L.calistir[K]); return ['']; }
  if (K === 'dfsrdiag') { if (!/^pollad/.test(A[0] || '')) return ['Kullanım: dfsrdiag pollad']; L.S.dfs.cog.forEach(g => { g.durdu = false; }); L.cogalt(); L.iz('dfsrdiag'); return ['İşlem Başarılı']; }
  if (K === 'net' && A[0] === 'user') return ['\\\\' + m.ad + ' için Kullanıcı hesapları', '-'.repeat(50), ...(m.dc ? L.S.ad.n.filter(n => n.tip === 'k').map(n => n.ad) : Object.keys(m.kul)), 'Komut başarıyla tamamlandı.'];
  if (K === 'net' && A[0] === 'share') return ['Paylaşım adı   Kaynak', '-'.repeat(50), ...L.paylasimlar(m).map(x => x.ad.padEnd(15) + x.yol)];
  if (K === 'dir') { const n = L.bul(m, a.join(' ') || 'C:'); return n && n.ic ? n.ic.map(x => (x.t === 'k' ? '<DIR>   ' : '        ') + x.ad) : ['Dosya bulunamadı']; }
  if (K === 'shutdown' && A[0] === '/r') { L.bekle(() => L.yenidenBaslat(m), 300); return ['Yeniden başlatılıyor...']; }
  if (K === 'help' || K === 'yardım') return ['ping  ipconfig  nslookup  hostname  whoami  gpupdate  gpresult', 'rsop.msc  dfsrdiag  net user  net share  dir  mstsc  shutdown /r  cls'];
  if (!K) return []; return ["'" + k + "' iç ya da dış komut olarak tanınmıyor. Kullanılabilir komutlar için help yaz."];
};
L.konsolKur = (m, ilk) => {
  const c = el('div', { class: 'cmdc', 'aria-live': 'polite' }), i = el('input', { 'aria-label': 'Komut', autocomplete: 'off', autocapitalize: 'off', spellcheck: false }), gec = []; let gi = 0;
  const ist = 'C:\\Users\\' + m.oturum + '>';
  const f = el('form', { class: 'cmdf', onsubmit: e => {
    e.preventDefault(); const s = i.value; i.value = ''; gec.push(s); gi = gec.length; c.append(ist + s + '\n');
    if (kucuk(s) === 'cls') c.textContent = ''; else { const r = L.komut(m, s); if (r.length) c.append(r.join('\n') + '\n\n'); }
    g.scrollTop = g.scrollHeight;
  } }, el('span', null, ist), i);
  i.addEventListener('keydown', e => { if (e.key === 'ArrowUp' && gi > 0) { i.value = gec[--gi]; e.preventDefault(); } if (e.key === 'ArrowDown') { gi = Math.min(gec.length, gi + 1); i.value = gec[gi] || ''; } });
  const g = el('div', { class: 'cmd', onclick: () => { if (!String(getSelection())) i.focus({ preventScroll: true }); } }, c, f);
  c.append((ilk || 'Microsoft Windows [Sürüm 10.0.17763.1]\n(c) Bu bir simülasyondur. Komut listesi için help yaz.') + '\n\n'); return g;
};
L.uyg.cmd = { ad: 'Komut İstemi', en: 'Command Prompt', ikon: 'konsol', engel: m => L.ilke(m, 'komut') ? 'Komut istemi yöneticiniz tarafından devre dışı bırakıldı.' : null, ac: m => { const g = L.konsolKur(m), p = L.pencere({ baslik: 'Komut İstemi', ikon: 'konsol', w: 700, h: 400, govde: g }); setTimeout(() => g.querySelector('input').focus({ preventScroll: true }), 0); return p; } };

/* ---- Web tarayıcısı ---- */
L.uyg.tarayici = { ad: 'Web Tarayıcısı', kisa: 'Tarayıcı', en: 'Browser', ikon: 'dunya', ac(m) {
  let adr = '', r = null; const kabul = new Set(), gec = [];
  const git = (u, geri) => {
    r = L.webAl(m, u, kabul.has((u.match(/^https?:\/\/([^/:]+)/i) || [])[1])); if (!geri && adr) gec.push(adr); adr = r.url || u;
    if (r.tamam) L.iz('web', { m: m.id, url: kucuk(adr), site: r.site, dosya: r.dosya, liste: !!r.liste, yazicilar: !!r.yazicilar }); else L.iz('webHata', { m: m.id, url: kucuk(adr), sertifika: !!r.sertifika, kod: r.kod });
    p.ciz();
  };
  const p = L.pencere({ baslik: 'Web Tarayıcısı', ikon: 'dunya', w: 780, h: 480, ciz: p => {
    const ic = !r ? el('div', { class: 'dolgu' }, el('h4', null, 'Adres yaz ve git'), el('p', null, 'Bu tarayıcı yalnızca simülasyondaki yerel ağa bağlanır. Örnek: http://192.168.1.254'))
      : r.sertifika ? el('div', { class: 'dolgu web-h' }, ik('kalkan', 40), el('h4', null, 'Bu site güvenli değil'), el('p', null, r.host + ' tanınmış bir sertifika otoritesinin imzalamadığı bir sertifika kullanıyor.'), el('details', null, el('summary', null, 'Ek bilgi'), el('p', null, 'Sertifikayı kimin oluşturduğunu biliyorsan devam edebilirsin.'), el('button', { class: 'lnk', onclick: () => { kabul.add(r.host); git(adr, true); } }, 'Web sayfasına gidin (önerilmez)')))
      : r.hata ? el('div', { class: 'dolgu web-h' }, el('h4', null, r.hata), r.ip ? el('p', null, r.ip) : null, el('p', { class: 'fb' }, r.kod || ''))
      : r.yazicilar ? el('div', { class: 'dolgu' }, el('h4', null, L.S.m.srv.ad + ' üzerindeki yazıcılar'), L.tablo(p, ['Ad', 'Durum', 'Ağ adı'], L.S.yazici.filter(y => y.pay).map(y => ({ h: [y.pay, 'Hazır', 'http://' + r.host + '/printers/' + y.pay + '/.printer'], ik: 'yazici' })), 'Paylaşılan yazıcı yok.'))
      : r.liste ? el('div', { class: 'dolgu' }, el('h4', null, r.kok.replace(/^https?:\/\//, '') + ' - ' + r.yol), el('ul', { class: 'dizin' }, r.liste.map(n => el('li', null, el('button', { class: 'lnk', onclick: () => git(r.kok + encodeURIComponent(n.ad)) }, n.ad), el('span', null, n.t === 'k' ? '<dir>' : mb(n.boyut))))))
      : /\.html?$/i.test(r.dosya) ? el('iframe', { class: 'web', title: 'Web sayfası', sandbox: '', srcdoc: '<meta charset="utf-8"><style>body{font:16px/1.6 sans-serif;margin:24px;color:#1b2329;background:#fff}</style>' + (r.metin || '<p>(Boş sayfa)</p>') }) : el('pre', { class: 'dolgu' }, r.metin || r.dosya);
    p.g.replaceChildren(el('form', { class: 'adres', onsubmit: e => { e.preventDefault(); git(e.target.elements.u.value); } }, el('button', { type: 'button', disabled: !gec.length, 'aria-label': 'Geri', onclick: () => git(gec.pop(), true) }, '←'), el('button', { type: 'button', disabled: !adr, 'aria-label': 'Yenile', onclick: () => git(adr, true) }, '↻'), el('input', { name: 'u', 'aria-label': 'Web adresi', value: adr, placeholder: 'http://', spellcheck: false, autocapitalize: 'off', autocomplete: 'off' }), el('button', { type: 'submit' }, 'Git')), r && r.https ? el('p', { class: 'serit' }, 'Bağlantı şifreli (HTTPS). Sertifika yerel olarak imzalanmış.') : '', el('div', { class: 'webic' }, ic));
  } });
  p.git = git; return p;
} };
