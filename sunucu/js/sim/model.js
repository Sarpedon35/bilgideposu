/* Sanal ağ modeli: makineler, dosya sistemi, izinler, DNS, DHCP, güvenlik duvarı, Active Directory, web */
'use strict';
const KL = (ad, ...ic) => ({ ad, t: 'k', ic, acl: { dev: true, g: {} } });
const DS = (ad, mbBoyut = 0.01, metin = '') => ({ ad, t: 'd', boyut: mbBoyut, metin, acl: { dev: true, g: {} } });
const ROLLER = [
  ['adds', 'Active Directory Domain Services'], ['dhcp', 'DHCP Server'], ['dns', 'DNS Server'], ['fax', 'Fax Server'],
  ['fserver', 'File Server', 1], ['dfsn', 'DFS Namespaces', 1], ['dfsr', 'DFS Replication', 1], ['fsrm', 'File Server Resource Manager', 1],
  ['hyperv', 'Hyper-V'], ['print', 'Print and Document Services'], ['rds', 'Remote Desktop Services'], ['iis', 'Web Server (IIS)'], ['wds', 'Windows Deployment Services'], ['wsus', 'Windows Server Update Services']
];
const OZELLIKLER = [['net35', '.NET Framework 3.5 Features'], ['cluster', 'Failover Clustering'], ['gpmc', 'Group Policy Management'], ['smtp', 'SMTP Server'], ['telnet', 'Telnet Client'], ['backup', 'Windows Server Backup'], ['wins', 'WINS Server']];
const rolAd = k => (ROLLER.concat(OZELLIKLER).find(r => r[0] === k) || [])[1];

function kokFs(sunucu) {
  const k = KL('C:', KL('Kullanıcılar'), KL('Program Files'), KL('Windows', KL('System32', DS('calc.exe', 0.03), DS('cmd.exe', 0.3), DS('mspaint.exe', 0.9))));
  k.acl = { dev: false, g: { Administrators: { izin: ['tam'], red: [] }, Users: { izin: ['yurut', 'listele', 'oku'], red: [] } } };
  if (sunucu) k.ic.push(KL('inetpub', KL('wwwroot', DS('iisstart.htm', 0.01, '<h1 style="color:#0078d4;font-family:sans-serif">Internet Information Services</h1><p>Varsayılan web sitesi çalışıyor.</p>'))));
  return k;
}
function makine(id, tur, ad, ip, ek) {
  const s = tur === 'sunucu';
  return Object.assign({ id, tur, ad, wg: 'WORKGROUP', etki: null, dil: 'tr', roller: s ? ['fserver'] : [], ag: { dhcp: false, ip, mask: '255.255.255.0', gw: '192.168.1.1', dns: s ? ip : '192.168.1.254', dnsOto: false },
    mac: '00-15-5D-01-0A-' + (10 + id.length * 7 + id.charCodeAt(0) % 60).toString(16).toUpperCase(), oturum: s ? 'Administrator' : 'Öğrenci',
    kul: s ? { Administrator: { grup: ['Administrators'] } } : { Öğrenci: { grup: ['Administrators'] } }, fs: kokFs(s), uzanti: true, uzak: false, uzakKul: [],
    fw: { acik: { etki: true, ozel: true, ortak: true }, kural: fwKurallar() }, dns: { bolge: [], ilet: [] }, dnsBellek: [], yazici: [], ilkeB: {}, ilkeK: {} }, ek);
}
function fwKurallar() {
  const o = (ad, port, etkin) => ({ ad, tur: 'onceden', port, proto: port === 'icmp' ? 'ICMPv4' : 'TCP', etkin, eylem: 'izin', profil: ['etki', 'ozel', 'ortak'] });
  return [o('Dosya ve Yazıcı Paylaşımı (SMB-Gelen)', 445, true), o('Dosya ve Yazıcı Paylaşımı (Yankı İsteği-ICMPv4 Gelen)', 'icmp', true), o('Uzak Masaüstü - Kullanıcı Modu (TCP-Gelen)', 3389, false)];
}
function yeniDurum() {
  return {
    saat: '09:41', aktif: 'srv', olay: [], ad: null, gpo: [],
    m: { srv: makine('srv', 'sunucu', 'SUNUCU19', '192.168.1.254'), ist: makine('ist', 'istemci', 'ISTEMCI1', '192.168.1.2') },
    dhcp: { kapsam: [] }, iis: { site: [], sert: [] }, yazici: [], yzRol: false,
    disk: [{ no: 0, mb: 61440, durum: 'temel', stil: 'MBR', b: [{ id: 'd0', tip: 'birincil', mb: 61440, harf: 'C', etiket: 'Sistem' }] }],
    yedek: { kayit: [], plan: null }, hv: { anahtar: [], vm: [] }, fsrm: { sablon: [{ ad: '100 MB Sınırı', mb: 100, sabit: true }, { ad: '200 MB Raporları', mb: 200, sabit: false }], kota: [], grup: [{ ad: 'Görüntü Dosyaları', uz: ['*.jpg', '*.png', '*.gif'] }, { ad: 'Yürütülebilir Dosyalar', uz: ['*.exe', '*.msi', '*.bat'] }, { ad: 'Ses ve Video Dosyaları', uz: ['*.mp3', '*.mp4', '*.avi'] }], fsablon: [{ ad: 'Yürütülebilir Dosyaları Engelle', grup: ['Yürütülebilir Dosyalar'], aktif: true }], filtre: [] },
    dfs: { ns: [], cog: [] }, wds: { yapi: null, boot: [], install: [], yanit: null }, rds: null,
    gun: { bekleyen: [['KB5034127', 'Windows Server 2019 toplu güncelleştirmesi'], ['KB5033911', '.NET Framework güvenlik güncelleştirmesi'], ['KB890830', 'Kötü Amaçlı Yazılımları Temizleme Aracı']], yuklu: [['KB4589208', 'Mikro kod güncelleştirmesi']], bas: '08:00', bit: '17:00', durak: false },
    perf: { efekt: 'oto', islem: [['Sunucu Yöneticisi', 'ServerManager.exe', 1.2, 96], ['Windows Gezgini', 'explorer.exe', 0.6, 48], ['Hizmet Ana Bilgisayarı', 'svchost.exe', 0.8, 120], ['Windows Defender', 'MsMpEng.exe', 1.9, 160]], sayac: ['Processor Information\\% Processor Time'], tur: 'Satır' }
  };
}

Object.assign(L, {
  rolVar: (m, r) => m.roller.includes(r),
  makineAd: m => m.ad + (m.etki ? '.' + m.etki : ''),
  makineler: () => Object.values(L.S.m).filter(m => !m.bos),

  /* ---- dosya sistemi ---- */
  parca: y => y.replace(/\\+$/, '').split('\\').filter(Boolean),
  bul(m, yol) {
    const p = L.parca(yol); let n = m.surucu && m.surucu[p[0]] || (kucuk(p[0]) === 'c:' ? m.fs : null);
    for (const x of p.slice(1)) n = n && n.ic && n.ic.find(i => esit(i.ad, x));
    return n || null;
  },
  zincir(m, yol) { const p = L.parca(yol), r = []; for (let i = 1; i <= p.length; i++) r.push(L.bul(m, p.slice(0, i).join('\\'))); return r; },
  gruplar(m, kul, etki) {
    const g = ['Everyone', 'Users'];
    if (etki && L.S.ad) {
      const gez = ad => L.S.ad.n.filter(n => n.tip === 'g' && (n.uye || []).some(u => esit(u, ad))).forEach(n => { if (!g.includes(n.ad)) { g.push(n.ad); gez(n.ad); } });
      gez(kul); g.push('Domain Users');
      if (g.includes('Domain Admins')) g.push('Administrators');
    } else if (m.kul[kul]) g.push(...m.kul[kul].grup);
    return g;
  },
  /* Etkili NTFS izinleri: o=oku, y=yaz, t=tam denetim */
  ntfs(m, yol, kul, etki) {
    const kim = [kul, ...L.gruplar(m, kul, etki)], iz = new Set(), red = new Set(), z = L.zincir(m, yol).filter(Boolean).reverse();
    const ac = { tam: 'oyt', degistir: 'oy', yurut: 'o', listele: '', oku: 'o', yaz: 'y' };
    for (const n of z) {
      for (const k in n.acl.g) if (kim.some(x => esit(x, k))) { n.acl.g[k].izin.forEach(i => [...ac[i]].forEach(c => iz.add(c))); n.acl.g[k].red.forEach(i => [...ac[i]].forEach(c => red.add(c))); }
      if (!n.acl.dev) break;
    }
    red.forEach(c => iz.delete(c)); return iz;
  },
  paylasimIzni(m, n, kul, etki) {
    const kim = [kul, ...L.gruplar(m, kul, etki)], iz = new Set(), ac = { tam: 'oyt', degistir: 'oy', oku: 'o' };
    for (const k in n.pay.izin) if (kim.some(x => esit(x, k))) n.pay.izin[k].forEach(i => [...ac[i]].forEach(c => iz.add(c)));
    return iz;
  },
  paylasimlar(m) {
    const r = []; const gez = (n, y) => { if (n.pay) r.push({ ad: n.pay.ad, yol: y, n }); (n.ic || []).forEach(x => x.t === 'k' && gez(x, y + '\\' + x.ad)); };
    gez(m.fs, 'C:'); for (const h in m.surucu || {}) gez(m.surucu[h], h); return r;
  },
  boyut: n => n.t === 'd' ? n.boyut : (n.ic || []).reduce((a, x) => a + L.boyut(x), 0),
  /* Klasöre dosya ekleme: kota, filtre ve ad denetimi */
  ekle(m, yol, n) {
    const k = L.bul(m, yol);
    if (!k) return 'Hedef klasör bulunamadı.';
    if (k.ic.some(x => esit(x.ad, n.ad))) return '"' + n.ad + '" adında bir öğe zaten var.';
    if (m.id === 'srv' || m.id === 'srv2') {
      const F = L.S.fsrm;
      for (const f of F.filtre) if (m.id === 'srv' && n.t === 'd' && kucuk(yol + '\\').startsWith(kucuk(f.yol) + '\\')) {
        const uz = f.grup.flatMap(g => (F.grup.find(x => x.ad === g) || { uz: [] }).uz);
        if (uz.some(u => kucuk(n.ad).endsWith(kucuk(u).replace('*', '')))) { L.iz('filtre', { yol: f.yol, ad: n.ad, engel: f.aktif }); if (f.aktif) return 'Bu işlemi gerçekleştirmek için izniniz yok. Dosya filtresi "' + n.ad + '" türündeki dosyaları engelliyor.'; }
      }
      for (const q of F.kota) if (m.id === 'srv' && kucuk(yol + '\\').startsWith(kucuk(q.yol) + '\\')) {
        const s = L.boyut(L.bul(m, q.yol)) + L.boyut(n);
        if (s > q.mb) { L.iz('kota', { yol: q.yol, sabit: q.sabit }); if (q.sabit) return 'Hedefte yeterli alan yok. ' + q.yol + ' klasörünün kotası ' + q.mb + ' MB; kalan alan ' + mb(Math.max(0, q.mb - L.boyut(L.bul(m, q.yol)))) + '.'; }
      }
    }
    k.ic.push(n); L.iz('dosya', { m: m.id, yol: yol + '\\' + n.ad }); L.cogalt && L.cogalt(); return null;
  },
  kopya: n => JSON.parse(JSON.stringify(n)),

  /* ---- ad çözümleme ve ağ ---- */
  ipMakine: ip => Object.values(L.S.m).find(m => m.ag && m.ag.ip === ip && !m.kapaliGuc),
  portAcik(m, port) {
    if (m.tur !== 'sunucu') return port === 'icmp' || port === 445;
    const pr = m.etki ? 'etki' : 'ozel';
    if (!m.fw.acik[pr]) return true;
    const k = m.fw.kural.filter(r => r.etkin && r.profil.includes(pr) && String(r.port) === String(port));
    return k.some(r => r.eylem === 'izin') && !k.some(r => r.eylem === 'engelle');
  },
  ulasir: (a, ip) => a.ag.ip === ip || ip === '127.0.0.1' || (agAyni(a.ag.ip, ip) && !!L.ipMakine(ip)),
  ping(a, ip) {
    if (ip === '127.0.0.1' || ip === a.ag.ip) return true;
    if (ip === a.ag.gw && agAyni(a.ag.ip, ip) && !L.ipMakine(ip)) return true;
    if (ip === '8.8.8.8') return !!a.ag.gw && agAyni(a.ag.ip, a.ag.gw);
    const h = L.ipMakine(ip); return !!h && agAyni(a.ag.ip, ip) && L.portAcik(h, 'icmp');
  },
  /* DNS sorgusu: {t:'A'|'CNAME'|'MX'|'PTR', deger, ad, takma} | null (kayıt yok) | undefined (sunucuya ulaşılamadı) */
  dnsSunucu(a) { const ip = a.ag.dns === '127.0.0.1' ? a.ag.ip : a.ag.dns, m = ip && L.ipMakine(ip); return m && L.rolVar(m, 'dns') && (m === a || agAyni(a.ag.ip, ip)) ? m : null; },
  dnsSor(sunucu, ad, tur, derin = 0) {
    ad = kucuk(ad).replace(/\.$/, '');
    const D = sunucu.dns;
    if (ipTam(ad)) {
      for (const b of D.bolge.filter(b => b.tip === 'geri')) { const k = b.k.find(k => k.t === 'PTR' && k.ad === ad); if (k) return { t: 'PTR', ad, deger: k.deger, bolge: b.ad }; }
      return null;
    }
    const b = D.bolge.filter(b => b.tip !== 'geri' && (ad === kucuk(b.ad) || ad.endsWith('.' + kucuk(b.ad)))).sort((x, y) => y.ad.length - x.ad.length)[0];
    if (b) {
      const kisa = ad === kucuk(b.ad) ? '@' : ad.slice(0, -b.ad.length - 1);
      if (tur === 'MX') { const mx = b.k.filter(k => k.t === 'MX'); return mx.length ? { t: 'MX', liste: mx, bolge: b.ad } : null; }
      const a = b.k.find(k => k.t === 'A' && kucuk(k.ad) === kisa); if (a) return { t: 'A', ad, deger: a.deger };
      const c = b.k.find(k => k.t === 'CNAME' && kucuk(k.ad) === kisa);
      if (c && derin < 5) { const r = L.dnsSor(sunucu, c.deger, 'A', derin + 1); return r ? { t: 'A', ad: r.ad, deger: r.deger, takma: ad } : null; }
      return null;
    }
    const il = D.ilet.find(i => ad === kucuk(i.ad) || ad.endsWith('.' + kucuk(i.ad)));
    if (il && derin < 5) { const h = L.ipMakine(il.ip); return h && L.rolVar(h, 'dns') ? L.dnsSor(h, ad, tur, derin + 1) : undefined; }
    return null;
  },
  coz(a, ad) {
    ad = kucuk(ad);
    if (ipTam(ad)) return ad;
    if (ad === 'localhost') return '127.0.0.1';
    const h = Object.values(L.S.m).find(m => m.ag && !m.gizli && kucuk(m.ad) === ad && (m === a || agAyni(a.ag.ip, m.ag.ip)));
    if (h) return h.ag.ip;
    const s = L.dnsSunucu(a); if (!s) return null;
    const r = L.dnsSor(s, ad, 'A') || (a.etki ? L.dnsSor(s, ad + '.' + a.etki, 'A') : null);
    if (r && r.deger) { if (!a.dnsBellek.some(x => x.ad === ad)) a.dnsBellek.push({ ad, ip: r.deger }); return r.deger; }
    return null;
  },
  /* ---- DHCP ---- */
  apipa: m => '169.254.' + (40 + m.mac.charCodeAt(16) % 90) + '.' + (20 + m.mac.charCodeAt(15) % 200),
  dhcpBirak(m) { L.S.dhcp.kapsam.forEach(k => { k.kira = k.kira.filter(x => x.mac !== m.mac); }); m.ag.ip = ''; m.ag.gw = ''; m.ag.verildi = null; },
  dhcpAl(m) {
    const s = L.S.m.srv, D = L.S.dhcp; m.ag.dhcp = true;
    const k = L.rolVar(s, 'dhcp') && !s.gizli && D.kapsam.find(k => k.etkin && agAyni(k.bas, s.ag.ip));
    if (k) {
      const ay = k.ayir.find(a => kucuk(a.mac) === kucuk(m.mac)), eski = k.kira.find(x => x.mac === m.mac);
      let ip = ay ? ay.ip : eski ? eski.ip : null;
      for (let n = ipN(k.bas); !ip && n <= ipN(k.bit); n++) { const x = nIp(n); if (!k.haric.some(h => n >= ipN(h[0]) && n <= ipN(h[1])) && !k.kira.some(q => q.ip === x) && !k.ayir.some(q => q.ip === x) && !L.ipMakine(x)) ip = x; }
      if (ip) {
        if (!eski) k.kira.push({ ip, ad: m.ad, mac: m.mac }); else eski.ip = ip;
        Object.assign(m.ag, { ip, mask: k.mask, gw: k.gw, verildi: s.ag.ip, wins: k.wins, kira: `${k.gun} gün ${k.saat} saat ${k.dk} dakika` });
        if (m.ag.dnsOto !== false || !m.ag.dns) m.ag.dns = k.dns || '';
        L.iz('dhcp', { m: m.id, ip }); return true;
      }
    }
    if (m.evAgi) { Object.assign(m.ag, m.evAgi); return true; }
    Object.assign(m.ag, { ip: L.apipa(m), mask: '255.255.0.0', gw: '', verildi: null }); if (m.ag.dnsOto) m.ag.dns = '';
    L.iz('dhcp', { m: m.id, ip: null }); return false;
  },
  /* ---- Active Directory ---- */
  adKur(etki, nb) {
    const n = (id, tip, ad, ust, ek) => Object.assign({ id, tip, ad, ust }, ek);
    L.S.ad = { etki, nb: nb || etki.split('.')[0].toUpperCase(), no: 1, n: [
      n('builtin', 'kap', 'Builtin', 'kok'), n('computers', 'kap', 'Computers', 'kok'), n('dcs', 'ou', 'Domain Controllers', 'kok'), n('users', 'kap', 'Users', 'kok'),
      n('adm', 'k', 'Administrator', 'users', { tam: 'Administrator', etkin: true }),
      n('gda', 'g', 'Domain Admins', 'users', { uye: ['Administrator'] }), n('gdu', 'g', 'Domain Users', 'users', { uye: [] }), n('gea', 'g', 'Enterprise Admins', 'users', { uye: ['Administrator'] }),
      n('grd', 'g', 'Remote Desktop Users', 'builtin', { uye: [] }), n('gad', 'g', 'Administrators', 'builtin', { uye: ['Domain Admins'] })] };
    const s = L.S.m.srv; s.etki = etki; s.dc = true; s.etkiOturum = true; s.oturum = 'Administrator';
    if (!s.roller.includes('dns')) s.roller.push('dns');
    if (!s.roller.includes('gpmc')) s.roller.push('gpmc');
    if (!s.dns.bolge.some(b => esit(b.ad, etki))) s.dns.bolge.push({ ad: etki, tip: 'birincil', k: [{ t: 'A', ad: kucuk(s.ad), deger: s.ag.ip }, { t: 'A', ad: '@', deger: s.ag.ip }] });
    L.S.ad.n.push(n('dc1', 'b', s.ad, 'dcs'));
    L.S.gpo.push({ id: 'g0', ad: 'Default Domain Policy', ayar: { parolaUz: { d: 'etkin', v: '7' } }, bag: ['kok'] });
  },
  adEkle(tip, ad, ust, ek) { const n = Object.assign({ id: 'n' + (++L.S.ad.no), tip, ad, ust }, ek); if (tip === 'k') n.etkin = n.etkin !== false; if (tip === 'g') n.uye = n.uye || []; L.S.ad.n.push(n); return n; },
  adN: ad => L.S.ad && L.S.ad.n.find(n => esit(n.ad, ad)),
  adYol(n) { const r = []; let u = n; while (u && u.ust && u.ust !== 'kok') { u = L.S.ad.n.find(x => x.id === u.ust); if (u) r.unshift(u.ad); } return r.join('\\'); },
  uyeYap(m) { m.etki = L.S.ad.etki; if (!L.adN(m.ad)) L.adEkle('b', m.ad, 'computers'); },
  /* ---- grup ilkesi ---- */
  ilkeTopla(n, kapsam) {
    const z = []; let u = n; while (u) { z.unshift(u.ust); u = L.S.ad.n.find(x => x.id === u.ust); }
    const r = {}, uyg = [];
    z.forEach(id => L.S.gpo.filter(g => g.bag.includes(id)).forEach(g => { let var_ = false; for (const k in g.ayar) if (AYAR[k].k === kapsam && g.ayar[k].d !== 'yok') { r[k] = { ...g.ayar[k], gpo: g.ad }; var_ = true; } if (var_) uyg.push(g.ad); }));
    r._uyg = uyg; return r;
  },
  ilkeUygula(m) {
    if (!m.etki || !L.S.ad) { m.ilkeB = {}; m.ilkeK = {}; return; }
    const b = L.adN(m.ad), k = m.etkiOturum && L.adN(m.oturum);
    m.ilkeB = b ? L.ilkeTopla(b, 'B') : {}; m.ilkeK = k ? L.ilkeTopla(k, 'K') : {};
    const y = m.ilkeK.yazici; if (y) y.v.forEach(ad => { if (!m.yazici.some(x => x.ad === ad && x.kul === m.oturum)) m.yazici.push({ ad, yol: '\\\\' + L.S.m.srv.ad + '\\' + ad, kul: m.oturum, dag: true }); });
  },
  acilista(m) { L.ilkeUygula(m); if (m.ag.dhcp && !m.evAgi) L.dhcpAl(m); },
  ilke: (m, k) => { const a = (m.ilkeK || {})[k] || (m.ilkeB || {})[k]; return !!a && a.d === 'etkin'; },
  ilkeDeger: (m, k) => m.ilkeB && m.ilkeB[k] ? m.ilkeB[k].v : null,

  /* ---- web istemcisi ---- */
  webAl(a, url, kabul) {
    let u = url.trim(); if (!/^https?:\/\//i.test(u)) u = 'http://' + u;
    const q = u.match(/^(https?):\/\/([^/:]+)(?::(\d+))?(\/.*)?$/i); if (!q) return { hata: 'Adres geçerli değil.' };
    const pr = q[1].toLowerCase(), host = q[2], port = q[3] ? +q[3] : pr === 'https' ? 443 : 80, yol = decodeURIComponent(q[4] || '/');
    const son = pr + '://' + host + (q[3] ? ':' + q[3] : '') + (q[4] || '/');
    const ip = L.coz(a, host); if (!ip) return { url: son, hata: host + ' için sunucu IP adresi bulunamadı.', kod: 'DNS_PROBE_FINISHED_NXDOMAIN', ip: 'DNS kaydını ve bu bilgisayarın DNS sunucu adresini kontrol et.' };
    const h = ip === '127.0.0.1' ? a : L.ipMakine(ip);
    if (!h || !L.ulasir(a, ip)) return { url: son, hata: 'Bu siteye ulaşılamıyor. ' + ip + ' yanıt vermiyor.', kod: 'ERR_CONNECTION_TIMED_OUT' };
    if (h !== a && !L.portAcik(h, port)) return { url: son, hata: 'Bu siteye ulaşılamıyor. ' + port + ' numaralı bağlantı noktası yanıt vermiyor.', kod: 'ERR_CONNECTION_TIMED_OUT', ip: 'Sunucunun güvenlik duvarında bu bağlantı noktasına izin veren bir gelen kuralı var mı?' };
    if (h.id === 'srv' && L.S.yzRol && /^\/printers/i.test(yol)) return { url: son, tamam: true, yazicilar: true, host };
    const s = h.id === 'srv' && L.rolVar(h, 'iis') ? L.S.iis.site.filter(s => s.calis && s.proto === pr && +s.port === port) : [];
    const site = s.find(s => s.host && esit(s.host, host)) || s.find(s => !s.host);
    if (!site) return { url: son, hata: s.length ? 'Bad Request - Invalid Hostname. HTTP Error 400.' : 'Bu siteye ulaşılamıyor. ' + host + ' bağlanmayı reddetti.', kod: s.length ? 'HTTP 400' : 'ERR_CONNECTION_REFUSED' };
    if (pr === 'https' && !kabul) return { url: son, sertifika: true, host };
    const kl = L.bul(h, site.yol); if (!kl) return { url: son, hata: 'HTTP Hatası 500.19 - Fiziksel yol bulunamadı.', kod: 'HTTP 500' };
    const pc = yol.split('/').filter(Boolean); let n = kl; for (const x of pc) n = n && n.ic && n.ic.find(i => esit(i.ad, x));
    if (!n) return { url: son, hata: 'HTTP Hatası 404.0 - Bulunamadı', kod: 'HTTP 404' };
    if (n.t === 'k') { const d = site.belge.map(b => n.ic.find(i => i.t === 'd' && esit(i.ad, b))).find(Boolean); if (d) n = d; else if (site.gozat) return { url: son, tamam: true, site: site.ad, liste: n.ic, yol, kok: son.replace(/\/?$/, '/') }; else return { url: son, hata: 'HTTP Hatası 403.14 - Yasak. Web sunucusu bu dizinin içeriğini listelemeyecek şekilde yapılandırılmış.', kod: 'HTTP 403.14', ip: 'Klasörde varsayılan belge listesindeki adlardan biriyle dosya yok.' }; }
    return { url: son, tamam: true, site: site.ad, metin: n.metin, dosya: n.ad, https: pr === 'https' };
  },
  /* ---- DFS çoğaltma ---- */
  cogalt() {
    for (const g of L.S.dfs.cog) {
      if (g.durdu) continue;
      const u = g.uye.map(x => L.bul(L.S.m[x.m], x.yol)); if (u.some(x => !x)) continue;
      const hepsi = {}; u.forEach(k => k.ic.forEach(n => { hepsi[kucuk(n.ad)] = n; }));
      let is = false; u.forEach(k => { for (const a in hepsi) if (!k.ic.some(n => kucuk(n.ad) === a)) { k.ic.push(L.kopya(hepsi[a])); is = true; } });
      if (is) L.iz('cogaltma', { ad: g.ad });
    }
  }
});

/* Grup ilkesi ayar kataloğu. k: B=bilgisayar, K=kullanıcı */
const AYAR = {
  parolaUz: { k: 'B', yol: 'Hesap İlkeleri', ad: 'En az parola uzunluğu', tip: 'metin', et: 'Karakter sayısı' },
  baslik: { k: 'B', yol: 'Güvenlik Seçenekleri', ad: 'Etkileşimli oturum açma: Oturum açmaya çalışan kullanıcılar için ileti başlığı', tip: 'metin', et: 'İleti başlığı' },
  metin: { k: 'B', yol: 'Güvenlik Seçenekleri', ad: 'Etkileşimli oturum açma: Oturum açmaya çalışan kullanıcılar için ileti metni', tip: 'metin', et: 'İleti metni' },
  sonKul: { k: 'B', yol: 'Güvenlik Seçenekleri', ad: 'Etkileşimli oturum açma: Son oturum açanı görüntüleme', tip: null },
  yazici: { k: 'K', yol: 'Dağıtılmış Yazıcılar', ad: 'Dağıtılmış yazıcılar', tip: 'yazici' },
  saat: { k: 'K', yol: 'Başlat Menüsü ve Görev Çubuğu', ad: "Sistem bildirim alanından Saat'i kaldır", tip: null, ac: 'Etkinleştirilirse görev çubuğundaki saat gösterilmez.' },
  cop: { k: 'K', yol: 'Masaüstü', ad: "Geri Dönüşüm Kutusu simgesini masaüstünden kaldır", tip: null },
  denetim: { k: 'K', yol: 'Denetim Masası', ad: "Denetim Masası'na ve bilgisayar ayarlarına erişimi yasakla", tip: null, ac: 'Etkinleştirilirse kullanıcı Ayarlar ve Sistem pencerelerini açamaz.' },
  komut: { k: 'K', yol: 'Sistem', ad: 'Komut istemine erişimi engelle', tip: null, ac: 'Etkinleştirilirse kullanıcı komut istemini açamaz.' }
};
