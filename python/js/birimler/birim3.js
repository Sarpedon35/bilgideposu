Birim({ no: 3, ad: 'Karar ve döngüler', alt: 'Programın düşünmeye başlıyor', renk: 'kobalt',
hedef: ['if, elif ve else ile programına karar verdirirsin', 'for ve while döngüleriyle işleri tekrarlatırsın', 'Listelerle çalışır, kaplumbağayla desen çizersin'],
dersler: [
{ id: 'if-else', ad: 'Eğer… değilse…', kitap: '3.1.1 – 3.1.3', sure: 12, b: [
 P`<p>Buraya kadar programın her satırı sırayla çalıştı. <code>if</code> ile yol ayrımı gelir: koşul doğruysa bir yola, değilse <code>else</code> yoluna girilir.</p><p>Python’da hangi satırın hangi karara ait olduğunu <b>girinti</b> belirler. İki nokta üst üsteden sonra alt satıra 4 boşluk içeriden başlarsın. Editör bunu senin için yapar.</p>`,
 K([
  ['Şarj', py`
sarj = int(input("Şarj yüzdesi: "))

if sarj < 20:
    print("Pil azaldı, güç tasarrufu açıldı.")
else:
    print("Her şey yolunda.")

print("Bu satır her durumda çalışır.")`, ['14']],
  ['Kargo', py`
sepet = 640
BEDAVA_KARGO = 500

if sepet >= BEDAVA_KARGO:
    kargo = 0
    print("Kargo bizden!")
else:
    kargo = 60
    print(BEDAVA_KARGO - sepet, "TL daha eklersen kargo bedava.")

print("Ödenecek:", sepet + kargo, "TL")`],
  ['Tek mi çift mi', py`
sayi = int(input("Aklından bir sayı tut ve yaz: "))
if sayi % 2 == 0:
    print(sayi, "çift")
else:
    print(sayi, "tek")`, ['27']],
  ['Girinti hatası', py`
puan = 80
if puan > 50:
print("Geçtin")`, [], { hata: 1 }]], '“Girinti hatası”nı çalıştır, mesajı oku, sonra print satırının başına 4 boşluk koyarak düzelt.'),
 IZ('sarj', py`
sarj = 14
if sarj < 20:
    mesaj = "Pil azaldı"
else:
    mesaj = "Yolunda"
print(mesaj)`),
 T(py`
hava = "yağmurlu"
if hava == "güneşli":
    print("Şapka")
print("Çanta")`, ['Şapka ve Çanta', 'Yalnızca Şapka', 'Yalnızca Çanta', 'Hiçbir şey'], 2, 'Koşul yanlış, içerideki satır atlanır. print("Çanta") girintisiz olduğu için her zaman çalışır.'),
 G({ id: 'g-roller', m: 'Lunapark treni: boyu <b>140 cm ve üstü</b> olanlara <code>Binebilirsin</code>, diğerlerine <code>Biraz daha uzamalısın</code> yaz.', k: py`
boy = int(input("Boyun kaç cm? "))
`, c: py`
boy = int(input("Boyun kaç cm? "))
if boy >= 140:
    print("Binebilirsin")
else:
    print("Biraz daha uzamalısın")`, test: [{ g: ['155'], ic: ['binebilirsin'], yok: ['uzamalısın'] }, { g: ['120'], ic: ['uzamalısın'], yok: ['binebilirsin'] }, { g: ['140'], ic: ['binebilirsin'] }], ipucu: ['“140 ve üstü” derken 140 da dâhil. Hangi işaret bunu sağlar?', 'if boy >= 140: yaz, alt satırda 4 boşluk içeriden print kullan. else: satırı if ile aynı hizada olur.'] }),
]},
{ id: 'elif', ad: 'İkiden çok seçenek: elif', kitap: '3.1.4 – 3.1.7', sure: 14, b: [
 P`<p>Seçenek ikiden fazlaysa araya <code>elif</code> eklersin. Python yukarıdan aşağıya bakar ve <b>ilk doğru koşulda durur</b>. Bu yüzden sıra önemlidir: en zor koşulu en üste yaz.</p>`,
 K([
  ['Rozet', py`
xp = int(input("Kaç XP topladın? "))

if xp >= 1000:
    print("Altın lig")
elif xp >= 500:
    print("Gümüş lig")
elif xp >= 100:
    print("Bronz lig")
else:
    print("Çaylak")`, ['620']],
  ['Yanlış sıra', py`
xp = 1500
if xp >= 100:
    print("Bronz lig")
elif xp >= 500:
    print("Gümüş lig")     # buraya hiç ulaşılamaz
elif xp >= 1000:
    print("Altın lig")     # buraya da`],
  ['Hava ve kıyafet', py`
derece = 9
yagmur = True

if derece < 15 and yagmur:
    print("Mont ve şemsiye")
elif derece < 15:
    print("Mont yeter")
elif yagmur:
    print("Yalnızca şemsiye")
else:
    print("Tişört havası")`],
  ['Büyük küçük harf', py`
cevap = input("Devam edelim mi? (evet/hayır) ")
# strip kenardaki boşlukları siler, lower küçük harfe çevirir
if cevap.strip().lower() == "evet":
    print("Harika, sıradaki tur!")
else:
    print("Görüşürüz.")`, ['  EVET ']]], '“Yanlış sıra”da 1500 XP’li oyuncu neden bronz ligde kaldı? Koşulları ters çevirip düzelt.'),
 P`<p>Bir kararın içine başka bir karar koyabilirsin. Dıştaki doğru değilse içtekine hiç bakılmaz.</p>`,
 K([['Konser kapısı', py`
bilet = input("Biletin var mı? ").lower()
if bilet == "evet":
    yas = int(input("Yaşın? "))
    if yas >= 18:
        print("Buyur, ön saha.")
    else:
        print("Buyur, aile tribünü.")
else:
    print("Gişe hemen sağda.")`, ['evet', '15']]]),
 T(py`
n = 15
if n % 3 == 0:
    print("Fış")
elif n % 5 == 0:
    print("Kıyak")
else:
    print(n)`, ['Fış', 'Kıyak', 'Fış ve Kıyak', '15'], 0, '15 ikisine de bölünür ama Python ilk doğru koşulda durur. İkisini de istiyorsan önce n % 15 == 0 kontrolü gerekir.'),
 G({ id: 'g-deprem', m: 'Deprem büyüklüğünü soran program: 6 ve üstü <code>Şiddetli</code>, 4 ve üstü <code>Orta</code>, altı <code>Hafif</code> yazsın.', k: py`
buyukluk = float(input("Büyüklük: "))
`, c: py`
buyukluk = float(input("Büyüklük: "))
if buyukluk >= 6:
    print("Şiddetli")
elif buyukluk >= 4:
    print("Orta")
else:
    print("Hafif")`, test: [{ g: ['6.8'], ic: ['şiddetli'], yok: ['orta'] }, { g: ['4.0'], ic: ['orta'] }, { g: ['2.9'], ic: ['hafif'] }, { g: ['6'], ic: ['şiddetli'] }], ipucu: ['En büyük eşiği en üste koy.', 'if … >= 6:, elif … >= 4:, else: sırasını kullan.'] }),
]},
{ id: 'for', ad: 'for ve range', kitap: '3.2.1 ve 3.2.2', sure: 14, b: [
 P`<p>Kaç kez tekrar edeceğini biliyorsan <code>for</code> tam sana göre. <code>range(5)</code> sana 0, 1, 2, 3, 4 sayılarını verir. <b>Bitiş sayısı dâhil değildir.</b></p>`,
 TB(['Yazdığın', 'Ürettiği sayılar'], [['range(4)', '0 1 2 3'], ['range(2, 6)', '2 3 4 5'], ['range(0, 20, 5)', '0 5 10 15'], ['range(3, 0, -1)', '3 2 1']]),
 K([
  ['Geri sayım', py`
for saniye in range(5, 0, -1):
    print(saniye, end="... ")
print("Fırlatma!")`],
  ['Çarpım tablosu', py`
sayi = int(input("Hangi sayının tablosu? "))
for i in range(1, 11):
    print(f"{sayi} x {i:>2} = {sayi * i:>3}")`, ['7']],
  ['Harf harf', py`
kelime = "KAPLUMBAĞA"
for harf in kelime:
    print(harf, end=" ")
print()
print("A harfi sayısı:", kelime.count("A"))`],
  ['Biriktir', py`
toplam = 0
for gun in range(1, 8):
    litre = int(input(f"{gun}. gün kaç bardak su içtin? "))
    toplam += litre       # toplam = toplam + litre
print("Haftalık:", toplam, "bardak")
print(f"Günlük ortalama: {toplam / 7:.1f}")`, ['6', '8', '5', '7', '9', '6', '8']]], 'Geri sayımı 10’dan başlat ve ikişer ikişer azalt.'),
 IZ('biriktir', py`
toplam = 0
for i in range(1, 4):
    toplam += i * 10
print(toplam)`),
 T(py`
for i in range(2, 10, 3):
    print(i, end=" ")`, ['2 5 8', '2 5 8 11', '2 3 4 5 6 7 8 9', '3 6 9'], 0, '2’den başlar, üçer artar: 2, 5, 8. Sıradaki 11 olurdu ama 10’u geçtiği için durur.'),
 G({ id: 'g-ciftler', m: '1’den 50’ye kadar (50 dâhil) <b>3’ün katlarını</b> toplayıp sonucu yazdır.', k: py`
toplam = 0

print("Toplam:", toplam)`, c: py`
toplam = 0
for sayi in range(3, 51, 3):
    toplam += sayi
print("Toplam:", toplam)`, test: [{ ic: ['408'] }], kod: [[/for\s+\w+\s+in/, 'Bu görevi for döngüsüyle çöz.']], ipucu: ['range(3, 51, 3) sana 3, 6, 9 … 48 verir.', 'Döngünün içinde toplam += sayi yaz. print döngünün dışında kalsın.'] }),
]},
{ id: 'while', ad: 'while, break ve continue', kitap: '3.2.3 – 3.2.7', sure: 14, b: [
 P`<p>Kaç tur süreceğini bilmiyorsan <code>while</code> kullan: “koşul doğru <b>olduğu sürece</b> devam et”. İçeride koşulu değiştiren bir şey olmazsa sonsuz döngü oluşur. Başına gelirse <b>Durdur</b> düğmesi seni kurtarır.</p><p><code>break</code> döngüyü hemen bitirir. <code>continue</code> kalan satırları atlayıp sıradaki tura geçer.</p>`,
 K([
  ['Parola kapısı', py`
hak = 3
while hak > 0:
    parola = input("Parola: ")
    if parola == "simit":
        print("Kapı açıldı!")
        break
    hak -= 1
    print("Yanlış. Kalan hak:", hak)
if hak == 0:
    print("Kapı kilitlendi.")`, ['poğaça', 'simit']],
  ['Zıplayan top', py`
yukseklik = 200.0
ziplama = 0
while yukseklik >= 10:
    yukseklik *= 0.6      # her seferinde %60'ı kalır
    ziplama += 1
    print(f"{ziplama}. zıplama: {yukseklik:.1f} cm")
print("Top durdu.")`],
  ['13. katı atla', py`
for kat in range(10, 17):
    if kat == 13:
        continue          # 13 yazılmadan sıradaki kata geç
    print("Asansör:", kat, ". kat")`],
  ['Sonsuz döngü', py`
enerji = 100
while enerji > 0:
    print("Koşuyorum, enerji:", enerji)
    # enerji -= 10 satırını unuttuk!`, [], { sonsuz: 1 }]], '“Sonsuz döngü”yü çalıştır. Çok fazla satır yazınca program kendiliğinden durdurulur. Sonra eksik satırı ekle.'),
 T(py`
for i in range(6):
    if i == 2:
        continue
    if i == 4:
        break
    print(i, end=" ")`, ['0 1 3', '0 1 2 3', '0 1 3 5', '0 1 3 4'], 0, '2 atlandı (continue), 4’e gelince döngü tamamen bitti (break). Geriye 0 1 3 kaldı.'),
 TB(['', 'for', 'while'], [['Ne zaman?', 'Tur sayısı ya da liste belliyse', 'Ne zaman biteceği belli değilse'], ['Örnek', '30 öğrencinin notunu oku', 'Doğru parola girilene kadar sor'], ['Sayaç', 'Kendi ilerler', 'Sen ilerletirsin']]),
 G({ id: 'g-kumbara2', m: 'Kullanıcı <b>0</b> girene kadar sayı al ve topla. 0 girilince toplamı yazdır.', k: py`
toplam = 0
while True:
    para = int(input("Kaç TL attın? (bitirmek için 0) "))

print("Kumbarada:", toplam, "TL")`, c: py`
toplam = 0
while True:
    para = int(input("Kaç TL attın? (bitirmek için 0) "))
    if para == 0:
        break
    toplam += para

print("Kumbarada:", toplam, "TL")`, test: [{ g: ['20', '35', '0'], ic: ['55'] }, { g: ['0'], ic: ['kumbarada: 0'] }, { g: ['5', '5', '5', '5', '0'], ic: ['20'] }], ipucu: ['Döngünün içine if para == 0: ve onun içine break yaz.', 'toplam += para satırı break kontrolünden sonra gelmeli.'] }),
]},
{ id: 'listeler', ad: 'Listeler', kitap: '3.2.8 – 3.2.11', sure: 16, b: [
 P`<p>30 öğrencinin adı için 30 değişken açılmaz. Hepsini tek bir <b>listeye</b> koyarsın. Elemanlar köşeli parantez içinde, virgülle ayrılır. Sıra numarası <b>0’dan</b> başlar; <code>-1</code> son elemandır.</p>`,
 K([
  ['Çalma listesi', py`
sarkilar = ["Uzun Yol", "Gece Treni", "Deniz Feneri"]
print("İlk:", sarkilar[0])
print("Son:", sarkilar[-1])
print("Kaç şarkı:", len(sarkilar))

sarkilar.append("Kar Tanesi")      # sona ekler
sarkilar.insert(1, "Mavi Bisiklet") # araya ekler
sarkilar.remove("Gece Treni")      # adıyla siler

for sira, sarki in enumerate(sarkilar, start=1):
    print(sira, sarki)`],
  ['Deprem çantası', py`
gerekli = ["su", "fener", "düdük", "pil", "battaniye"]
cantam = ["su", "pil"]

for esya in gerekli:
    if esya in cantam:
        print("[x]", esya)
    else:
        print("[ ]", esya, "<- eksik")`],
  ['En hızlı koşucu', py`
sureler = [14.2, 13.8, 15.1, 13.5, 14.9]
print("En iyi süre:", min(sureler))
print("En yavaş:", max(sureler))
print(f"Ortalama: {sum(sureler) / len(sureler):.2f}")
print("Sıralı:", sorted(sureler))`],
  ['Listeyi doldur', py`
takim = []
while len(takim) < 3:
    isim = input("Oyuncu adı: ")
    if isim in takim:
        print("Bu isim zaten var.")
        continue
    takim.append(isim)
print("Kadro:", ", ".join(takim))`, ['Ada', 'Ada', 'Rüzgâr', 'Mert']]], 'Çalma listesinde var olmayan bir şarkıyı silmeyi dene. Ne oluyor?'),
 T(py`
meyveler = ["elma", "armut", "kiraz"]
print(meyveler[1])`, ['elma', 'armut', 'kiraz', 'Hata verir'], 1, 'Saymaya 0’dan başlanır: 0 elma, 1 armut, 2 kiraz.'),
 T(py`
a = [3, 1, 2]
a.append(5)
a.remove(1)
print(len(a), a[-1])`, ['3 5', '4 5', '3 2', '4 1'], 0, 'Ekleyince 4, silince 3 eleman kaldı: [3, 2, 5]. Sonuncusu 5.'),
 N('Yapay zekâ kodunda sık görülen iki hata', '<code>liste[len(liste)]</code> her zaman IndexError verir, çünkü son sıra numarası <code>len(liste) - 1</code>’dir. Bir listeyi gezerken aynı listeden eleman silmek de bazı elemanların atlanmasına yol açar.'),
 G({ id: 'g-esik', m: '<code>notlar</code> listesindeki <b>50 ve üstü</b> notları <code>gecenler</code> listesine ekle ve kaç kişinin geçtiğini yazdır.', k: py`
notlar = [45, 72, 50, 38, 91, 64, 49]
gecenler = []

print(gecenler)
print("Geçen sayısı:", )`, c: py`
notlar = [45, 72, 50, 38, 91, 64, 49]
gecenler = []
for puan in notlar:
    if puan >= 50:
        gecenler.append(puan)
print(gecenler)
print("Geçen sayısı:", len(gecenler))`, test: [{ ic: ['[72, 50, 91, 64]', 'geçen sayısı: 4'] }], ipucu: ['for puan in notlar: ile listeyi gez, içeride if puan >= 50: kontrolü yap.', 'gecenler.append(puan) ekler, len(gecenler) sayar.'] }),
]},
{ id: 'kaplumbaga', ad: 'Kaplumbağayla çizim', kitap: '3.3.1 ve 3.3.2', sure: 16, b: [
 P`<p><code>turtle</code>, kuyruğunda kalem taşıyan bir kaplumbağadır. <code>forward</code> ilerletir, <code>right</code> ve <code>left</code> döndürür. Küçük bir döngü ile şaşırtıcı desenler çıkar.</p>`,
 K([
  ['Kare', py`
import turtle
k = turtle.Turtle()
k.pensize(5)
k.color("teal")

for i in range(4):
    k.forward(120)
    k.right(90)`, [], { kaplumbaga: 1 }],
  ['Çini yıldızı', py`
import turtle
k = turtle.Turtle()
k.speed(0)
k.pensize(2)
renkler = ["teal", "navy", "crimson"]

for i in range(24):
    k.color(renkler[i % 3])
    for kenar in range(4):
        k.forward(85)
        k.right(90)
    k.right(360 / 24)`, [], { kaplumbaga: 1 }],
  ['Sarmal', py`
import turtle
k = turtle.Turtle()
k.speed(0)
k.pensize(3)
renkler = ["orange", "crimson", "purple", "teal"]

for i in range(60):
    k.color(renkler[i % 4])
    k.forward(i * 3)
    k.right(91)`, [], { kaplumbaga: 1 }],
  ['Çiçek', py`
import turtle
k = turtle.Turtle()
k.speed(0)
k.color("purple", "orange")

for yaprak in range(8):
    k.begin_fill()
    k.circle(60, 90)
    k.left(90)
    k.circle(60, 90)
    k.end_fill()
    k.left(90 + 45)`, [], { kaplumbaga: 1 }]], 'Sarmalda 91’i 89, 121 ya da 145 yap. Hangisi en güzel?'),
 N('Dönüş açısının sırrı', 'Kapalı bir şekil çizerken kaplumbağa toplam 360 derece döner. O hâlde n kenarlı düzgün çokgende her köşede <b>360 / n</b> derece dönersin.'),
 P`<p>Döngü içinde döngü kurunca metinden de desen çıkar. Dış döngü satırları, iç döngü o satırdaki işaretleri yazar.</p>`,
 K([
  ['Merdiven', py`
for satir in range(1, 6):
    for sutun in range(satir):
        print("*", end=" ")
    print()`],
  ['Çam ağacı', py`
boy = 6
for i in range(boy):
    print(" " * (boy - i - 1) + "*" * (2 * i + 1))
print(" " * (boy - 1) + "|")`],
  ['Kilim', py`
for satir in range(9):
    for sutun in range(17):
        if (satir + sutun) % 4 == 0 or (satir - sutun) % 4 == 0:
            print("#", end="")
        else:
            print(".", end="")
    print()`]]),
 G({ id: 'g-altigen', m: 'Kaplumbağaya bir <b>altıgen</b> çizdir. Kenar uzunluğu 80 olsun ve <code>for</code> kullan.', kaplumbaga: 1, k: py`
import turtle
k = turtle.Turtle()
k.pensize(4)
`, c: py`
import turtle
k = turtle.Turtle()
k.pensize(4)
for i in range(6):
    k.forward(80)
    k.right(60)`, test: [{ g: [] }], kod: [[/for\s+\w+\s+in\s+range\(\s*6\s*\)/, 'Altı kenar için range(6) kullanan bir for döngüsü yaz.'], [/(forward|fd)\(\s*80\s*\)/, 'Her kenarda 80 birim ilerlemelisin.'], [/(right|left|rt|lt)\(\s*(60|360\s*\/\/?\s*6)\s*\)/, 'Dönüş açısını düşün: 360’ı kenar sayısına böl.']], ipucu: ['360 / 6 kaç eder?', 'for i in range(6): satırının içine k.forward(80) ve k.right(60) yaz.'] }),
]},
],
projeler: [
{ id: 'p-tahmin', ad: 'Sayı tahmin oyunu', sure: 25, kitap: 'while ve if', oz: 'Bilgisayar sayı tutar, sen ipuçlarıyla bulursun.', adim: ['Oyuncudan tahmin al ve sayıya çevir.', 'Tahmin küçükse “Yukarı”, büyükse “Aşağı” yaz.', 'Bilince “Bildin!” ve deneme sayısını yaz, döngüden çık.', 'Çalışınca gizli = 37 satırını <code>random.randint(1, 100)</code> yap ve gerçekten oyna.'],
 k: py`
import random

gizli = 37   # sonra: random.randint(1, 100)
deneme = 0

while True:
    tahmin = int(input("Tahminin: "))
    deneme += 1
    # karşılaştırmaları buraya yaz
    break`, c: py`
import random

gizli = 37   # sonra: random.randint(1, 100)
deneme = 0

while True:
    tahmin = int(input("Tahminin: "))
    deneme += 1
    if tahmin < gizli:
        print("Yukarı")
    elif tahmin > gizli:
        print("Aşağı")
    else:
        print("Bildin!", deneme, "denemede")
        break`, test: [{ g: ['20', '50', '37'], ic: ['yukarı', 'aşağı', 'bildin', '3'] }, { g: ['37'], ic: ['bildin', '1'], yok: ['yukarı'] }], ipucu: ['Baştaki break satırını sil, yoksa oyun tek turda biter.', 'break yalnızca doğru tahminde, else bloğunun içinde olmalı.'] },
{ id: 'p-sepet', ad: 'Kantin sepeti', sure: 25, kitap: 'Liste ve döngü', oz: 'Menüyle çalışan, toplamı kendisi tutan alışveriş programı.', adim: ['Menü döngüsü kur: 1 ekle, 2 göster, 3 çık.', 'Eklenen ürünü ve fiyatı iki ayrı listeye koy.', 'Göster seçilince ürünleri ve toplamı yaz.', 'Geçersiz seçimde uyarı ver, program kapanmasın.'],
 k: py`
urunler = []
fiyatlar = []

while True:
    secim = input("1 Ekle  2 Göster  3 Çık: ")
    if secim == "1":
        urunler.append(input("Ürün: "))
        fiyatlar.append(float(input("Fiyat: ")))
    # 2, 3 ve geçersiz seçim
    else:
        break`, c: py`
urunler = []
fiyatlar = []

while True:
    secim = input("1 Ekle  2 Göster  3 Çık: ")
    if secim == "1":
        urunler.append(input("Ürün: "))
        fiyatlar.append(float(input("Fiyat: ")))
    elif secim == "2":
        for i in range(len(urunler)):
            print("-", urunler[i], fiyatlar[i])
        print("Toplam:", sum(fiyatlar))
    elif secim == "3":
        print("Afiyet olsun!")
        break
    else:
        print("Geçersiz seçim")`, test: [{ g: ['1', 'ayran', '15', '1', 'tost', '45', '2', '3'], ic: ['ayran', 'tost', '60'] }, { g: ['9', '1', 'su', '10', '2', '3'], ic: ['geçersiz', 'su', '10'] }], ipucu: ['elif secim == "2": içinde for i in range(len(urunler)): ile iki listeyi birlikte gez.', 'Toplam için sum(fiyatlar) kullan. En sondaki else yalnızca uyarı yazsın.'] },
],
test: [
['if satırının sonunda ne bulunur?', ['Noktalı virgül', 'İki nokta üst üste', 'Süslü parantez', 'Hiçbir şey'], 1],
['range(1, 5) hangi sayıları üretir?', ['1 2 3 4 5', '0 1 2 3 4', '1 2 3 4', '2 3 4'], 2],
['Döngüyü anında bitiren komut hangisidir?', ['continue', 'break', 'pass', 'stop'], 1],
['x = 10; x -= 3; x *= 2 sonunda x kaçtır?', ['14', '4', '17', '20'], 0],
['liste = ["a", "b", "c"] için liste[-1] nedir?', ['a', 'b', 'c', 'Hata'], 2],
['Kullanıcı doğru parolayı girene kadar sormak için en uygunu nedir?', ['for', 'while', 'elif', 'import'], 1],
['elif zincirinde birden çok koşul doğruysa ne olur?', ['Hepsi çalışır', 'İlk doğru olan çalışır', 'Son doğru olan çalışır', 'Hata verir'], 1],
['Kaplumbağa beşgen çizerken her köşede kaç derece döner?', ['60', '72', '90', '108'], 1],
['[1, 2].append(3) ne yapar?', ['Başa 3 ekler', 'Sona 3 ekler', '3. elemanı siler', 'Listeyi 3’e böler'], 1],
['"EVET".lower() sonucu nedir?', ['EVET', 'evet', 'Evet', 'Hata'], 1],
]});
