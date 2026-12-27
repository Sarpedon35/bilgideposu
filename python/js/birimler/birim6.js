Birim({ no: 6, ad: 'Dayanıklılık, etik ve sunum', alt: 'Çökmeyen, güvenilir, paylaşılabilir kod', renk: 'mor',
hedef: ['Hataları yakalar, traceback okursun', 'Kişisel verileri korur, yapay zekâyı dürüstçe kullanırsın', 'Projeni README ve sürümle dünyaya sunarsın'],
dersler: [
{ id: 'hata-turleri', ad: 'Hatalar neden olur?', kitap: '6.1 ve 6.1.2', sure: 14, b: [
 P`<p>Herkes hata yapar, deneyimli olanlar mesajı <b>okur</b>. İki büyük aile var:</p><ul><li><b>Söz dizimi hatası:</b> Yazım kuralı bozuktur, program hiç başlamaz.</li><li><b>Çalışma zamanı hatası:</b> Kod başlar, bir yerde takılır ve durur.</li></ul><p>Python’un hata raporuna <b>traceback</b> denir. Aşağıdan yukarı okunur: en alt satırda hatanın türü ve nedeni, üstünde satır numarası vardır.</p>`,
 { t: 'traceback' },
 K([
  ['ValueError', py`
yas = int("on beş")
print(yas)`, [], { hata: 1 }],
  ['ZeroDivisionError', py`
toplam = 480
kisi = 0
print("Kişi başı:", toplam / kisi)`, [], { hata: 1 }],
  ['IndexError', py`
raf = ["roman", "dergi", "atlas"]
print(raf[3])`, [], { hata: 1 }],
  ['TypeError', py`
adet = 3
print("Adet: " + adet)`, [], { hata: 1 }],
  ['SyntaxError', py`
print("Bu satır bile çalışmaz")
print("Parantezi unuttum"`, [], { hata: 1 }]], 'Her birini çalıştır, mesajı oku ve düzelt. Beşi de birer satırlık iş.'),
 B('Hangi durum hangi hatayı verir?', ['NameError', 'KeyError', 'TypeError', 'FileNotFoundError'], [['Tanımlanmamış değişken kullanmak', 0], ['Sözlükte olmayan anahtarı istemek', 1], ['Metin ile sayıyı toplamak', 2], ['Var olmayan dosyayı okumak', 3], ['print yerine prnt yazmak', 0], ['len(5) yazmak', 2]]),
 N('İlk “bug”', '1947’de Harvard Mark II bilgisayarı arızalandı. Mühendisler rölelerin arasında bir güve buldular ve deftere “gerçek bir böcek bulunan ilk vaka” diye yapıştırdılar. 1996’da ise Ariane 5 roketi, büyük bir sayının küçük bir kutuya sığmaması yüzünden kalkıştan yaklaşık 40 saniye sonra yok oldu.'),
 G({ id: 'g-tamir', m: 'Bu kodda <b>üç hata</b> var. Çalıştır, mesajı oku, düzelt, yeniden çalıştır. Çıktı <code>Toplam: 60</code> olmalı.', k: py`
sayilar = [10, 20, 30]
toplam = 0
for i in range(4)
    toplam += sayilar[i]
print("Toplam: " + toplam)`, c: py`
sayilar = [10, 20, 30]
toplam = 0
for i in range(3):
    toplam += sayilar[i]
print("Toplam:", toplam)`, test: [{ ic: [/toplam:\s*60/i] }], kod: [[/for\s/, 'Döngüyü koru, yalnızca hataları düzelt.']], ipucu: ['İlk hata iki nokta üst üste. Sonra listenin kaç elemanı olduğuna bak.', 'Son hata metin ile sayıyı toplamak. + yerine virgül kullan.'] }),
]},
{ id: 'try-except', ad: 'try, except, finally', kitap: '6.1.1', sure: 14, b: [
 P`<p>Trapezcinin altındaki ağ gibi düşün. Riskli işi <code>try</code> içine koyarsın. Düşerse <code>except</code> tutar, program yere çakılmaz. <code>finally</code> ise her durumda çalışır.</p>`,
 K([
  ['Güvenli sayı', py`
while True:
    try:
        yas = int(input("Yaşın: "))
        break
    except ValueError:
        print("Lütfen rakamla yaz.")
print("Teşekkürler,", yas, "kaydedildi.")`, ['on beş', '15']],
  ['Birden çok ağ', py`
kartlar = ["ejderha", "şövalye", "büyücü"]
try:
    sira = int(input("Kaçıncı kart? (0-2) "))
    print("Kartın:", kartlar[sira])
except ValueError:
    print("Sayı girmelisin.")
except IndexError:
    print("O kadar kart yok.")
finally:
    print("Tur bitti.")`, ['7']],
  ['Mesajı yakala', py`
try:
    print(10 / 0)
except ZeroDivisionError as hata:
    print("Yakalandı:", hata)
print("Program yoluna devam ediyor.")`],
  ['Dosya yoksa', py`
try:
    with open("rekor.txt", encoding="utf-8") as f:
        rekor = int(f.read())
except FileNotFoundError:
    rekor = 0
    print("İlk kez oynuyorsun, rekor yok.")
print("Rekor:", rekor)`]], 'Boş bir except her hatayı yutar, asıl sorunu gizler. Hangi hatayı beklediğini hep yaz.'),
 T(py`
try:
    print("A")
    x = int("elma")
    print("B")
except ValueError:
    print("C")
finally:
    print("D")`, ['A B C D', 'A C D', 'C D', 'A C'], 1, 'A yazıldı, int("elma") hata verdi, B atlandı. except C’yi, finally de D’yi yazdı.'),
 G({ id: 'g-bol', m: 'Sıfıra bölünürse çökmek yerine <code>Sıfıra bölünmez</code> yazsın.', k: py`
a = int(input("Bölünen: "))
b = int(input("Bölen: "))
print("Sonuç:", a / b)`, c: py`
a = int(input("Bölünen: "))
b = int(input("Bölen: "))
try:
    print("Sonuç:", a / b)
except ZeroDivisionError:
    print("Sıfıra bölünmez")`, test: [{ g: ['8', '0'], ic: ['sıfıra bölünmez'] }, { g: ['9', '2'], ic: ['4.5'], yok: ['bölünmez'] }], kod: [[/try\s*:/, 'Bu görevde try / except kullan.'], [/except\s+\w+/, 'except yanına hata türünü yaz.']], ipucu: ['Riskli satır bölmenin yapıldığı satırdır, onu try içine al.', 'except ZeroDivisionError: altına print yaz.'] }),
]},
{ id: 'kvkk', ad: 'Kişisel veri ve güvenlik', kitap: '6.2.1 ve 6.2.3', sure: 14, b: [
 P`<p>Bir kişiyi tanıtan ya da tanınmasını sağlayan her bilgi <b>kişisel veridir</b>: ad, telefon, fotoğraf, konum… Türkiye’de bunu 6698 sayılı <b>Kişisel Verilerin Korunması Kanunu (KVKK)</b> korur. İyi bir yazılımcı iki soru sorar: Bu bilgiye gerçekten ihtiyacım var mı? Kişinin haberi ve gerekiyorsa açık rızası var mı?</p>`,
 B('Okul maçı için takım kayıt uygulaması yapıyorsun. Hangi bilgiyi istemelisin?', ['İste', 'İsteme'], [['Oyuncunun adı', 0], ['T.C. kimlik numarası', 1], ['Forma numarası', 0], ['Anne kızlık soyadı', 1], ['Sınıfı', 0], ['Ev adresi', 1], ['Dini', 1]]),
 N('Veri minimizasyonu', 'İhtiyacın kadarını topla, işi bitince sil. Toplamadığın veri çalınamaz.'),
 K([
  ['Maskele', py`
def telefon_gizle(no):
    return no[:4] + " *** ** " + no[-2:]

def eposta_gizle(adres):
    ad, alan = adres.split("@")
    return ad[0] + "*" * (len(ad) - 1) + "@" + alan

print(telefon_gizle("05001234567"))
print(eposta_gizle("ornek.ogrenci@example.com"))`],
  ['Girdiyi temizle', py`
IZINLI = "abcçdefgğhıijklmnoöprsştuüvyz "

def temizle(metin):
    metin = metin.strip().lower()
    sonuc = ""
    for harf in metin:
        if harf in IZINLI:
            sonuc += harf
    return sonuc[:20]        # çok uzun girdiyi kes

print(temizle("  Selin<script>42  "))
print(temizle("deniz!!! yıldızı???"))`],
  ['Parola gücü', py`
def guc(parola):
    puan = 0
    if len(parola) >= 12:
        puan += 2
    elif len(parola) >= 8:
        puan += 1
    if any(k.isdigit() for k in parola):
        puan += 1
    if any(not k.isalnum() for k in parola):
        puan += 1
    if parola.lower() in ["12345678", "password", "sifre123"]:
        puan = 0
    return ["çok zayıf", "zayıf", "orta", "iyi", "çok iyi"][puan]

for p in ["12345678", "mavikedi", "Mavi-Kedi-7-Uyur"]:
    print(p, "->", guc(p))`]], 'Gerçek parolanı hiçbir örnek programa yazma. Gerçek sistemler parolayı saklamaz, onun geri döndürülemeyen özetini (hash) saklar.'),
 G({ id: 'g-maske', m: 'Öğrenci numarasının yalnızca <b>son 2 hanesi</b> görünsün, gerisi <code>*</code> olsun. 48217 → <code>***17</code>', k: py`
def maskele(numara):
    return numara

print(maskele("48217"))
print(maskele("903"))`, c: py`
def maskele(numara):
    return "*" * (len(numara) - 2) + numara[-2:]

print(maskele("48217"))
print(maskele("903"))`, test: [{ ic: ['***17', '*03'], yok: ['48217', '903'] }], ipucu: ['numara[-2:] son iki karakteri verir.', 'Başına "*" * (len(numara) - 2) ekle.'] }),
]},
{ id: 'yz-etigi', ad: 'Yapay zekâyı dürüstçe kullan', kitap: '6.2.2', sure: 10, b: [
 P`<p>Yapay zekâ iyi bir çalışma arkadaşıdır, ama sorumluluğu üstlenmez. Teslim ettiğin kodun hesabını sen verirsin. Dört ilke:</p><ul><li><b>Şeffaflık:</b> Kullandıysan söyle.</li><li><b>Doğrulama:</b> Çalıştır, sınır değerlerle dene.</li><li><b>Adalet:</b> Ön yargılı sonuçları fark et.</li><li><b>Emek:</b> Başkasının koduna ve lisansına saygı göster.</li></ul>`,
 B('Bu davranış sorumlu mu, sorunlu mu?', ['Sorumlu', 'Sorunlu'], [['README’ye “hata ayıklarken yapay zekâdan yardım aldım” yazmak', 0], ['Arkadaşlarının adres listesini yapay zekâya yüklemek', 1], ['Üretilen kodu satır satır açıklamasını istemek', 0], ['Anlamadığın kodu olduğu gibi teslim etmek', 1], ['Verilen kaynağın gerçekten var olduğunu kontrol etmek', 0], ['İnternetten aldığın kodu kendin yazmış gibi göstermek', 1]]),
 K([
  ['Ön yargılı kural', py`
# "Geçmişte başvuranların çoğu erkekti" verisinden üretilmiş kural
def robotik_kulubu(aday):
    puan = aday["matematik"]
    if aday["cinsiyet"] == "erkek":
        puan += 20            # adil mi?
    return puan >= 80

print(robotik_kulubu({"matematik": 75, "cinsiyet": "kadın"}))
print(robotik_kulubu({"matematik": 65, "cinsiyet": "erkek"}))`],
  ['Adil kural', py`
def robotik_kulubu(aday):
    return aday["matematik"] >= 70 or aday["proje_var"]

print(robotik_kulubu({"matematik": 75, "proje_var": False}))
print(robotik_kulubu({"matematik": 60, "proje_var": True}))`]], 'Bilgisayar tarafsız görünür, ama kuralı ve veriyi insanlar verir.'),
 { t: 'liste', b: 'Yapay zekâya iyi soru sormak', o: ['Amacını yaz: “9. sınıf düzeyinde bir ortalama programı”', 'Sınır koy: “fonksiyon ve try/except kullan, dış kütüphane kullanma”', 'Açıklama iste: “her adımı neden yaptığını anlat”', 'Kişisel bilgi yazma', 'Sonucu kendin dene'] },
]},
{ id: 'portfolyo', ad: 'Projeni sun: portfolyo ve sürüm', kitap: '6.3', sure: 12, b: [
 P`<p>Bitirdiğin projeler senin <b>dijital portfolyondur</b>. İyi bir README, projeyi çalıştırmadan anlatır. Şablonu kendine göre doldur, sağda sonucunu gör.</p>`,
 { t: 'markdown', k: '# Kantin Sepeti\n\nTeneffüste kuyrukta beklemeden toplam tutarı hesaplayan küçük bir Python programı.\n\n## Nasıl çalışır?\n1. `python main.py` yaz\n2. Menüden seçim yap\n\n## Özellikler\n- Ürün ekleme ve listeleme\n- Hatalı girişte çökmez\n- Veriler **JSON** olarak saklanır\n\n## Neler öğrendim?\nEn çok `try / except` kısmında zorlandım.\n\n## Etik not\nKişisel veri toplamaz. Hata ayıklarken yapay zekâdan yardım aldım, kodun tamamını kendim denetledim.\n\n## Lisans\nMIT' },
 P`<p>Proje hazır olunca bir <b>sürüm (release)</b> yayımlarsın. Numaranın üç parçası vardır: <b>büyük.küçük.yama</b>. Örneğin 1.4.2’de hata düzeltirsen 1.4.3, yeni özellik eklersen 1.5.0, eskiyle uyumsuz büyük değişiklikte 2.0.0 olur.</p>`,
 B('Proje şu an v1.4.2. Sıradaki sürüm hangisi?', ['v1.4.3', 'v1.5.0', 'v2.0.0'], [['Yazım hatası düzeltildi', 0], ['Karanlık tema eklendi', 1], ['Kayıt dosyası biçimi değişti, eskiler açılmıyor', 2], ['Sıfıra bölme hatası giderildi', 0], ['Çoklu oyuncu seçeneği eklendi', 1]]),
 K([['Karşılama ekranı', py`
AD = "Kantin Sepeti"
SURUM = "1.0.0"
YAZAR = "Adın Soyadın"

def karsila():
    satirlar = [f"{AD} v{SURUM}", f"Hazırlayan: {YAZAR}"]
    en = max(len(s) for s in satirlar) + 4
    print("+" + "-" * en + "+")
    for s in satirlar:
        print("|" + s.center(en) + "|")
    print("+" + "-" * en + "+")

karsila()`]], 'Bu ekranı kendi projene uyarla.'),
 { t: 'liste', b: 'Yayımlamadan önce son kontrol', o: ['Program boş ve hatalı girdilerle de çalışıyor', 'README amaç, kurulum ve kaynakça içeriyor', 'Parola ve kişisel veri yok, .gitignore hazır', 'Yapay zekâ ve alıntılar belirtildi', 'Sürüm numarası verildi'] },
]},
],
projeler: [
{ id: 'p-hesap', ad: 'Çökmeyen hesap makinesi', sure: 30, kitap: 'try / except ve fonksiyon', oz: 'Ne yazarsan yaz kapanmayan bir hesap makinesi.', adim: ['<code>hesapla(a, islem, b)</code> dört işlemi yapsın.', 'Harf girilirse “Sayı girmelisin”, sıfıra bölünürse “Sıfıra bölünmez” yazsın.', 'Bilinmeyen işlemde “Bilinmeyen işlem” yazsın.', 'q yazılınca kapansın.'],
 k: py`
def hesapla(a, islem, b):
    if islem == "+":
        return a + b
    # diğer işlemler
    return "Bilinmeyen işlem"

while True:
    ilk = input("1. sayı (çıkmak için q): ")
    if ilk == "q":
        break
    islem = input("İşlem (+ - * /): ")
    ikinci = input("2. sayı: ")
    print("=", hesapla(float(ilk), islem, float(ikinci)))

print("Görüşürüz!")`, c: py`
def hesapla(a, islem, b):
    if islem == "+":
        return a + b
    if islem == "-":
        return a - b
    if islem == "*":
        return a * b
    if islem == "/":
        return a / b
    return "Bilinmeyen işlem"

while True:
    ilk = input("1. sayı (çıkmak için q): ")
    if ilk == "q":
        break
    islem = input("İşlem (+ - * /): ")
    ikinci = input("2. sayı: ")
    try:
        print("=", hesapla(float(ilk), islem, float(ikinci)))
    except ValueError:
        print("Sayı girmelisin")
    except ZeroDivisionError:
        print("Sıfıra bölünmez")

print("Görüşürüz!")`, test: [{ g: ['6', '*', '7', '9', '-', '4', 'q'], ic: ['42', '5', 'görüşürüz'] }, { g: ['elma', '+', '2', '5', '/', '0', '8', '/', '2', 'q'], ic: ['sayı girmelisin', 'sıfıra bölünmez', '4.0'] }, { g: ['1', '?', '2', 'q'], ic: ['bilinmeyen işlem'] }], ipucu: ['Riskli satır print("=", …) satırıdır. Onu try içine al.', 'İki ayrı except yaz: ValueError ve ZeroDivisionError.'] },
{ id: 'p-bitirme', ad: 'Bitirme projesi: Görev defteri', sure: 45, kitap: 'Bütün birimler', oz: 'Fonksiyon, liste, sözlük, dosya ve hata yakalamayı bir araya getirir.', adim: ['<code>yukle()</code>: gorevler.json varsa oku, yoksa boş liste döndür.', '<code>kaydet(liste)</code>: listeyi JSON olarak yaz.', 'Menü: ekle, bitir, listele, çık.', 'Biten görevin yanında [x], bekleyende [ ] görünsün.', 'Çalışınca bilgisayarına aktar, README yaz ve v1.0.0 olarak yayımla.'],
 k: py`
import json

def yukle():
    """Kayıtlı görevleri döndürür, dosya yoksa boş liste."""
    return []

def kaydet(gorevler):
    """Görevleri dosyaya yazar."""
    pass

def listele(gorevler):
    for sira, g in enumerate(gorevler):
        print(sira, g["ad"])

gorevler = yukle()
while True:
    komut = input("ekle / bitir / listele / çık: ")
    if komut == "ekle":
        gorevler.append({"ad": input("Görev: "), "bitti": False})
        kaydet(gorevler)
    elif komut == "listele":
        listele(gorevler)
    elif komut == "çık":
        break`, c: py`
import json

def yukle():
    """Kayıtlı görevleri döndürür, dosya yoksa boş liste."""
    try:
        with open("gorevler.json", encoding="utf-8") as f:
            return json.load(f)
    except FileNotFoundError:
        return []

def kaydet(gorevler):
    """Görevleri dosyaya yazar."""
    with open("gorevler.json", "w", encoding="utf-8") as f:
        json.dump(gorevler, f, ensure_ascii=False, indent=2)

def listele(gorevler):
    for sira, g in enumerate(gorevler):
        isaret = "[x]" if g["bitti"] else "[ ]"
        print(sira, isaret, g["ad"])

gorevler = yukle()
while True:
    komut = input("ekle / bitir / listele / çık: ")
    if komut == "ekle":
        gorevler.append({"ad": input("Görev: "), "bitti": False})
        kaydet(gorevler)
    elif komut == "bitir":
        try:
            gorevler[int(input("Kaç numara? "))]["bitti"] = True
            kaydet(gorevler)
        except (ValueError, IndexError):
            print("Böyle bir görev yok")
    elif komut == "listele":
        listele(gorevler)
    elif komut == "çık":
        break`, test: [{ g: ['ekle', 'Ödev', 'ekle', 'Spor', 'bitir', '0', 'listele', 'çık'], ic: ['[x] Ödev', '[ ] Spor'], disk: { 'gorevler.json': [/Ödev/] } }, { g: ['listele', 'bitir', '9', 'çık'], dosya: { 'gorevler.json': '[{"ad": "Eski görev", "bitti": false}]' }, ic: ['Eski görev'] }], ipucu: ['yukle() içinde try / except FileNotFoundError kullan.', 'bitir komutunda int() ValueError, olmayan sıra IndexError verir. İkisini birden yakala: except (ValueError, IndexError):', 'isaret = "[x]" if g["bitti"] else "[ ]"'] },
],
test: [
['Eksik parantez hangi hatadır?', ['Mantık hatası', 'SyntaxError', 'ValueError', 'KeyError'], 1],
['Traceback okurken önce nereye bakılır?', ['En üst satıra', 'En alt satıra', 'Ortadaki satıra', 'Dosya adına'], 1],
['finally bloğu ne zaman çalışır?', ['Yalnızca hata olursa', 'Yalnızca hata olmazsa', 'Her durumda', 'Hiçbir zaman'], 2],
['int("yedi") hangi hatayı verir?', ['TypeError', 'ValueError', 'NameError', 'IndexError'], 1],
['Veri minimizasyonu ne demektir?', ['Dosyayı sıkıştırmak', 'Yalnızca gereken veriyi toplamak', 'Veriyi küçük harfe çevirmek', 'Veriyi buluta taşımak'], 1],
['Yapay zekânın önerdiği kod çalışıyorsa ne yapmalısın?', ['Doğrudan teslim etmelisin', 'Okumalı, sınır değerlerle denemeli ve belirtmelisin', 'Hiç kullanmamalısın', 'Yorumlarını silmelisin'], 1],
['v2.3.1’de yalnızca bir hata düzeltildi. Yeni sürüm hangisidir?', ['v3.0.0', 'v2.4.0', 'v2.3.2', 'v2.3.1'], 2],
['Boş except: kullanmak neden sakıncalıdır?', ['Yavaş çalışır', 'Asıl hatayı gizler', 'Python’da yasaktır', 'Dosyayı siler'], 1],
['Parolalar nasıl saklanmalıdır?', ['Düz metin olarak', 'README içinde', 'Özet (hash) olarak', 'Dosya adında'], 2],
]});
