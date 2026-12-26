import { initializeApp } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js';
import { getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, sendPasswordResetEmail, updatePassword, deleteUser, reauthenticateWithCredential, EmailAuthProvider } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js';
import { getFirestore, doc, collection, onSnapshot, setDoc, updateDoc, deleteDoc, addDoc, getDoc, serverTimestamp, arrayUnion, arrayRemove, deleteField } from 'https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js';
import { firebaseConfig } from './config.js';

const app = initializeApp(firebaseConfig), auth = getAuth(app), db = getFirestore(app);
auth.languageCode = 'tr';
const $ = s => document.querySelector(s), E = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const TUR = { cirak: 'Çırak', kalfa: 'Kalfa', usta: 'Usta' }, DURUM = { bekliyor: 'Onay bekliyor', onay: 'Onaylı üye', ret: 'Kabul edilmedi' };
let user = null, me = null, boss = false, ready = false, videos = null, seen = [], members = null, seenBy = {}, times = {}, cur = '', stops = [], listening = '';
const inside = () => boss || me?.durum === 'onay';
const info = u => E([TUR[u.tur], u.meslek, u.il].filter(Boolean).join(', '));
const say = t => { $('#flash').hidden = !t; $('#flash p').textContent = t || ''; if (t) scrollTo(0, 0); };
const go = h => { if (location.hash === h) draw(); else location.hash = h; };
const HATA = { 'auth/email-already-in-use': 'Bu e-postayla bir üyelik var. Giriş yapın.', 'auth/invalid-email': 'Geçerli bir e-posta yazın.', 'auth/weak-password': 'Şifre en az 8 karakter olmalı.', 'auth/password-does-not-meet-requirements': 'Şifre yeterince güçlü değil. Daha uzun bir şifre yazın.', 'auth/invalid-credential': 'E-posta veya şifre yanlış.', 'auth/wrong-password': 'Şifre yanlış.', 'auth/user-not-found': 'E-posta veya şifre yanlış.', 'auth/too-many-requests': 'Çok fazla deneme yapıldı. Biraz sonra yeniden deneyin.', 'auth/network-request-failed': 'Bağlantı kurulamadı. İnternetinizi kontrol edin.', 'permission-denied': 'Bu işlem için izniniz yok.' };
const err = e => HATA[e?.code] || 'İşlem tamamlanamadı. Yeniden deneyin.';
function yt(u) { try { const x = new URL(u.trim()), h = x.hostname.replace(/^(www|m|music)\./, ''); const v = h === 'youtu.be' ? x.pathname.slice(1).split('/')[0] : h === 'youtube.com' ? x.searchParams.get('v') || (x.pathname.match(/^\/(?:shorts|embed|live)\/([^/]+)/) || [])[1] : ''; return /^[\w-]{11}$/.test(v || '') ? v : ''; } catch { return ''; } }
const list = () => [...(videos || [])].sort((a, b) => (a.tarih?.toMillis?.() ?? Infinity) - (b.tarih?.toMillis?.() ?? Infinity));
const tick = d => d ? '<svg viewBox="0 0 28 28" role="img" aria-label="İzlendi"><circle cx="14" cy="14" r="13" fill="#ffd23e"/><path d="M8 14l4 5 8-10" fill="none" stroke="#14204d" stroke-width="3"/></svg>' : '<svg viewBox="0 0 28 28" role="img" aria-label="İzlenmedi"><circle cx="14" cy="14" r="12" fill="none" stroke="#fff" stroke-width="2"/><path d="M11 8.500l9 5.500-9 5.500z" fill="#fff"/></svg>';

const profile = () => `<fieldset class="full"><legend>Üyelik türü</legend>${Object.entries(TUR).map(([k, t], i) => `<label class="ck"><input type="radio" name="tur" value="${k}"${(pick || 'cirak') === k ? ' checked' : ''}>${t}</label>`).join('')}</fieldset><label class="full">Ad soyad<input name="ad" maxlength="60" required autocomplete="name"></label><label>Meslek<input name="meslek" maxlength="60"></label><label>İl<input name="il" maxlength="40"></label>`;
const mail = '<label class="full">E-posta<input type="email" name="eposta" maxlength="120" required autocomplete="username"></label>';
const box = (t, p, body) => `<section class="band" id="hesap"><div class="in acc"><div><h2>${t}</h2>${p}</div><div class="stack2">${body}</div></div></section>`;
const note = '<p class="note">Yazdığınız bilgiler, izlediğiniz videolar ve kayıt tarihiniz Google Firebase üzerinde saklanır; site yöneticisi bunları görür. Hesabım sayfasından hepsini silebilirsiniz. T.C. kimlik numarası istemiyoruz.</p>';
let pick = '';

function home() {
  return `<section class="band"><div class="in"><h2>Üç üyelik, aynı eğitim</h2><p style="margin-top:12px">Bulunduğunuz aşamayı seçin. Bütün üyeler aynı videoları izler.</p><div class="types">${[['cirak', 'Mesleğe yeni başlayanlar için.'], ['kalfa', 'İşi bilen, ustalığa ilerleyenler için.'], ['usta', 'Kendi işini yapan, iş öğretenler için.']].map(([k, t]) => `<article><h3>${TUR[k]}</h3><p>${t}</p><button class="btn" data-pick="${k}">${TUR[k]} olarak katıl</button></article>`).join('')}</div></div></section>`;
}
const signup = () => box('Üye olun', `<p>Yönetici onaylayınca eğitim videoları açılır. Üyeliğiniz varsa <a href="#giris">giriş yapın</a>.</p>${note}`, `<form data-f="kayit">${profile()}${mail}<label class="full">Şifre (en az 8 karakter)<input type="password" name="sifre" minlength="8" required autocomplete="new-password"></label><div class="acts full"><button class="btn">Başvuruyu gönder</button></div></form>`);
const signin = () => box('Giriş yapın', '<p>Üyeliğiniz yoksa <a href="#kayit">üye olun</a>.</p>', `<form data-f="giris">${mail}<label class="full">Şifre<input type="password" name="sifre" required autocomplete="current-password"></label><div class="acts full"><button class="btn">Giriş yap</button><button class="btn alt" type="button" data-reset>Şifremi unuttum</button></div></form>`);
const complete = () => box('Üyeliğinizi tamamlayın', `<p>Hesabınız açık, ancak üyelik bilgileriniz kayıtlı değil. Bilgileri doldurunca başvurunuz yöneticiye gider.</p>${note}`, `<form data-f="tamamla">${profile()}<div class="acts full"><button class="btn">Başvuruyu gönder</button></div></form>`);
function account() {
  const u = me || { ad: 'Yönetici', tur: '', eposta: user.email };
  return box('Hesabım', `<p>${inside() ? 'Eğitim videoları size açık.' : me.durum === 'ret' ? 'Başvurunuz kabul edilmedi. Soru için yöneticiyle görüşün.' : 'Başvurunuz yöneticide. Onaylanınca eğitim videoları açılır.'}</p>${inside() ? '<div class="acts" style="margin-top:20px"><a class="btn" href="#egitimler">Eğitimlere git</a></div>' : ''}`,
    `<div class="card"><div class="r"><span>Elbirlik üye kartı</span><b>${boss ? 'Yönetici' : DURUM[u.durum]}</b></div><h3>${E(u.ad)}</h3><p>${info(u)}</p><p>${E(u.eposta)}</p></div>
<form data-f="sifre"><h3 class="full">Şifre değiştir</h3><label>Şu anki şifre<input type="password" name="eski" required autocomplete="current-password"></label><label>Yeni şifre<input type="password" name="sifre" minlength="8" required autocomplete="new-password"></label><div class="acts full"><button class="btn">Şifreyi değiştir</button></div></form>
<form data-f="ayril"><p class="full">Üyelikten ayrılınca hesabınız ve bütün bilgileriniz silinir. Bu geri alınamaz.</p><label class="full">Şifreniz<input type="password" name="eski" required autocomplete="current-password"></label><div class="acts full"><button class="btn alt">Hesabımı sil</button></div></form>`);
}
const lessons = () => '<section class="band" id="egitim"><div class="in"><div class="eh"><div><h2>İş sağlığı ve güvenliği</h2><p style="margin-top:10px">Video bitince izlendi olarak işaretlenir.</p></div><div class="pg" id="pg"></div></div><div class="cls"><div><div class="scr on" id="scr"></div><div class="under" id="under"></div></div><ol class="vl" id="vl"></ol></div></div></section>';
const manage = () => '<section class="band" id="yonetim"><div class="in"><h2>Yönetim</h2><h3 style="margin:30px 0 14px">Video ekle</h3><form data-f="video"><label class="full">YouTube bağlantısı<input type="url" name="url" required placeholder="https://www.youtube.com/watch?v=…"></label><label class="full">Video başlığı<input name="baslik" maxlength="120" required></label><div class="acts full"><button class="btn">Videoyu ekle</button></div></form><div id="vadm"></div><h3 style="margin:44px 0 0">Başvurular ve üyeler</h3><div id="uadm"></div><h3 style="margin:44px 0 0">Son izlemeler</h3><div id="iadm"></div></div></section>';

let shown = '';
function draw() {
  if (!ready) return;
  const h = location.hash.slice(1);
  const v = !user ? (h === 'kayit' || h === 'giris' ? h : 'ana') : !me && !boss ? 'tamamla' : h === 'yonetim' && boss ? h : h === 'hesap' || !inside() ? 'hesap' : 'egitim';
  $('#hero').hidden = v !== 'ana';
  $('#menu').innerHTML = user ? `${inside() ? '<a href="#egitimler">Eğitimler</a>' : ''}${boss ? '<a href="#yonetim">Yönetim</a>' : ''}<a href="#hesap">Hesabım</a><button data-out>Çıkış</button>` : '<a href="#giris">Giriş</a><a href="#kayit">Üye ol</a>';
  const key = v + (v === 'hesap' ? JSON.stringify([me, boss]) : '');
  if (key !== shown) { shown = key; $('#main').innerHTML = { ana: home, kayit: signup, giris: signin, tamamla: complete, hesap: account, egitim: lessons, yonetim: manage }[v](); player = ''; }
  if (v === 'egitim') drawLessons(); if (v === 'yonetim') drawAdmin();
}
let player = '';
function drawLessons() {
  if (!videos) return;
  const l = list(), n = l.filter(v => seen.includes(v.id)).length;
  const v = l.find(x => x.id === cur) || l.find(x => !seen.includes(x.id)) || l[0]; cur = v?.id || '';
  $('#pg').innerHTML = l.length ? `${l.length} videodan ${n} tanesini izlediniz<i><b style="width:${n / l.length * 100}%"></b></i>` : '';
  $('#vl').innerHTML = l.map(x => `<li><button data-v="${E(x.id)}" aria-current="${x.id === cur}">${tick(seen.includes(x.id))}<span>${E(x.baslik)}</span></button></li>`).join('');
  if (!v) { player = ''; $('#scr').className = 'scr'; $('#scr').innerHTML = '<h3>Henüz video yok</h3><p>Yeni eğitimler eklenince burada görünür.</p>'; $('#under').innerHTML = ''; return; }
  $('#under').innerHTML = `<h3>${E(v.baslik)}</h3><button class="btn alt" data-seen="${E(v.id)}">${seen.includes(v.id) ? 'İzlenmedi yap' : 'İzledim'}</button><p>Video burada açılmazsa <a style="color:#fff" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${E(v.yt)}">YouTube’da izleyin</a>.</p>`;
  if (player === v.id + v.yt) return; // Oynayan videoyu yeniden yüklemez.
  player = v.id + v.yt; $('#scr').className = 'scr on';
  $('#scr').innerHTML = `<iframe id="yt" title="${E(v.baslik)}" src="https://www.youtube-nocookie.com/embed/${E(v.yt)}?rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}" allow="encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
  const id = v.id; api.then(YT => { const f = $('#yt'); if (f && cur === id) new YT.Player(f, { events: { onStateChange: e => { if (e.data === 0 && !seen.includes(id)) mark(id, true); } } }); });
}
const api = new Promise(r => { window.onYouTubeIframeAPIReady = () => r(window.YT); const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; document.head.append(s); });
const mark = (id, on) => setDoc(doc(db, 'izleme', user.uid), { izlenen: on ? arrayUnion(id) : arrayRemove(id), zaman: { [id]: on ? serverTimestamp() : deleteField() }, son: serverTimestamp() }, { merge: true }).catch(e => say(err(e)));
function drawAdmin() {
  const open = new Set([...document.querySelectorAll('#yonetim details[open]')].map(d => d.dataset.k));
  const typing = document.activeElement?.closest('#vadm');
  if (videos && !typing) $('#vadm').innerHTML = list().map(v => `<article class="row"><div><h3>${E(v.baslik)}</h3></div><p>youtube.com/watch?v=${E(v.yt)}</p><div class="acts"><details data-k="${E(v.id)}"${open.has(v.id) ? ' open' : ''}><summary>Düzenle</summary><form data-f="video" data-id="${E(v.id)}"><label class="full">Bağlantı<input type="url" name="url" required value="https://www.youtube.com/watch?v=${E(v.yt)}"></label><label class="full">Başlık<input name="baslik" maxlength="120" required value="${E(v.baslik)}"></label><button class="btn full">Kaydet</button></form></details><button class="btn alt" data-vdel="${E(v.id)}" data-sure="Evet, videoyu sil">Sil</button></div></article>`).join('');
  if (members && videos) {
    const l = Object.entries(times).flatMap(([u, z]) => Object.entries(z).filter(([v, t]) => t && seenBy[u]?.includes(v)).map(([v, t]) => ({ ad: members.find(x => x.id === u)?.ad, video: videos.find(x => x.id === v)?.baslik, t }))).filter(x => x.ad && x.video).sort((a, b) => b.t.toMillis() - a.t.toMillis()).slice(0, 30);
    $('#iadm').innerHTML = l.length ? l.map(x => `<article class="row"><h3>${E(x.ad)}</h3><p class="tag">${E(x.video)}</p><p>${x.t.toDate().toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' })}</p></article>`).join('') : '<p class="note" style="margin-top:14px">Bir üye video izleyince burada görünür.</p>';
  }
  if (members) $('#uadm').innerHTML = members.length ? [...members].sort((a, b) => (a.durum !== 'bekliyor') - (b.durum !== 'bekliyor') || (b.tarih?.toMillis?.() ?? 0) - (a.tarih?.toMillis?.() ?? 0)).map(u => `<article class="row"><div><h3>${E(u.ad)}</h3><p>${info(u)}</p><p class="tag">${DURUM[u.durum]}</p></div><div><p>${E(u.eposta)}</p><p>Kayıt: ${u.tarih ? u.tarih.toDate().toLocaleDateString('tr-TR') : ''}</p><p class="tag">${(videos || []).length} videodan ${(videos || []).filter(v => seenBy[u.id]?.includes(v.id)).length} tanesini izledi</p></div><div class="acts">${u.durum !== 'onay' ? `<button class="btn" data-u="${E(u.id)}" data-d="onay">Onayla</button>` : ''}${u.durum !== 'ret' ? `<button class="btn alt" data-u="${E(u.id)}" data-d="ret">${u.durum === 'onay' ? 'Onayı kaldır' : 'Reddet'}</button>` : ''}<button class="btn alt" data-udel="${E(u.id)}" data-sure="Evet, üyeyi sil">Sil</button></div></article>`).join('') : '<div class="empty"><h3>Henüz başvuru yok</h3><p>Yeni başvurular burada görünür.</p></div>';
}

document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.sure && !d.ok) { d.ok = 1; b.textContent = d.sure; return; }
  try {
    if (d.pick) { pick = d.pick; go('#kayit'); }
    else if ('out' in d) { await signOut(auth); go('#ana'); }
    else if ('reset' in d) { const m = b.form.eposta.value.trim(); if (!m) return say('Önce e-postanızı yazın.'); await sendPasswordResetEmail(auth, m); say('Bu e-postayla bir hesap varsa şifre yenileme bağlantısı gönderildi. Gereksiz klasörüne de bakın.'); }
    else if (d.v) { cur = d.v; drawLessons(); }
    else if (d.seen) mark(d.seen, !seen.includes(d.seen));
    else if (d.u) { b.disabled = true; await updateDoc(doc(db, 'uyeler', d.u), { durum: d.d }); }
    else if (d.vdel) { b.disabled = true; await deleteDoc(doc(db, 'videolar', d.vdel)); }
    else if (d.udel) { b.disabled = true; await deleteDoc(doc(db, 'izleme', d.udel)); await deleteDoc(doc(db, 'uyeler', d.udel)); }
  } catch (x) { b.disabled = false; say(err(x)); }
});
const saveMember = (u, v) => setDoc(doc(db, 'uyeler', u.uid), { ad: v.ad.trim(), eposta: u.email, tur: v.tur, meslek: v.meslek.trim(), il: v.il.trim(), durum: 'bekliyor', tarih: serverTimestamp() });
document.addEventListener('submit', async e => {
  const f = e.target; if (!f.dataset.f) return; e.preventDefault();
  const v = Object.fromEntries(new FormData(f)), k = f.dataset.f, b = f.querySelector('.btn:not([type=button])'); say('');
  if ('ad' in v && !v.ad.trim()) return say('Adınızı yazın.');
  b.disabled = true;
  try {
    if (k === 'kayit') { busy = true; try { const r = await createUserWithEmailAndPassword(auth, v.eposta.trim(), v.sifre); await saveMember(r.user, v); say('Başvurunuz alındı.'); } finally { busy = false; follow(auth.currentUser); } }
    if (k === 'tamamla') { await saveMember(user, v); say('Başvurunuz alındı.'); }
    if (k === 'giris') { await signInWithEmailAndPassword(auth, v.eposta.trim(), v.sifre); go('#egitimler'); }
    if (k === 'sifre' || k === 'ayril') await reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, v.eski));
    if (k === 'sifre') { await updatePassword(user, v.sifre); f.reset(); say('Şifreniz değişti.'); }
    if (k === 'ayril') { const u = user; await deleteDoc(doc(db, 'izleme', u.uid)); await deleteDoc(doc(db, 'uyeler', u.uid)); await deleteUser(u); go('#ana'); setTimeout(() => say('Hesabınız ve bilgileriniz silindi.'), 100); }
    if (k === 'video') {
      const y = yt(v.url), id = f.dataset.id; if (!y) return say('Bu bir YouTube video bağlantısı değil. Videoyu açıp adresini kopyalayın.');
      if (!v.baslik.trim()) return say('Video başlığını yazın.');
      if (videos?.some(x => x.yt === y && x.id !== id)) return say('Bu video zaten ekli.');
      document.activeElement?.blur();
      if (id) await updateDoc(doc(db, 'videolar', id), { yt: y, baslik: v.baslik.trim() }); else { await addDoc(collection(db, 'videolar'), { yt: y, baslik: v.baslik.trim(), tarih: serverTimestamp() }); f.reset(); }
      say('Video kaydedildi.');
    }
  } catch (x) { say(err(x)); } finally { b.disabled = false; }
});

let busy = false;
const rows = s => s.docs.map(d => ({ ...d.data(), id: d.id }));
const fail = x => say(err(x));
// Videolar yalnızca onaylı üyeye veya yöneticiye açılır; kuralı sunucuda firestore.rules uygular.
function listen() {
  const want = boss ? 'boss' : inside() ? 'uye' : ''; if (want === listening) return; listening = want; stops.splice(1).forEach(s => s()); videos = members = null; seen = [];
  if (!want) return;
  stops.push(onSnapshot(collection(db, 'videolar'), s => { videos = rows(s); draw(); }, fail), onSnapshot(doc(db, 'izleme', user.uid), s => { seen = s.data()?.izlenen || []; draw(); }, fail));
  if (boss) stops.push(onSnapshot(collection(db, 'uyeler'), s => { members = rows(s); draw(); }, fail), onSnapshot(collection(db, 'izleme'), s => { seenBy = Object.fromEntries(s.docs.map(d => [d.id, d.data().izlenen || []])); times = Object.fromEntries(s.docs.map(d => [d.id, d.data({ serverTimestamps: 'estimate' }).zaman || {}])); draw(); }, fail));
}
async function follow(u) {
  if (busy) return; stops.forEach(s => s()); stops = []; listening = ''; user = u; me = null; boss = false; videos = members = null; seen = []; cur = '';
  if (!u) { ready = true; shown = ''; return draw(); }
  ready = false;
  try { boss = (await getDoc(doc(db, 'yoneticiler', u.uid))).exists(); } catch (x) { fail(x); }
  if (user !== u) return;
  stops.push(onSnapshot(doc(db, 'uyeler', u.uid), s => { me = s.exists() ? s.data({ serverTimestamps: 'estimate' }) : null; ready = true; listen(); draw(); }, x => { ready = true; fail(x); draw(); }));
}
onAuthStateChanged(auth, follow);
addEventListener('hashchange', () => { say(''); draw(); scrollTo(0, 0); });
