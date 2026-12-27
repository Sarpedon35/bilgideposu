Birim({ no: 4, ad: 'Fonksiyonlar ve modüller', alt: 'Bir kez yaz, her yerde kullan', renk: 'gul',
hedef: ['Kendi fonksiyonunu yazar, değer alıp değer döndürürsün', 'Küresel ve yerel değişkeni ayırt edersin', 'Modülleri içe aktarır, kodunu parçalara bölersin'],
dersler: [
{ id: 'fonksiyon-nedir', ad: 'Fonksiyon nedir?', kitap: '4.1 – 4.1.2', sure: 12, b: [
 P`<p>Mutfak robotuna “domates doğra” dediğinde içerideki motoru düşünmezsin. <b>Fonksiyon</b> da böyledir: bir işin adımlarını tek bir isim altında toplar. İsmini söylersin, iş yapılır.</p><p>Bazılarını zaten kullanıyorsun: <code>print</code>, <code>input</code>, <code>len</code>, <code>max</code>. Bunlara <b>yerleşik fonksiyon</b> denir. Kendin yazmak için <code>def</code> kullanırsın.</p>`,
 K([
  ['Tanımla ve çağır', py`
def tezahurat():
    print("Haydi haydi haydi!")
    print("Bu maç bizim!")

tezahurat()
print("--- gol! ---")
tezahurat()`],
  ['Çağırmayı unutma', py`
def selam():
    print("Merhaba!")

# Fonksiyon tanımlandı ama kimse çağırmadı.
print("Program bitti.")`],
  ['Hazır olanlar', py`
puanlar = [82, 95, 67, 74]
print(len(puanlar), max(puanlar), min(puanlar), sum(puanlar))
print(sorted(puanlar, reverse=True))
print(abs(-15), round(3.14159, 2), pow(2, 5))`],
  ['Müzik kutusu', py`
def nakarat():
    print("  La la la, yağmur yağıyor")
    print("  La la la, camda bir kedi")

def kita(numara):
    print("Kıta", numara)

for n in range(1, 4):
    kita(n)
    nakarat()`]], '“Çağırmayı unutma” örneğinde Merhaba yazmıyor. Tek satır ekleyerek yazdır.'),
 IZ('cagri', py`
def selam():
    print("Merhaba!")

print("Başlıyor")
selam()
print("Bitti")`),
 T(py`
def f():
    print("B", end="")

print("A", end="")
f()
f()
print("C")`, ['ABC', 'BAC', 'ABBC', 'BBAC'], 2, 'Tanım satırları bir şey yazdırmaz. Önce A, sonra iki çağrı ile BB, en son C yazılır.'),
 G({ id: 'g-cizgi', m: '<code>cizgi</code> adında, 20 tane tire yazdıran bir fonksiyon tanımla ve başlığın <b>üstünde ve altında</b> çağır.', k: py`
# cizgi fonksiyonunu burada tanımla

print("   OKUL GAZETESİ")
`, c: py`
def cizgi():
    print("-" * 20)

cizgi()
print("   OKUL GAZETESİ")
cizgi()`, test: [{ ic: [/-{20}\s*\n\s*OKUL GAZETESİ\s*\n-{20}/] }], kod: [[/def\s+cizgi\s*\(\s*\)\s*:/, 'def cizgi(): ile bir fonksiyon tanımlamalısın.']], ipucu: ['def cizgi(): altına 4 boşluk içeriden print("-" * 20) yaz.', 'Çağırmak için girintisiz cizgi() yaz. İki kez gerekiyor.'] }),
]},
{ id: 'parametreler', ad: 'Parametre ve argüman', kitap: '4.1.3, 4.1.5, 4.1.6', sure: 14, b: [
 P`<p>Fonksiyona bilgi de verebilirsin. Tanımdaki isim <b>parametre</b> (boş kutu), çağırırken verdiğin değer <b>argümandır</b> (kutuya konan şey).</p>`,
 K([
  ['Tost siparişi', py`
def tost(ekmek, malzeme):
    print(f"{ekmek} arası {malzeme} hazır!")

tost("bazlama", "kaşar")                  # sırayla
tost(malzeme="sucuk", ekmek="tam buğday")   # adıyla, sıra önemsiz`],
  ['Varsayılan değer', py`
def bildirim(mesaj, saat="şimdi", sessiz=False):
    simge = "(sessiz)" if sessiz else "(zil)"
    print(simge, saat, "-", mesaj)

bildirim("Ödev teslimi yarın")
bildirim("Maç başlıyor", "20.00")
bildirim("Güncelleme var", sessiz=True)`],
  ['Pankart', py`
def pankart(yazi, isaret="*"):
    genislik = len(yazi) + 4
    print(isaret * genislik)
    print(isaret, yazi, isaret)
    print(isaret * genislik)

pankart("HOŞ GELDİNİZ")
pankart("9-A", "#")`],
  ['Çokgen çiz', py`
import turtle
k = turtle.Turtle()
k.speed(0)
k.pensize(3)

def cokgen(kenar, uzunluk, renk="teal"):
    k.color(renk)
    for i in range(kenar):
        k.forward(uzunluk)
        k.left(360 / kenar)

cokgen(3, 60, "crimson")
cokgen(5, 60)
cokgen(8, 60, "navy")`, [], { kaplumbaga: 1 }]], 'Varsayılanı olan parametreler her zaman sona yazılır. Başa koyup çalıştırmayı dene.'),
 T(py`
def f(a, b=10):
    print(a - b)

f(3)
f(b=1, a=5)`, ['-7 ve 4', '7 ve -4', '-7 ve -4', 'Hata verir'], 0, 'İlk çağrıda b varsayılan 10: 3 - 10 = -7. İkincide isimle verildi: 5 - 1 = 4.'),
 G({ id: 'g-kargo', m: '<code>etiket(alici, sehir="Ankara")</code> fonksiyonunu yaz. <code>Kargo: Ela - Ankara</code> biçiminde yazdırsın.', k: py`
# fonksiyonu buraya yaz


etiket("Ela")
etiket("Can", "Rize")`, c: py`
def etiket(alici, sehir="Ankara"):
    print(f"Kargo: {alici} - {sehir}")

etiket("Ela")
etiket("Can", "Rize")`, test: [{ ic: ['Kargo: Ela - Ankara', 'Kargo: Can - Rize'] }], kod: [[/def\s+etiket\s*\(/, 'def ile etiket adında bir fonksiyon tanımla.']], ipucu: ['Varsayılan değer parantezin içinde verilir: sehir="Ankara"', 'def etiket(alici, sehir="Ankara"): altına f-string ile print yaz.'] }),
]},
{ id: 'return', ad: 'Değer döndürmek: return', kitap: '4.1.4', sure: 14, b: [
 P`<p><code>print</code> sonucu ekrana yazar ve unutur. <code>return</code> sonucu <b>sana geri verir</b>; onu saklayabilir, başka hesapta kullanabilirsin. Hesap makinesinin ekranına bakmakla sonucu deftere yazmak arasındaki fark gibi.</p><p><code>return</code> çalışınca fonksiyon orada biter. Altındaki satırlara hiç ulaşılmaz; buna <b>ölü kod</b> denir.</p>`,
 K([
  ['İndirim', py`
def indirimli(fiyat, yuzde):
    return fiyat - fiyat * yuzde / 100

ayakkabi = indirimli(1800, 25)
canta = indirimli(900, 10)
print("Sepet:", ayakkabi + canta, "TL")`],
  ['print mi return mü', py`
def topla_yaz(a, b):
    print(a + b)

def topla_ver(a, b):
    return a + b

x = topla_yaz(2, 3)
y = topla_ver(2, 3)
print("x:", x)
print("y:", y)
print("y ile devam:", y * 10)`],
  ['Erken dönüş', py`
def lig(puan):
    if puan < 0:
        return "Geçersiz puan"
    if puan >= 80:
        return "A ligi"
    return "B ligi"
    print("Bu satır ölü kod")

for p in [95, 40, -3]:
    print(p, "->", lig(p))`],
  ['İki değer birden', py`
def ozet(liste):
    return min(liste), max(liste), sum(liste) / len(liste)

en_az, en_cok, ort = ozet([12, 7, 19, 10])
print(f"En az {en_az}, en çok {en_cok}, ortalama {ort}")`]], '“print mi return mü” örneğinde x neden None oldu? Çünkü fonksiyon hiçbir şey geri vermedi.'),
 IZ('donus', py`
def kare(n):
    sonuc = n * n
    return sonuc

a = kare(3)
b = kare(a)
print(a, b)`),
 T(py`
def f(n):
    return n + 1
    return n + 100

print(f(f(1)))`, ['2', '3', '102', '201'], 1, 'İkinci return ölü koddur. f(1) 2 verir, f(2) ise 3.'),
 G({ id: 'g-asal', m: '<code>cift_mi(sayi)</code> fonksiyonu yaz: çift sayılarda <b>True</b>, tek sayılarda <b>False</b> döndürsün.', k: py`
def cift_mi(sayi):
    pass   # bunu silip kendi kodunu yaz

print(cift_mi(8), cift_mi(13), cift_mi(0))`, c: py`
def cift_mi(sayi):
    return sayi % 2 == 0

print(cift_mi(8), cift_mi(13), cift_mi(0))`, test: [{ ic: ['True False True'] }], kod: [[/return/, 'Sonucu return ile geri vermelisin.']], ipucu: ['sayi % 2 == 0 ifadesinin sonucu zaten True ya da False’tur.', 'Tek satır yeter: return sayi % 2 == 0'] }),
]},
{ id: 'kapsam', ad: 'Küresel ve yerel değişken', kitap: '4.2 ve 4.2.1', sure: 12, b: [
 P`<p>Fonksiyonun içinde doğan değişken orada yaşar, iş bitince kaybolur: <b>yerel değişken</b>. Dışarıda tanımlanan ise her yerden okunabilir: <b>küresel değişken</b>.</p><p>Aynı isim iki yerde de varsa içerideki, dıştakini <b>gölgeler</b>. Dıştakinin değeri değişmez.</p>`,
 K([
  ['Yerel kaybolur', py`
def soyunma_odasi():
    sifre = "4-4-2"
    print("İçeride:", sifre)

soyunma_odasi()
print("Dışarıda:", sifre)`, [], { hata: 1 }],
  ['Gölgeleme', py`
skor = 5

def yeni_mac():
    skor = 0          # bu yepyeni, yerel bir skor
    print("İçeride:", skor)

yeni_mac()
print("Dışarıda:", skor)`],
  ['Temiz yol', py`
# Değeri al, yeni değeri geri ver
def puan_ekle(skor, kazanc):
    return skor + kazanc

skor = 5
skor = puan_ekle(skor, 3)
skor = puan_ekle(skor, 10)
print("Skor:", skor)`],
  ['global sözcüğü', py`
sayac = 0

def tikla():
    global sayac      # dıştaki sayacı değiştireceğim
    sayac += 1

for i in range(4):
    tikla()
print("Tıklama:", sayac)`]], 'global çalışır ama büyük programlarda değeri kimin değiştirdiğini bulmak zorlaşır. Alışkanlığın “Temiz yol” olsun.'),
 IZ('golge', py`
can = 3

def yarala():
    can = 1
    print("İçeride:", can)

yarala()
print("Dışarıda:", can)`),
 T(py`
x = 1
def f():
    x = 2
f()
print(x)`, ['1', '2', '3', 'Hata verir'], 0, 'İçerideki x yerel bir değişkendir. Dıştaki x hiç etkilenmez.'),
 G({ id: 'g-can', m: '<code>global</code> kullanmadan düzelt: <code>hasar_al</code> yeni can değerini <b>döndürsün</b> ve sonuç 65 olsun.', k: py`
can = 100

def hasar_al(can, hasar):
    can = can - hasar

hasar_al(can, 35)
print("Can:", can)`, c: py`
can = 100

def hasar_al(can, hasar):
    return can - hasar

can = hasar_al(can, 35)
print("Can:", can)`, test: [{ ic: ['can: 65'] }], kod: [[/return/, 'Yeni değeri return ile döndür.'], [/^(?![\s\S]*\bglobal\b)/, 'Bu görevde global kullanmıyoruz.']], ipucu: ['Fonksiyonun içinde return can - hasar yaz.', 'Dönen değeri tekrar kutuya koy: can = hasar_al(can, 35)'] }),
]},
{ id: 'moduller', ad: 'Modüller: hazır alet çantaları', kitap: '4.2.2 ve 4.2.3', sure: 14, b: [
 P`<p><b>Modül</b>, içinde hazır fonksiyonlar bulunan bir dosyadır. <code>import</code> ile çağırırsın. Python’la birlikte onlarcası gelir: <code>random</code> şans işleri, <code>math</code> matematik, <code>datetime</code> tarih için.</p>`,
 K([
  ['Şans', py`
import random

print("Zar:", random.randint(1, 6))
print("Kaleci:", random.choice(["Ada", "Umut", "Deniz"]))

kartlar = ["maça", "kupa", "karo", "sinek"]
random.shuffle(kartlar)
print("Karışık:", kartlar)`],
  ['Matematik', py`
import math as m          # takma ad verdik

print("Pi:", round(m.pi, 4))
print("Karekök:", m.sqrt(144))
print("Yukarı yuvarla:", m.ceil(4.1))
yaricap = 14
print(f"Pizza alanı: {m.pi * yaricap ** 2:.0f} cm2")`],
  ['Tek parça al', py`
from random import randint, choice

ozne = ["Kedim", "Robotum", "Dedem"]
yer = ["ayda", "çatıda", "kantinde"]
is_ = ["halay çekti", "kod yazdı", "simit sattı"]

for i in range(3):
    print(choice(ozne), choice(yer), randint(2, 9), "kez", choice(is_))`],
  ['Kendi modülün', py`
# aletler.py dosyası bu örnekte hazır geliyor
import aletler

print(aletler.selam("Zeynep"))
print(aletler.kdv_ekle(200))`, [], { dosyalar: { 'aletler.py': 'def selam(ad):\n    return f"Merhaba {ad}, hoş geldin!"\n\ndef kdv_ekle(fiyat, oran=20):\n    return fiyat * (100 + oran) / 100\n' } }]], 'Şans örneğini birkaç kez çalıştır. Her seferinde farklı sonuç göreceksin.'),
 TB(['Yazım', 'Kullanım', 'Ne zaman?'], [['import random', 'random.randint(1, 6)', 'Nereden geldiği belli olsun istersen'], ['import random as r', 'r.randint(1, 6)', 'Modül adı uzunsa'], ['from random import randint', 'randint(1, 6)', 'Tek bir fonksiyon lazımsa']]),
 N('Dosyana random.py adını verme', 'Kendi dosyanın adı modülle aynı olursa Python seninkini açar ve <code>randint</code> bulunamaz. Bu, yeni başlayanların klasik tuzağıdır.'),
 G({ id: 'g-kura', m: 'Listeden rastgele bir isim seçip <code>Tahtaya: …</code> diye yazdır.', k: py`
import random
sinif = ["Arda", "Beril", "Cem", "Duru"]
`, c: py`
import random
sinif = ["Arda", "Beril", "Cem", "Duru"]
print("Tahtaya:", random.choice(sinif))`, test: [{ ic: [/tahtaya: ?(arda|beril|cem|duru)/i] }], kod: [[/choice|randint|shuffle|randrange|sample/, 'Seçimi random modülüne yaptır.']], ipucu: ['random.choice(liste) listeden rastgele bir eleman verir.', 'print("Tahtaya:", random.choice(sinif))'] }),
]},
{ id: 'temiz-kod', ad: 'Temiz kod: DRY ve docstring', kitap: '4.3', sure: 12, b: [
 P`<p>Aynı satırları üç kez kopyaladıysan bir değişiklik için üç yeri düzeltmen gerekir. <b>DRY</b> (Don’t Repeat Yourself, “kendini tekrarlama”) der ki: tekrar eden işi fonksiyona al. Davranışı bozmadan kodu düzenlemeye <b>refactoring</b>, yani yeniden düzenleme denir.</p>`,
 K([
  ['Önce', py`
print("Ali")
ort1 = (70 + 80) / 2
if ort1 >= 50:
    print("Geçti")
else:
    print("Kaldı")
print("Sude")
ort2 = (40 + 35) / 2
if ort2 >= 50:
    print("Geçti")
else:
    print("Kaldı")`],
  ['Sonra', py`
GECME_NOTU = 50

def durum(n1, n2):
    """İki notun ortalamasına göre 'Geçti' ya da 'Kaldı' döndürür."""
    ortalama = (n1 + n2) / 2
    return "Geçti" if ortalama >= GECME_NOTU else "Kaldı"

print("Ali", durum(70, 80))
print("Sude", durum(40, 35))`],
  ['Belgeyi oku', py`
def alan(en, boy):
    """Dikdörtgenin alanını hesaplar.

    en, boy: santimetre cinsinden sayılar
    Döndürür: santimetrekare
    """
    return en * boy

print(alan.__doc__)
print(alan(4, 6))`]], 'Geçme notu 60 olsa “Önce”de kaç yeri, “Sonra”da kaç yeri değiştirirsin?'),
 { t: 'liste', b: 'Fonksiyonun temiz mi?', o: ['Adı bir eylem mi? (hesapla, yazdir, kontrol_et)', 'Tek bir iş mi yapıyor?', 'Ne aldığını ve ne verdiğini docstring anlatıyor mu?', 'Aynı kod başka yerde tekrar ediyor mu?'] },
 G({ id: 'g-dry', m: 'Tekrarı kaldır: <code>kutu(yazi)</code> fonksiyonu yaz ve üç kelime için kullan. Çıktı aynı kalsın.', k: py`
print("+------+")
print("| ELMA |")
print("+------+")
print("| ARI  |")
print("+------+")
print("| OKUL |")
print("+------+")`, c: py`
def kutu(yazi):
    """Kelimeyi çerçeve içinde yazdırır."""
    print(f"| {yazi:<4} |")
    print("+------+")

print("+------+")
for kelime in ["ELMA", "ARI", "OKUL"]:
    kutu(kelime)`, test: [{ ic: ['| ELMA |', '| ARI  |', '| OKUL |', '+------+'] }], kod: [[/def\s+kutu\s*\(\s*\w+\s*\)\s*:/, 'kutu(yazi) adında tek parametreli bir fonksiyon yaz.'], [/^(?!(?:[\s\S]*print\(){5})/, 'Hâlâ çok fazla print var. Tekrarı fonksiyona taşı.']], ipucu: ['f"{yazi:<4}" metni 4 karaktere tamamlar.', 'for kelime in ["ELMA", "ARI", "OKUL"]: kutu(kelime)'] }),
]},
],
projeler: [
{ id: 'p-tas-kagit', ad: 'Taş kâğıt makas', sure: 30, kitap: 'Fonksiyon ve random', oz: 'Kazananı bulan fonksiyonu sen yazıyorsun, bilgisayar rakibin oluyor.', adim: ['<code>kazanan(sen, rakip)</code> fonksiyonu “sen”, “rakip” ya da “berabere” döndürsün.', 'Üç kazanma durumu var: taş makası, makas kâğıdı, kâğıt taşı yener.', 'Denemeler doğru çıkınca alttaki oyun satırlarını aç ve oyna.'],
 k: py`
import random

def kazanan(sen, rakip):
    """Turun sonucunu döndürür: sen, rakip ya da berabere"""
    return "berabere"

print(kazanan("taş", "makas"))
print(kazanan("taş", "kâğıt"))
print(kazanan("makas", "makas"))
print(kazanan("kâğıt", "taş"))

# Oynamak için aşağıdaki satırların başındaki # işaretini sil
# rakip = random.choice(["taş", "kâğıt", "makas"])
# sen = input("Seçimin: ")
# print("Rakip:", rakip, "| Kazanan:", kazanan(sen, rakip))`, c: py`
import random

def kazanan(sen, rakip):
    """Turun sonucunu döndürür: sen, rakip ya da berabere"""
    if sen == rakip:
        return "berabere"
    if (sen == "taş" and rakip == "makas") or (sen == "makas" and rakip == "kâğıt") or (sen == "kâğıt" and rakip == "taş"):
        return "sen"
    return "rakip"

print(kazanan("taş", "makas"))
print(kazanan("taş", "kâğıt"))
print(kazanan("makas", "makas"))
print(kazanan("kâğıt", "taş"))`, test: [{ g: ['taş', 'taş'], ic: [/^\s*sen\s*\n\s*rakip\s*\n\s*berabere\s*\n\s*sen/] }], ipucu: ['Önce eşitliği kontrol et ve erken dön.', 'Üç kazanma durumunu or ile bağla. Hiçbiri değilse rakip kazanmıştır.'] },
{ id: 'p-parola', ad: 'Parola üretici', sure: 25, kitap: 'Modül ve parametre', oz: 'İstenen uzunlukta, tahmin edilmesi zor parola üretir.', adim: ['<code>parola_uret(uzunluk=8)</code> fonksiyonunu yaz.', 'Boş bir metinle başla, döngüde rastgele karakter ekle.', 'Sonucu return ile döndür.', '6 ve 12 karakterlik iki parola yazdır.'],
 k: py`
import random

HARFLER = "abcdefghjkmnpqrstuvyzABCDEFGHJKLMNPRSTUVYZ23456789#!?"

def parola_uret(uzunluk=8):
    sonuc = ""
    # döngüyle karakter ekle
    return sonuc

print(parola_uret(6))
print(parola_uret(12))`, c: py`
import random

HARFLER = "abcdefghjkmnpqrstuvyzABCDEFGHJKLMNPRSTUVYZ23456789#!?"

def parola_uret(uzunluk=8):
    sonuc = ""
    for i in range(uzunluk):
        sonuc += random.choice(HARFLER)
    return sonuc

print(parola_uret(6))
print(parola_uret(12))`, test: [{ ic: [/^\S{6}\s*\n\S{12}\s*$/] }], kod: [[/random\./, 'Karakterleri random modülü seçmeli.']], ipucu: ['for i in range(uzunluk): ile istenen sayıda dön.', 'sonuc += random.choice(HARFLER)'] },
],
test: [
['Fonksiyon tanımlamak için hangi sözcük kullanılır?', ['func', 'def', 'return', 'function'], 1],
['def f(x): satırındaki x nedir?', ['Argüman', 'Parametre', 'Modül', 'Sabit'], 1],
['return yazmayan bir fonksiyon ne döndürür?', ['0', 'False', 'None', 'Boş metin'], 2],
['return satırının altındaki, hiç çalışmayan koda ne denir?', ['Yorum', 'Ölü kod', 'Docstring', 'Yerel kod'], 1],
['Fonksiyon içinde tanımlanan değişken nedir?', ['Küresel', 'Sabit', 'Yerel', 'Modül'], 2],
['import math as m sonrası karekök nasıl alınır?', ['math.sqrt(9)', 'm.sqrt(9)', 'sqrt(9)', 'm(9)'], 1],
['def f(a, b=2): için hangisi hata verir?', ['f(1)', 'f(1, 5)', 'f(b=3, a=1)', 'f()'], 3],
['DRY ilkesi ne söyler?', ['Kendini tekrarlama', 'Hep kısa isim kullan', 'Yorum yazma', 'Tek dosya kullan'], 0],
['Docstring nereye yazılır?', ['Dosyanın sonuna', 'def satırının hemen altına', 'return satırına', 'README dosyasına'], 1],
]});
