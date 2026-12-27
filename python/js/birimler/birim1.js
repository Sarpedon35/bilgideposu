Birim({ no: 1, ad: 'Algoritmik düşünme', alt: 'Kod yazmadan önce plan yap', renk: 'mercan',
hedef: ['Bir problemi girdi, işlem ve çıktıya ayırırsın', 'Adımları sözde kodla yazar, kâğıt üzerinde denersin', 'Akış şeması okur ve çizersin'],
dersler: [
{ id: 'algoritma-nedir', ad: 'Algoritma nedir?', kitap: '1.1.1', sure: 10, b: [
 P`<p>Bir robota “bana tost yap” dersen öylece bakar. Çünkü robot tahmin etmez, yalnızca söyleneni yapar. Ona ekmeği nereden alacağını, peyniri ne zaman koyacağını, makineyi ne zaman kapatacağını tek tek anlatman gerekir.</p><p>Bir işi bitirmek için sırayla yazılmış, herkesin aynı şekilde anlayacağı adımlara <b>algoritma</b> denir.</p>`,
 S('Robotun tostu yanmadan hazırlaması için adımları sıraya diz.', ['Tost makinesini fişe tak ve ısıt', 'İki dilim ekmeğin arasına peynir koy', 'Ekmeği makineye yerleştir ve kapağı kapat', 'Üç dakika bekle', 'Tostu al ve makinenin fişini çek'], 'Sıra değişince sonuç da değişir. Bilgisayar için de aynısı geçerli.'),
 P`<p>Her adım listesi algoritma sayılmaz. Üç şartı vardır:</p><ul><li><b>Sonluluk:</b> Bir yerde biter.</li><li><b>Kesinlik:</b> Her adım tek bir anlama gelir.</li><li><b>Etkinlik:</b> Her adım gerçekten yapılabilir.</li></ul>`,
 B('Aşağıdaki adımların her biri bir şartı bozuyor. Hangisini?', ['Sonluluk', 'Kesinlik', 'Etkinlik'], [['Çorbaya biraz tuz at', 1], ['1’den başla, hiç durmadan say', 0], ['Işıktan hızlı koş', 2], ['Uygun bir zamanda zili çal', 1], ['Kapı açılana kadar bekle (kapı kilitli ve kimse yok)', 0], ['Kullanıcının aklındaki sayıyı oku', 2]]),
 N('Adı nereden geliyor?', 'Algoritma sözcüğü, 9. yüzyılda Bağdat’taki Beytülhikme’de çalışan matematikçi <b>El-Harezmi</b>’nin adının Latinceye “Algoritmi” diye geçmesinden doğdu.'),
]},
{ id: 'girdi-islem-cikti', ad: 'Girdi, işlem, çıktı', kitap: '1.1.2 ve 1.1.3', sure: 12, b: [
 P`<p>Büyük bir problem göz korkutur. Hilesi şu: onu küçük parçalara böl, sonra her parça için üç soru sor.</p><ul><li><b>Girdi:</b> Dışarıdan ne alıyorum?</li><li><b>İşlem:</b> Bununla ne yapıyorum?</li><li><b>Çıktı:</b> Sonunda ne veriyorum?</li></ul>`,
 B('Telefonla kiralanan bir elektrikli bisiklet düşün. Parçaları doğru kutuya koy.', ['Girdi', 'İşlem', 'Çıktı'], [['Okutulan karekod', 0], ['Dakika ile ücretin çarpılması', 1], ['Kilidin açılması', 2], ['Kullanıcının konumu', 0], ['Bakiye yeterli mi diye bakılması', 1], ['Ekrandaki “İyi sürüşler” yazısı', 2], ['Bitir düğmesine basılması', 0], ['Gönderilen fiş', 2]]),
 P`<p>Aynı üçlü, gerçek bir programda da görünür. Henüz Python bilmene gerek yok: <b>Çalıştır</b>’a bas, sayıları değiştir, ne olduğuna bak.</p>`,
 K([
  ['Bisiklet', py`
# GİRDİ
dakika = 18
dakika_ucreti = 3
# İŞLEM
tutar = dakika * dakika_ucreti
# ÇIKTI
print("Ödenecek tutar:", tutar, "TL")`],
  ['Pizza', py`
# GİRDİ
kisi = 7
dilim_basina = 3
# İŞLEM
toplam_dilim = kisi * dilim_basina
pizza = -(-toplam_dilim // 8)   # yukarı yuvarlar
# ÇIKTI
print(kisi, "kişiye", pizza, "pizza gerekir")`],
  ['Adımsayar', py`
# GİRDİ
adim = 8400
adim_boyu_cm = 65
# İŞLEM
kilometre = adim * adim_boyu_cm / 100000
# ÇIKTI
print("Bugün", kilometre, "km yürüdün")`]], 'Adımsayarda adımı 12000 yap ve yeniden çalıştır.'),
 G({ id: 'g-gic', m: 'Kantinde tost 45 TL, ayran 15 TL. 3 tost ve 2 ayranın toplamını hesaplayan <b>işlem</b> satırını tamamla.', k: py`
tost = 45
ayran = 15
toplam = 0   # burayı düzelt
print("Toplam:", toplam)`, c: py`
tost = 45
ayran = 15
toplam = 3 * tost + 2 * ayran
print("Toplam:", toplam)`, test: [{ ic: ['165'] }], kod: [[/toplam\s*=.*tost.*ayran|toplam\s*=.*ayran.*tost/, 'Sonucu elle yazma, tost ve ayran değişkenlerini kullanarak hesaplat.']], ipucu: ['Çarpma işareti *, toplama işareti + ile yazılır.', '3 * tost ile üç tostun fiyatını bulursun. Yanına ayranları ekle.'] }),
]},
{ id: 'sozde-kod', ad: 'Sözde kod ve elle çalıştırma', kitap: '1.2.1', sure: 12, b: [
 P`<p><b>Sözde kod</b>, algoritmayı günlük dile yakın ama düzenli cümlelerle yazmaktır. Hiçbir programlama dilinin kuralına bağlı değildir.</p><p><b>Elle çalıştırma</b> ise bilgisayar rolünü oynamaktır: adımları tek tek uygular, her değişkenin o anki değerini bir tabloya yazarsın. Hatalar daha kod yazmadan ortaya çıkar.</p>`,
 { t: 'ikili', sol: ['Sözde kod', '1. BAŞLA\n2. kumbara = 20\n3. harclik = 50\n4. kumbara = kumbara + harclik\n5. EĞER kumbara >= 60 İSE\n      "Kulaklığı al" yaz\n   DEĞİLSE\n      "Biraz daha biriktir" yaz\n6. DUR'], sag: ['Python karşılığı', 'kumbara = 20\nharclik = 50\nkumbara = kumbara + harclik\nif kumbara >= 60:\n    print("Kulaklığı al")\nelse:\n    print("Biraz daha biriktir")'] },
 P`<p>Şimdi bilgisayarın gözünden bak. Düğmeye bastıkça bir satır çalışır ve değişkenlerin değeri değişir.</p>`,
 IZ('kumbara', py`
kumbara = 20
harclik = 50
kumbara = kumbara + harclik
if kumbara >= 60:
    print("Kulaklığı al")
else:
    print("Biraz daha biriktir")`),
 T(py`
a = 5
b = a
a = a + 2
print(a, b)`, ['5 5', '7 7', '7 5', '5 7'], 2, 'b, a’nın o andaki değerini (5) aldı. Sonra a değişti ama b’ye dokunulmadı.'),
 P`<p>Eğer cümlelerinde iki şeyi karşılaştırırız. İşaretler şunlardır:</p>`,
 TB(['İşaret', 'Anlamı', 'Örnek', 'Sonuç'], [['==', 'eşit mi?', '3 == 3', 'True'], ['!=', 'farklı mı?', '"kedi" != "köpek"', 'True'], ['>  <', 'büyük mü, küçük mü?', '12 < 9', 'False'], ['>=  <=', 'büyük ya da eşit, küçük ya da eşit', '50 >= 50', 'True']]),
]},
{ id: 'akis-semasi', ad: 'Akış şeması', kitap: '1.2.2', sure: 12, b: [
 P`<p>Akış şeması, algoritmanın haritasıdır. Her şeklin tek bir görevi vardır; oklar da hangi yöne gidileceğini söyler.</p>`,
 { t: 'semboller' },
 P`<p>Aşağıda bir oyun salonu turnikesi var. Bir senaryo seç, adım adım ilerlet. Akışın karar noktasında nasıl ayrıldığına ve yanlış jetonda nasıl <b>geri döndüğüne</b> dikkat et.</p>`,
 { t: 'akis', id: 'turnike' },
 B('Hangi adım hangi şekille çizilir?', ['Oval', 'Paralelkenar', 'Dikdörtgen', 'Eşkenar dörtgen'], [['BAŞLA', 0], ['Yaşı sor', 1], ['toplam = a + b', 2], ['Puan 50’den büyük mü?', 3], ['Sonucu ekrana yaz', 1], ['Stok bitti mi?', 3], ['DUR', 0], ['can = can - 1', 2]]),
 N('Sınır değerini unutma', 'Bir sayıya “0’dan büyükse pozitif, değilse negatif” dersen 0 yanlış gruba düşer. Şemanı her zaman tam sınırdaki değerle de dene.'),
]},
{ id: 'dongu-fikri', ad: 'Tekrar eden işler', kitap: '1.2.2 (döngü) ve 1.2.3', sure: 12, b: [
 P`<p>Aynı işi 100 kez yazmak yerine “100 kez yap” deriz. Buna <b>döngü</b> denir. Güvenli bir döngünün üç parçası olur: <b>başlangıç</b>, <b>koşul</b> ve her turda değişen bir <b>sayaç</b>. Sayacı unutursan döngü hiç bitmez.</p>`,
 { t: 'akis', id: 'sayac' },
 IZ('merdiven', py`
sayac = 1
toplam = 0
while sayac <= 4:
    toplam = toplam + sayac
    sayac = sayac + 1
print("Toplam:", toplam)`),
 N('Küçük Gauss’un kestirme yolu', 'Anlatılana göre Gauss, öğretmeni 1’den 100’e kadar sayıları toplamalarını isteyince baştan ve sondan sayıları eşledi: 1+100, 2+99, 3+98… Hepsi 101 eder ve 50 çift vardır: 50 × 101 = <b>5050</b>. İyi algoritma bazen daha az çalışandır.'),
 K([
  ['Döngüyle', py`
n = 100
toplam = 0
tur = 0
for sayi in range(1, n + 1):
    toplam = toplam + sayi
    tur = tur + 1
print("Toplam:", toplam)
print("Kaç işlem yapıldı:", tur)`],
  ['Gauss yöntemi', py`
n = 100
toplam = n * (n + 1) // 2
print("Toplam:", toplam)
print("Tek işlemde bitti")`],
  ['Tasarruf planı', py`
# Her hafta bir öncekinden 5 TL fazla biriktir
hafta = 1
haftalik = 10
kumbara = 0
while hafta <= 6:
    kumbara = kumbara + haftalik
    print(hafta, ". hafta:", kumbara, "TL")
    haftalik = haftalik + 5
    hafta = hafta + 1`]], 'n değerini 100000 yap. İki yöntem arasındaki iş farkını düşün.'),
 T(py`
sayac = 1
while sayac < 4:
    sayac = sayac + 1
print(sayac)`, ['3', '4', '5', 'Hiç durmaz'], 1, 'Sayaç 4 olunca 4 < 4 yanlış olur ve döngü biter. Ekrana son değer, yani 4 yazılır.'),
]},
{ id: 'readme', ad: 'Projenin vitrini: README', kitap: '1.2.4', sure: 10, b: [
 P`<p>Yazılımcılar projelerini <b>dijital depoda</b> (örneğin GitHub’da) saklar. Depoya giren biri önce koda değil, <b>README.md</b> dosyasına bakar. Orada projenin ne yaptığı, nasıl çalıştığı ve hangi kaynaklardan yararlandığı yazar.</p><p>README, <b>Markdown</b> denen basit işaretlerle yazılır. Soldaki metni değiştir, sağda sonucu gör.</p>`,
 { t: 'markdown', k: '# Kantin Yardımcısı v0.1\n\n**Yazar:** Adın Soyadın\n\n## Ne işe yarar?\nTeneffüste kuyrukta beklemeden toplam tutarı hesaplar.\n\n## Yapılacaklar\n- Ürün listesi\n- Toplam hesaplama\n- *İndirim* seçeneği\n\n## Kaynakça\n- Ders kitabım\n- Yapay zekâdan fikir aldım, kodu kendim denetledim' },
 TB(['Yazdığın', 'Görünen'], [['# Başlık', 'Büyük başlık'], ['## Başlık', 'Alt başlık'], ['**kalın**', 'Kalın yazı'], ['*eğik*', 'Eğik yazı'], ['- madde', 'Liste maddesi']]),
 N('Sürüm numaraları', 'Projeler v0.1 gibi taslakla başlar, hatalar ayıklandıkça v1.0’a ulaşır. İlk sürümün kusursuz olması gerekmez, dürüstçe belgelenmesi gerekir.'),
]},
],
projeler: [
{ id: 'p-otopark', ad: 'Otopark tarifesi', sure: 20, kitap: 'Problemi parçalama', oz: 'Aracın kaldığı süreye göre ücret çıkaran küçük bir sistem.', adim: ['Girdileri belirle: kaç saat kaldı, üye mi?', 'İlk saat ücretsiz, sonraki her saat 30 TL olsun.', 'Üyeler toplamın yarısını ödesin.', 'Sonucu “Ücret: … TL” biçiminde yazdır.'],
 k: py`
saat = int(input("Kaç saat kaldı? "))
uye = input("Üye mi? (evet/hayır) ")

ucretli_saat = saat - 1
if ucretli_saat < 0:
    ucretli_saat = 0

ucret = 0   # 1) saat başı 30 TL ile hesapla

# 2) üyeyse ücreti yarıya indir

print("Ücret:", ucret, "TL")`, c: py`
saat = int(input("Kaç saat kaldı? "))
uye = input("Üye mi? (evet/hayır) ")

ucretli_saat = saat - 1
if ucretli_saat < 0:
    ucretli_saat = 0

ucret = ucretli_saat * 30

if uye == "evet":
    ucret = ucret / 2

print("Ücret:", ucret, "TL")`, test: [{ g: ['4', 'hayır'], ic: ['90'] }, { g: ['5', 'evet'], ic: [/\b60(\.0)?\b/] }, { g: ['1', 'hayır'], ic: [/: 0(\.0)?\b/] }], ipucu: ['ucretli_saat değişkeni ilk saati zaten çıkarıyor. Onu 30 ile çarp.', 'if uye == "evet": satırının altına, 4 boşluk içeriden ucret = ucret / 2 yaz.'] },
{ id: 'p-baraj', ad: 'Baraj alarmı', sure: 20, kitap: 'Kritik eşik', oz: 'Saatlik ölçümleri izler, su eşiği aşınca döngüyü durdurur.', adim: ['Ölçümler hazır bir listede duruyor.', 'Her saat seviyeyi ekrana yaz.', 'Seviye 50 metreyi aşınca “ALARM” yaz ve döngüden çık (break).', 'Alarmın kaçıncı saatte çaldığını yazdır.'],
 k: py`
olcumler = [38, 41, 45, 49, 53, 57]
saat = 0

for seviye in olcumler:
    saat = saat + 1
    print(saat, ". saat:", seviye, "m")
    # seviye 50'yi aşarsa ALARM yaz ve döngüyü bitir

print("Son kontrol edilen saat:", saat)`, c: py`
olcumler = [38, 41, 45, 49, 53, 57]
saat = 0

for seviye in olcumler:
    saat = saat + 1
    print(saat, ". saat:", seviye, "m")
    if seviye > 50:
        print("ALARM! Kapakları açın")
        break

print("Son kontrol edilen saat:", saat)`, test: [{ ic: ['alarm', 'saat: 5'], yok: ['57'] }], kod: [[/break/, 'Döngüyü durdurmak için break kullanmalısın.']], ipucu: ['if seviye > 50: satırı for döngüsünün içinde, yani 4 boşluk içeride olmalı.', 'if bloğunun içindeki satırlar 8 boşluk içeride olur. Önce print, sonra break.'] },
],
test: [
['Algoritmanın “bir yerde mutlaka bitmesi” hangi özelliğidir?', ['Kesinlik', 'Sonluluk', 'Etkinlik', 'Modülerlik'], 1],
['Akış şemasında karar vermek için hangi şekil kullanılır?', ['Oval', 'Dikdörtgen', 'Paralelkenar', 'Eşkenar dörtgen'], 3],
['Bir bilet otomatında “kartın okutulması” nedir?', ['Girdi', 'İşlem', 'Çıktı', 'Döngü'], 0],
['Kodu bilgisayara vermeden, kâğıt üzerinde adım adım denemeye ne denir?', ['Derleme', 'Elle çalıştırma', 'Commit', 'Yorumlama'], 1],
['50 >= 50 ifadesinin sonucu nedir?', ['True', 'False', '50', 'Hata'], 0],
['Bir döngünün sonsuza kadar dönmesinin en sık nedeni nedir?', ['Başlangıç değerinin 1 olması', 'Sayacın güncellenmemesi', 'Çıktı yazdırılması', 'Şeklin yanlış çizilmesi'], 1],
['README.md dosyasında aşağıdakilerden hangisinin yeri yoktur?', ['Projenin amacı', 'Çalıştırma adımları', 'Kullanıcı parolaları', 'Kaynakça'], 2],
['Büyük bir problemi küçük parçalara bölmek neye yarar?', ['Kodu gizlemeye', 'Her parçayı ayrı düşünüp denemeye', 'Girdi sayısını artırmaya', 'Bilgisayarı hızlandırmaya'], 1],
]});
