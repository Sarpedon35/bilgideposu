Birim({ no: 5, ad: 'Veri yönetimi', alt: 'Bilgiyi düzenle, sakla, paylaş', renk: 'portakal',
hedef: ['Sözlüklerle etiketli veri tutarsın', 'Dosyaya yazar, dosyadan okursun', 'JSON ve Git ile veriyi ve kodu güvenle saklarsın'],
dersler: [
{ id: 'sozluk', ad: 'Sözlükler', kitap: '5.1 – 5.1.2', sure: 14, b: [
 P`<p>Listede elemanı sıra numarasıyla bulursun. <b>Sözlükte</b> ise adıyla: telefon rehberinde “Anneannem” yazıp numarayı bulmak gibi. Her kayıt <b>anahtar: değer</b> çiftidir ve süslü parantez içinde durur.</p>`,
 K([
  ['Kedi kartı', py`
kedi = {"ad": "Zeytin", "yas": 3, "renk": "siyah", "uykucu": True}

print(kedi["ad"], kedi["yas"], "yaşında")
kedi["yas"] = 4               # güncelle
kedi["oyuncak"] = "yün yumak"   # yeni anahtar ekle
print(kedi)`],
  ['Olmayan anahtar', py`
menu = {"çorba": 40, "pilav": 55}
print(menu["baklava"])`, [], { hata: 1 }],
  ['Güvenli: get', py`
menu = {"çorba": 40, "pilav": 55}
print(menu.get("pilav"))
print(menu.get("baklava"))
print(menu.get("baklava", "Bugün yok"))`],
  ['Çevirmen', py`
sozluk = {"kedi": "cat", "kitap": "book", "yılan": "snake"}
kelime = input("Türkçe kelime: ").lower()
if kelime in sozluk:
    print(kelime, "->", sozluk[kelime])
else:
    yeni = input("Bilmiyorum. İngilizcesi ne? ")
    sozluk[kelime] = yeni
    print("Öğrendim! Artık", len(sozluk), "kelime biliyorum.")`, ['deniz', 'sea']]], 'Köşeli parantez olmayan anahtarda hata verir, get() ise sakin kalır.'),
 T(py`
stok = {"kalem": 5}
stok["silgi"] = 2
stok["kalem"] = 9
print(len(stok), stok["kalem"])`, ['3 9', '2 9', '2 5', '3 5'], 1, 'silgi yeni anahtar olarak eklendi. kalem zaten vardı, yalnızca değeri değişti. Toplam 2 anahtar.'),
 G({ id: 'g-oyuncu', m: 'Oyuncunun <code>can</code> değerini 80 yap ve <code>silah</code> yerine <code>esya</code> anahtarıyla <code>"harita"</code> ekle.', k: py`
oyuncu = {"ad": "Umay", "can": 100}

print(oyuncu["can"], oyuncu["esya"])`, c: py`
oyuncu = {"ad": "Umay", "can": 100}
oyuncu["can"] = 80
oyuncu["esya"] = "harita"
print(oyuncu["can"], oyuncu["esya"])`, test: [{ ic: ['80 harita'] }], ipucu: ['Güncellemek ve eklemek aynı yazılır: sozluk["anahtar"] = değer', 'oyuncu["esya"] = "harita"'] }),
]},
{ id: 'sozluk-gezme', ad: 'Sözlükte silmek ve gezinmek', kitap: '5.1.3 – 5.1.5', sure: 14, b: [
 P`<p><code>del</code> kaydı siler. <code>pop()</code> hem siler hem değeri sana verir. <code>clear()</code> hepsini boşaltır. Gezmek için <code>keys()</code>, <code>values()</code> ve ikisini birden veren <code>items()</code> kullanılır.</p>`,
 K([
  ['Yoklama', py`
sinif = {"Ada": True, "Bora": False, "Ceren": True}
for isim, geldi in sinif.items():
    if geldi:
        print(isim, "burada")
    else:
        print(isim, "yok yazıldı")`],
  ['Emanet dolabı', py`
dolap = {"A1": "top", "A2": "gitar", "A3": "kaykay"}
alinan = dolap.pop("A2")
print("Teslim edildi:", alinan)
del dolap["A1"]
print("Kalan:", dolap)
dolap.clear()
print("Dolap boş mu?", len(dolap) == 0)`],
  ['Oy sayımı', py`
oylar = ["piknik", "sinema", "piknik", "müze", "sinema", "piknik"]
sayim = {}
for oy in oylar:
    sayim[oy] = sayim.get(oy, 0) + 1

for secenek, adet in sayim.items():
    print(f"{secenek:<8} {'#' * adet} {adet}")`],
  ['İç içe veri', py`
takim = {
    "ad": "Kod Kurtları",
    "oyuncular": [
        {"isim": "Ece", "gol": 7},
        {"isim": "Kaan", "gol": 4},
        {"isim": "Lina", "gol": 9},
    ],
}
print(takim["oyuncular"][0]["isim"])
toplam = 0
for o in takim["oyuncular"]:
    toplam += o["gol"]
print(takim["ad"], "toplam gol:", toplam)`]], 'Oy sayımına “müze” için iki oy daha ekle. Çubuk uzuyor mu?'),
 IZ('oylar', py`
oylar = ["a", "b", "a"]
sayim = {}
for oy in oylar:
    sayim[oy] = sayim.get(oy, 0) + 1
print(sayim)`),
 T(py`
d = {"x": 1, "y": 2}
z = d.pop("x")
print(z, "x" in d)`, ['1 False', '1 True', 'x False', 'Hata verir'], 0, 'pop, değeri (1) geri verir ve anahtarı siler. Bu yüzden "x" artık sözlükte değildir.'),
 G({ id: 'g-pahali', m: 'Sözlüğü gez ve fiyatı <b>50 TL’den fazla</b> olan ürünleri <code>ad: fiyat</code> biçiminde yazdır.', k: py`
market = {"süt": 38, "peynir": 210, "ekmek": 15, "bal": 340, "yumurta": 95}
`, c: py`
market = {"süt": 38, "peynir": 210, "ekmek": 15, "bal": 340, "yumurta": 95}
for ad, fiyat in market.items():
    if fiyat > 50:
        print(f"{ad}: {fiyat}")`, test: [{ ic: ['peynir: 210', 'bal: 340', 'yumurta: 95'], yok: ['süt', 'ekmek'] }], kod: [[/for\s/, 'Sözlüğü for ile gezmelisin.']], ipucu: ['for ad, fiyat in market.items(): iki değeri birden verir.', 'İçeride if fiyat > 50: kontrolü ve f"{ad}: {fiyat}" çıktısı olsun.'] }),
]},
{ id: 'dosyaya-yaz', ad: 'Dosyaya yazmak', kitap: '5.2.1 – 5.2.3', sure: 14, b: [
 P`<p>Program kapanınca değişkenler silinir. Kalıcı olsun istiyorsan <b>dosyaya</b> yazarsın. <code>with open(…)</code> dosyayı açar, işin bitince kendiliğinden kapatır.</p>`,
 TB(['Kip', 'Ne yapar?', 'Dikkat'], [['"w"', 'Yazar', 'Eski içeriği siler!'], ['"a"', 'Sona ekler', 'Eskiler durur'], ['"r"', 'Okur', 'Dosya yoksa hata verir'], ['"x"', 'Yalnızca yeni dosya açar', 'Dosya varsa hata verir']]),
 K([
  ['Günlük', py`
with open("gunluk.txt", "w", encoding="utf-8") as dosya:
    dosya.write("Bugün ilk dosyamı yazdım.\n")
    dosya.write("Pito da izliyordu.\n")
print("Kaydedildi. Dosyalar bölümüne bak.")`],
  ['Üstüne ekle', py`
from datetime import datetime

with open("kayit.txt", "a", encoding="utf-8") as dosya:
    saat = datetime.now().strftime("%H:%M:%S")
    dosya.write(saat + " program çalıştı\n")

with open("kayit.txt", "r", encoding="utf-8") as dosya:
    print(dosya.read())`],
  ['Listeyi yaz', py`
kahramanlar = ["Nasreddin Hoca", "Keloğlan", "Karagöz"]
with open("kahramanlar.txt", "w", encoding="utf-8") as f:
    for sira, ad in enumerate(kahramanlar, 1):
        f.write(f"{sira}. {ad}\n")
print(len(kahramanlar), "satır yazıldı")`]], '“Üstüne ekle”yi üç kez çalıştır. Sonra "a" yerine "w" yaz ve farkı gör.'),
 N('Bu sitede dosyalar nerede?', 'Tarayıcının içindeki sanal bir diskte. Kod kutusunun altındaki <b>Dosyalar</b> bölümünde görürsün. Kendi bilgisayarında ise .py dosyanın yanında oluşur.'),
 P`<p><b>Göreceli yol</b> bulunduğun klasöre göre yazılır: <code>"veri/notlar.txt"</code>. <b>Mutlak yol</b> en baştan tarif eder: <code>r"C:\Projeler\veri\notlar.txt"</code>. Projeni başka bilgisayara taşıyacaksan göreceli yol kullan, çünkü orada senin klasörlerin yok. Baştaki <code>r</code>, ters eğik çizgilerin özel komut sanılmasını önler.</p>`,
 T(py`
with open("t.txt", "w") as f:
    f.write("bir")
with open("t.txt", "w") as f:
    f.write("iki")
with open("t.txt") as f:
    print(f.read())`, ['biriki', 'bir', 'iki', 'Hata verir'], 2, '"w" her açılışta eski içeriği siler. Geriye yalnızca son yazılan kalır.'),
 G({ id: 'g-alisveris', m: '<code>liste.txt</code> dosyasına üç ürünü <b>ayrı satırlara</b> yaz.', k: py`
urunler = ["süt", "yumurta", "ekmek"]
`, c: py`
urunler = ["süt", "yumurta", "ekmek"]
with open("liste.txt", "w", encoding="utf-8") as dosya:
    for urun in urunler:
        dosya.write(urun + "\n")`, test: [{ disk: { 'liste.txt': [/^süt\nyumurta\nekmek\s*$/] } }], ipucu: ['with open("liste.txt", "w", encoding="utf-8") as dosya: ile başla.', 'Satır sonu için "\\n" ekle: dosya.write(urun + "\\n")'] }),
]},
{ id: 'dosyadan-oku', ad: 'Dosyadan okumak', kitap: '5.2.4', sure: 12, b: [
 P`<p>Okumanın üç yolu var: <code>read()</code> hepsini tek metin olarak, <code>readline()</code> bir satır, <code>readlines()</code> satırları liste olarak verir. En rahatı dosyayı doğrudan <code>for</code> ile gezmektir. Her satırın sonunda görünmez bir <code>\n</code> bulunur; <code>strip()</code> onu temizler.</p>`,
 K([
  ['Satır satır', py`
with open("skorlar.txt", encoding="utf-8") as f:
    for satir in f:
        print("->", satir.strip())`, [], { dosyalar: { 'skorlar.txt': 'Ela 120\nTuna 95\nMira 143\nDeniz 88\n' } }],
  ['Rekoru bul', py`
rekor = 0
sahibi = ""
with open("skorlar.txt", encoding="utf-8") as f:
    for satir in f:
        isim, puan = satir.split()   # boşluktan ikiye ayır
        if int(puan) > rekor:
            rekor = int(puan)
            sahibi = isim
print("Rekor:", sahibi, rekor)`, [], { dosyalar: { 'skorlar.txt': 'Ela 120\nTuna 95\nMira 143\nDeniz 88\n' } }],
  ['Üç yöntem', py`
with open("siir.txt", encoding="utf-8") as f:
    print("readline:", f.readline().strip())
with open("siir.txt", encoding="utf-8") as f:
    print("readlines:", f.readlines())
with open("siir.txt", encoding="utf-8") as f:
    metin = f.read()
print("Harf ve işaret sayısı:", len(metin))`, [], { dosyalar: { 'siir.txt': 'Döngü döner, sayaç artar\nHata çıkar, sabır yeter\n' } }]], 'Dosyalar bölümünden skorlar.txt’yi değiştirip kendi adını rekora taşı.'),
 G({ id: 'g-ortalama', m: '<code>sicaklik.txt</code> dosyasında her satırda bir sayı var. Ortalamayı hesaplayıp yazdır.', dosyalar: { 'sicaklik.txt': '18\n21\n24\n17\n' }, k: py`
toplam = 0
adet = 0

print("Ortalama:", )`, c: py`
toplam = 0
adet = 0
with open("sicaklik.txt", encoding="utf-8") as f:
    for satir in f:
        toplam += float(satir)
        adet += 1
print("Ortalama:", toplam / adet)`, test: [{ dosya: { 'sicaklik.txt': '18\n21\n24\n17\n' }, ic: [/\b20(\.0)?\b/] }, { dosya: { 'sicaklik.txt': '10\n15\n' }, ic: ['12.5'] }], ipucu: ['with open("sicaklik.txt") as f: ve içinde for satir in f:', 'toplam += float(satir) ve adet += 1 yaz, sonunda toplam / adet.'] }),
]},
{ id: 'json', ad: 'JSON: verinin ortak dili', kitap: '5.3.1 ve 5.3.4', sure: 14, b: [
 P`<p><b>JSON</b>, uygulamaların veri alışverişinde kullandığı metin biçimidir. Python sözlüğüne çok benzer. <code>json.dump</code> dosyaya yazar, <code>json.load</code> dosyadan geri okur; liste ve sözlükler aynen geri gelir.</p>`,
 K([
  ['Oyunu kaydet', py`
import json

kayit = {"oyuncu": "Defne", "bolum": 4, "esyalar": ["anahtar", "fener"], "muzik": True}

with open("oyun.json", "w", encoding="utf-8") as f:
    json.dump(kayit, f, ensure_ascii=False, indent=2)

with open("oyun.json", encoding="utf-8") as f:
    print(f.read())`],
  ['Kaldığın yerden', py`
import json

with open("oyun.json", encoding="utf-8") as f:
    kayit = json.load(f)

kayit["bolum"] += 1
kayit["esyalar"].append("pusula")
print(kayit["oyuncu"], kayit["bolum"], ". bölümde")
print("Çanta:", ", ".join(kayit["esyalar"]))`, [], { dosyalar: { 'oyun.json': '{\n  "oyuncu": "Defne",\n  "bolum": 4,\n  "esyalar": ["anahtar", "fener"]\n}' } }],
  ['CSV’den JSON’a', py`
import json

# CSV: tablodan gelen, virgülle ayrılmış metin
csv = """ad,sehir,yas
Yağız,Van,15
Melis,Muğla,14"""

satirlar = csv.split("\n")
basliklar = satirlar[0].split(",")
kisiler = []
for satir in satirlar[1:]:
    kisiler.append(dict(zip(basliklar, satir.split(","))))

print(json.dumps(kisiler, ensure_ascii=False, indent=2))`]], 'ensure_ascii=False yazmazsan Türkçe harfler \\u015f gibi görünür. Silip dene.'),
 TB(['Python', 'JSON'], [['True / False', 'true / false'], ['None', 'null'], ['"metin" ya da \'metin\'', 'yalnızca "metin"'], ['{"a": 1}', '{"a": 1}'], ['[1, 2]', '[1, 2]']]),
 N('Yapay zekâ dönüştürdüyse say', 'Uzun bir tabloyu yapay zekâya JSON’a çevirttiğinde bazı satırlar sessizce kaybolabilir ya da sayılar değişebilir. Satır sayısını karşılaştır, birkaç kaydı tek tek kontrol et. Kişisel veri içeren tabloları ise hiç yükleme.'),
 T(py`
import json
metin = json.dumps({"a": True, "b": None})
print(metin)`, ['{"a": True, "b": None}', '{"a": true, "b": null}', "{'a': true}", 'Hata verir'], 1, 'JSON’da True yerine true, None yerine null yazılır.'),
 G({ id: 'g-json', m: 'Bir <code>film</code> sözlüğünü (<b>ad</b> ve <b>puan</b> anahtarları olsun) <code>film.json</code> dosyasına kaydet.', k: py`
import json
film = {}
`, c: py`
import json
film = {"ad": "Uzay Simidi", "puan": 9}
with open("film.json", "w", encoding="utf-8") as f:
    json.dump(film, f, ensure_ascii=False)`, test: [{ disk: { 'film.json': [/"ad":\s*"[^"]+"/, /"puan":\s*[\d.]+/] } }], ipucu: ['Önce sözlüğü doldur: {"ad": "…", "puan": 9}', 'with open("film.json", "w", encoding="utf-8") as f: altına json.dump(film, f, ensure_ascii=False)'] }),
]},
{ id: 'git', ad: 'Git: kodun zaman makinesi', kitap: '5.3.2 ve 5.3.3', sure: 12, b: [
 P`<p><code>odev_son.py</code>, <code>odev_son2.py</code>, <code>odev_gercekten_son.py</code>… Tanıdık geldi mi? <b>Git</b> her aşamanın fotoğrafını çeker, istediğin ana geri dönersin. Bu fotoğrafa <b>commit</b> denir. GitHub ise bu arşivin internetteki kopyasıdır.</p>`,
 S('Bir projeyi ilk kez GitHub’a gönderirken komutları sıraya diz.', ['git init', 'git add .', 'git commit -m "İlk sürüm"', 'git remote add origin <adres>', 'git push -u origin main'], 'Başlat, seç, fotoğrafla, adresi tanıt, gönder.'),
 TB(['Komut', 'Ne yapar?'], [['git status', 'Neler değişti, gösterir'], ['git add dosya.py', 'Fotoğrafa girecek dosyayı seçer'], ['git commit -m "mesaj"', 'Fotoğrafı çeker'], ['git log --oneline', 'Eski fotoğrafları listeler'], ['git pull / git push', 'Buluttan alır / buluta gönderir']]),
 B('Hangisi iyi bir commit mesajıdır?', ['İyi mesaj', 'Kötü mesaj'], [['Sepet toplamındaki kuruş hatasını düzelt', 0], ['asdasd', 1], ['değişiklikler', 1], ['JSON ile oyun kaydetmeyi ekle', 0], ['son hali bu sefer kesin', 1], ['README’ye kurulum adımlarını ekle', 0]]),
 P`<p>Her şey buluta gitmez. <code>.gitignore</code> dosyasına yazdığın adlar yok sayılır. Parolalar, kişisel veriler ve otomatik oluşan dosyalar buraya yazılır.</p>`,
 B('Depoya gitsin mi, .gitignore’a mı yazılsın?', ['Depoya gitsin', '.gitignore'], [['main.py', 0], ['parolalar.txt', 1], ['README.md', 0], ['__pycache__/', 1], ['ogrenci_telefonlari.json', 1], ['aletler.py', 0], ['.env', 1]]),
 N('Bir kez gönderdiysen sildim sayma', 'Parolayı yanlışlıkla gönderdiysen dosyayı silmek yetmez, eski commit’lerde durur. İlk iş parolayı değiştirmektir.'),
]},
],
projeler: [
{ id: 'p-rehber', ad: 'Acil durum rehberi', sure: 30, kitap: 'Sözlük ve menü', oz: 'Numara ekleyen, arayan ve silen küçük bir rehber.', adim: ['“ara” komutunda numarayı göster, yoksa “Kayıt yok” de.', '“ekle” komutunda ad ve numara al.', '“sil” komutunda kaydı güvenle sil.', '“çık” yazılınca bitir.'],
 k: py`
rehber = {"Acil": "112"}

while True:
    komut = input("ara / ekle / sil / çık: ").strip()
    if komut == "çık":
        break
    ad = input("Ad: ")
    # komuta göre işlem yap

print(len(rehber), "kayıt var")`, c: py`
rehber = {"Acil": "112"}

while True:
    komut = input("ara / ekle / sil / çık: ").strip()
    if komut == "çık":
        break
    ad = input("Ad: ")
    if komut == "ara":
        print(rehber.get(ad, "Kayıt yok"))
    elif komut == "ekle":
        rehber[ad] = input("Numara: ")
        print("Eklendi")
    elif komut == "sil":
        if ad in rehber:
            rehber.pop(ad)
            print("Silindi")
        else:
            print("Kayıt yok")

print(len(rehber), "kayıt var")`, test: [{ g: ['ara', 'Acil', 'çık'], ic: ['112', '1 kayıt'] }, { g: ['ekle', 'Okul', '4440', 'ara', 'Okul', 'çık'], ic: ['4440', '2 kayıt'] }, { g: ['sil', 'Dayım', 'ara', 'Dayım', 'sil', 'Acil', 'çık'], ic: ['kayıt yok', '0 kayıt'] }], ipucu: ['rehber.get(ad, "Kayıt yok") hatasız arama yapar.', 'Silmeden önce if ad in rehber: diye sor.'] },
{ id: 'p-okuma', ad: 'Kitap takip defteri', sure: 30, kitap: 'JSON ve dosya', oz: 'Okuduğun sayfaları kaydeder, program kapansa da unutmaz.', adim: ['<code>defter.json</code> dosyasını oku.', 'Kitap adı ve okunan sayfayı sor, var olan kayda ekle.', 'Sözlüğü dosyaya geri yaz.', 'Tüm kitapları ve sayfaları listele.'], dosyalar: { 'defter.json': '{"Küçük Prens": 30}' },
 k: py`
import json

with open("defter.json", encoding="utf-8") as f:
    defter = json.load(f)

kitap = input("Kitap: ")
sayfa = int(input("Kaç sayfa okudun? "))

# 1) sayfayı kitabın kaydına ekle
# 2) defteri dosyaya geri yaz
# 3) hepsini listele`, c: py`
import json

with open("defter.json", encoding="utf-8") as f:
    defter = json.load(f)

kitap = input("Kitap: ")
sayfa = int(input("Kaç sayfa okudun? "))

defter[kitap] = defter.get(kitap, 0) + sayfa

with open("defter.json", "w", encoding="utf-8") as f:
    json.dump(defter, f, ensure_ascii=False)

for ad, toplam in defter.items():
    print(ad, toplam)`, test: [{ dosya: { 'defter.json': '{"Küçük Prens": 30}' }, g: ['Küçük Prens', '12'], ic: ['42'], disk: { 'defter.json': [/42/] } }, { dosya: { 'defter.json': '{"Küçük Prens": 30}' }, g: ['Momo', '25'], ic: ['30', '25'], disk: { 'defter.json': [/Momo/] } }], ipucu: ['Kitap yeni olabilir: defter[kitap] = defter.get(kitap, 0) + sayfa', 'Geri yazmak için dosyayı "w" ile aç ve json.dump kullan.'] },
],
test: [
['Sözlükte bir değere neyle ulaşılır?', ['Sıra numarasıyla', 'Anahtarla', 'Yalnızca döngüyle', 'Türüyle'], 1],
['Anahtar yoksa hata vermeden None döndüren hangisidir?', ['d["x"]', 'd.get("x")', 'd.pop("x")', 'del d["x"]'], 1],
['Dosyanın sonuna ekleme yapan kip hangisidir?', ['"r"', '"w"', '"a"', '"x"'], 2],
['with open(...) kullanmanın yararı nedir?', ['Dosyayı şifreler', 'Dosyayı kendiliğinden kapatır', 'Dosyayı siler', 'Dosyayı JSON yapar'], 1],
['Hem anahtarı hem değeri gezmek için ne kullanılır?', ['keys()', 'values()', 'items()', 'len()'], 2],
['Python’daki None, JSON’da nasıl yazılır?', ['none', 'null', '0', '""'], 1],
['git commit ne yapar?', ['Dosyaları siler', 'Kodu çalıştırır', 'O anki durumu kaydeder', 'Projeyi internete açar'], 2],
['Hangisi .gitignore dosyasına yazılmalıdır?', ['main.py', 'README.md', 'parolalar.txt', 'oyun.py'], 2],
['readlines() ne döndürür?', ['Tek metin', 'Satırların listesi', 'Yalnızca ilk satır', 'Satır sayısı'], 1],
]});
