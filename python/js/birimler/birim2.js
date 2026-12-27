Birim({ no: 2, ad: 'Temel programlama', alt: 'İlk satırlar, değişkenler, işlemler', renk: 'cini',
hedef: ['Ekrana yazdırır, kullanıcıdan bilgi alırsın', 'int, float, str ve bool türlerini ayırt edersin', 'İşlem önceliğini bilir, tür hatalarını düzeltirsin'],
dersler: [
{ id: 'ilk-program', ad: 'Python ve ilk program', kitap: '2.1.1 – 2.1.5', sure: 10, b: [
 P`<p>Bilgisayar yalnızca 0 ve 1 anlar. <b>Programlama dili</b>, senin yazdığını onun anlayacağı hâle getiren köprüdür. C gibi dillerde <b>derleyici</b> bütün kodu bir seferde çevirir. Python’da ise <b>yorumlayıcı</b> satır satır ilerler: hatalı satıra kadar çalışır, orada durur.</p><p>Python’u Guido van Rossum geliştirdi ve 1991’de yayımladı. Adı yılandan değil, <i>Monty Python</i> adlı komedi grubundan gelir. Ama Pito bunu duymak istemiyor.</p><p>Ekrana yazı yazdırmak için <code>print()</code> kullanılır. Metinler tırnak içine alınır.</p>`,
 K([
  ['Merhaba', py`
print("Merhaba, ben Pito!")
print("Bugün ilk kodunu yazdın.")`],
  ['Tabela', py`
print("*" * 24)
print("*   KODLAMA KULÜBÜ     *")
print("*   Salı 15.30, Lab 2  *")
print("*" * 24)`],
  ['Yılan çiz', py`
print("        ____")
print("       / . .\\")
print("       \\  ---<")
print("        \\  /")
print("  ______/ /")
print("<________/")`],
  ['Satır satır', py`
print("Bu satır çalışır.")
print("Bu da çalışır.")
prinnt("Burada yazım hatası var.")
print("Buraya hiç gelinmez.")`, [], { hata: 1 }]], '“Satır satır” örneğinde ilk iki yazının çıktığına dikkat et. Yorumlayıcı hataya kadar çalıştı.'),
 G({ id: 'g-kart', m: 'Kendi oyuncu kartını yazdır. En az <b>3 satır</b> olsun ve satırlardan birinde <b>Seviye: 1</b> yazsın.', k: py`
print("Oyuncu: ")`, c: py`
print("Oyuncu: Defne")
print("Seviye: 1")
print("Güç: Merak")`, test: [{ ic: ['seviye: 1', /\S+[^\n]*\n\s*\S+[^\n]*\n\s*\S+/] }], ipucu: ['Her satır için yeni bir print() yaz.', 'print("Seviye: 1") satırını eklemeyi unutma.'] }),
 N('Kendi bilgisayarında', 'Python’u python.org adresinden indirirken <b>Add python.exe to PATH</b> kutusunu işaretle. Kod yazmak için IDLE ya da VS Code kullanabilirsin. Bu sitede hiçbir kurulum gerekmez.'),
]},
{ id: 'degiskenler', ad: 'Değişkenler ve veri türleri', kitap: '2.1.6 ve 2.1.7', sure: 14, b: [
 P`<p><b>Değişken</b>, üzerinde etiket olan bir kutudur. <code>=</code> işareti sağdaki değeri soldaki kutuya koyar. Python kutunun içine bakıp türü kendisi anlar.</p>`,
 TB(['Tür', 'Ne tutar?', 'Örnek'], [['int', 'Tam sayı', 'forma_no = 10'], ['float', 'Ondalıklı sayı (nokta ile)', 'boy = 1.68'], ['str', 'Metin (tırnak içinde)', 'takim = "Kartallar"'], ['bool', 'Doğru ya da yanlış', 'evcil_mi = True']]),
 K([
  ['Oyun karakteri', py`
ad = "Tulpar"
can = 100
hiz = 7.5
ucabilir = True

print(ad, "sahaya çıktı!")
print("Can:", can, "Hız:", hiz)
print("Uçabilir mi?", ucabilir)`],
  ['Türünü sor', py`
print(type("9-A"))
print(type(9))
print(type(9.0))
print(type(9 > 3))`],
  ['Kutu değişir', py`
kutu = "elma"
print(kutu, type(kutu))
kutu = 12
print(kutu, type(kutu))
kutu = 12.5
print(kutu, type(kutu))`],
  ['Yer değiştir', py`
sol = "çay"
sag = "simit"
sol, sag = sag, sol
print("Sol elde:", sol)
print("Sağ elde:", sag)`]], '“Kutu değişir” örneğinde aynı isim üç farklı tür aldı. Python buna izin verir ama her bilgi için ayrı isim kullanmak daha temizdir.'),
 B('Bu değerler hangi türden?', ['int', 'float', 'str', 'bool'], [['42', 0], ['"42"', 2], ['3.14', 1], ['False', 3], ['"True"', 2], ['-7', 0], ['20.0', 1], ['5 > 8', 3]]),
 T(py`
x = "4"
print(x * 3)`, ['12', '444', '4 4 4', 'Hata verir'], 1, 'x bir metin. Metni bir sayıyla çarpmak onu tekrarlar: "4" üç kez yan yana yazılır.'),
 G({ id: 'g-etiket', m: 'Bir kitap için dört değişken oluştur: <code>ad</code> (str), <code>sayfa</code> (int), <code>fiyat</code> (float), <code>okundu</code> (bool). Alttaki satırlar türleri kontrol ediyor.', k: py`
ad = 
sayfa = 
fiyat = 
okundu = 

print(type(ad).__name__, type(sayfa).__name__)
print(type(fiyat).__name__, type(okundu).__name__)`, c: py`
ad = "Küçük Prens"
sayfa = 112
fiyat = 85.5
okundu = True

print(type(ad).__name__, type(sayfa).__name__)
print(type(fiyat).__name__, type(okundu).__name__)`, test: [{ ic: ['str int', 'float bool'] }], ipucu: ['Metni tırnak içine al. Ondalıklı sayıda virgül değil nokta kullan.', 'bool değerler True ya da False’tur, büyük harfle başlar ve tırnaksızdır.'] }),
]},
{ id: 'isimlendirme', ad: 'İyi isim, kötü isim', kitap: '2.1.8 – 2.1.10', sure: 10, b: [
 P`<p>Değişken adında harf, rakam ve alt çizgi kullanılır. Rakamla başlamaz, boşluk ve tire içermez, <code>if</code> ya da <code>while</code> gibi Python’un kendi sözcükleri kullanılamaz. Büyük küçük harf önemlidir: <code>puan</code> ile <code>Puan</code> iki ayrı kutudur.</p><p>Python’da birden çok sözcük alt çizgiyle bağlanır: <code>en_yuksek_puan</code>. Buna <b>snake_case</b>, yani yılan gösterimi denir. Pito’nun favorisi.</p>`,
 B('Python bu isimleri kabul eder mi?', ['Kabul eder', 'Hata verir'], [['oyuncu_1', 0], ['1_oyuncu', 1], ['toplam-puan', 1], ['_gizli', 0], ['okul adi', 1], ['for', 1], ['enYuksekPuan', 0], ['ucret$', 1]]),
 P`<p>Hiç değişmeyecek değerlere <b>sabit</b> denir ve BÜYÜK_HARF ile yazılır. Python bunları kilitlemez; büyük harf, diğer yazılımcılara “buna dokunma” demektir. <code>#</code> ile başlayan satırlar <b>yorumdur</b>, bilgisayar onları atlar.</p>`,
 K([
  ['Sabitler', py`
# Oyun boyunca değişmeyecek kurallar
BASLANGIC_CANI = 3
ALTIN_DEGERI = 25

# Değişebilenler
can = BASLANGIC_CANI
altin = 8

print("Can:", can)
print("Puan:", altin * ALTIN_DEGERI)`],
  ['Okunmaz kod', py`
# Bu kod çalışır ama ne yaptığını kim anlar?
a = 24
b = 0.8
c = a * b
print(c)`],
  ['Okunur kod', py`
sinif_mevcudu = 24
KATILIM_ORANI = 0.8

katilan = sinif_mevcudu * KATILIM_ORANI
print("Geziye katılan:", int(katilan))`]], 'Son iki örnek aynı hesabı yapıyor. Üç ay sonra hangisini okumak istersin?'),
 G({ id: 'g-isim', m: 'Bu kod dört isim hatası yüzünden çalışmıyor. İsimleri kurallara uygun hâle getir, çıktı aynı kalsın.', k: py`
1_takim = "Bozkurtlar"
gol-sayisi = 3
class = "9-B"
mac yeri = "Spor salonu"

print(1_takim, gol-sayisi)
print(class, mac yeri)`, c: py`
takim_1 = "Bozkurtlar"
gol_sayisi = 3
sinif = "9-B"
mac_yeri = "Spor salonu"

print(takim_1, gol_sayisi)
print(sinif, mac_yeri)`, test: [{ ic: ['bozkurtlar 3', '9-b spor salonu'] }], ipucu: ['Rakamı sona al, tireyi ve boşluğu alt çizgi yap.', 'class Python’un kendi sözcüğüdür. Yerine sinif yaz. print satırlarını da düzeltmeyi unutma.'] }),
]},
{ id: 'yazdirma', ad: 'Süslü çıktılar: f-string, sep, end', kitap: '2.2.1 (print)', sure: 12, b: [
 P`<p>Metinle değişkeni birleştirmenin üç yolu vardır. Virgül araya boşluk koyar. <code>+</code> yalnızca metinleri yapıştırır. En kullanışlısı <b>f-string</b>: tırnağın önüne <code>f</code> koy, değişkeni süslü paranteze al.</p>`,
 K([
  ['Üç yol', py`
sehir = "Kars"
derece = -12

print(sehir, "bugün", derece, "derece")
print(sehir + " bugün " + str(derece) + " derece")
print(f"{sehir} bugün {derece} derece")`],
  ['Biçimlendir', py`
fiyat = 1249.5
oran = 0.175
ad = "Zil"

print(f"{fiyat:.2f} TL")      # iki basamak
print(f"{fiyat:,.2f} TL")     # binlik ayırıcı
print(f"%{oran * 100:.1f} indirim")
print(f"[{ad:>8}] [{ad:<8}] [{ad:^8}]")`],
  ['sep ve end', py`
print("09", "05", "2026", sep="/")
print("ders", "teneffüs", "ders", sep=" -> ")
print("Yükleniyor", end="")
print("...", end=" ")
print("tamam!")`],
  ['Fiş', py`
urun = "Ayraç"
adet = 3
birim = 12.75
print("-" * 22)
print(f"{urun:<10}{adet:>3} x {birim:.2f}")
print(f"{'TOPLAM':<10}{adet * birim:>10.2f}")
print("-" * 22)`]], 'Fişte adedi 12 yap. Sütunlar kaymadan duruyor mu?'),
 T(py`
print("A", "B", sep="", end="-")
print("C")`, ['A B-C', 'AB-C', 'AB- (alt satırda) C', 'A-B-C'], 1, 'sep="" aradaki boşluğu kaldırır. end="-" alt satıra geçmek yerine tire koyar, C de aynı satırda devam eder.'),
 G({ id: 'g-skor', m: 'Skor tabelasını <b>f-string</b> ile yazdır: <code>Kartallar 3 - 1 Aslanlar</code>', k: py`
ev = "Kartallar"
deplasman = "Aslanlar"
ev_gol = 3
dep_gol = 1
`, c: py`
ev = "Kartallar"
deplasman = "Aslanlar"
ev_gol = 3
dep_gol = 1
print(f"{ev} {ev_gol} - {dep_gol} {deplasman}")`, test: [{ ic: ['Kartallar 3 - 1 Aslanlar'] }], kod: [[/f["']/, 'Bu görevde f-string kullanmalısın: tırnağın önüne f koy.']], ipucu: ['print(f"{ev} ...") diye başla.', 'Dört değişken de süslü parantez içinde olmalı. Aradaki boşluklara ve tireye dikkat et.'] }),
]},
{ id: 'girdi-donusum', ad: 'Kullanıcıya sor: input ve dönüşüm', kitap: '2.2.1 ve 2.2.2', sure: 15, b: [
 P`<p><code>input()</code> programı durdurur ve kullanıcının yazmasını bekler. Gelen şey <b>her zaman metindir</b>, kullanıcı 15 yazsa bile. Hesap yapacaksan <code>int()</code> ya da <code>float()</code> ile sayıya çevir.</p>`,
 K([
  ['Tanışma', py`
isim = input("Adın ne? ")
renk = input("En sevdiğin renk? ")
print(f"Memnun oldum {isim}. {renk} güzel seçim!")`, ['Ela', 'Turkuaz']],
  ['Tuzak', py`
# Sayı bekliyoruz ama metin geliyor
yas = input("Yaşın kaç? ")
print("Seneye", yas + 1, "olacaksın")`, ['15'], { hata: 1 }],
  ['Çözüm', py`
yas = int(input("Yaşın kaç? "))
print("Seneye", yas + 1, "olacaksın")`, ['15']],
  ['Döviz', py`
lira = float(input("Kaç TL var? "))
kur = float(input("1 avro kaç TL? "))
print(f"{lira / kur:.2f} avro eder")`, ['500', '48.20']],
  ['Yapışan sayılar', py`
a = input("Birinci sayı: ")
b = input("İkinci sayı: ")
print("Metin olarak:", a + b)
print("Sayı olarak:", int(a) + int(b))`, ['7', '8']]], 'Önce “Tuzak”ı çalıştır, kırmızı mesajı oku, sonra “Çözüm”e bak.'),
 TB(['Yazdığın', 'Sonuç', 'Neden?'], [['int("18")', '18', 'Metin yalnızca rakam'], ['int(9.99)', '9', 'Yuvarlamaz, ondalığı atar'], ['int("9.99")', 'ValueError', 'Önce float() gerekir'], ['int(float("9.99"))', '9', 'İki adımda olur'], ['float(7)', '7.0', 'Sonuna .0 gelir'], ['bool(0), bool("")', 'False', 'Sıfır ve boş metin yanlıştır'], ['bool(" ")', 'True', 'İçinde boşluk var, boş değil']]),
 T(py`
sayi = "3.7"
print(int(float(sayi)) + 1)`, ['4.7', '5', '4', 'Hata verir'], 2, 'float("3.7") 3.7 olur, int() ondalığı atıp 3 yapar, 1 eklenince 4 çıkar.'),
 G({ id: 'g-yil', m: 'Kullanıcının doğum yılını sor ve <b>2050</b> yılında kaç yaşında olacağını yazdır.', k: py`
yil = input("Doğum yılın: ")
`, c: py`
yil = int(input("Doğum yılın: "))
print("2050'de", 2050 - yil, "yaşında olacaksın")`, test: [{ g: ['2011'], ic: ['39'] }, { g: ['1984'], ic: ['66'] }], ipucu: ['input() sonucunu int() içine al.', '2050 - yil işlemini print içinde yap.'] }),
]},
{ id: 'islemler', ad: 'Aritmetik operatörler', kitap: '2.3.1 ve 2.3.2', sure: 14, b: [
 P`<p>Dört işlemin yanında üç faydalı arkadaş daha var: <code>//</code> bölmenin tam kısmını, <code>%</code> kalanı, <code>**</code> kuvveti verir. <code>/</code> ise sonuç tam çıksa bile ondalıklı sayı üretir.</p>`,
 K([
  ['Yedi işlem', py`
print(17 + 5, 17 - 5, 17 * 5)
print(17 / 5)    # 3.4
print(17 // 5)   # tam kısım
print(17 % 5)    # kalan
print(2 ** 10)   # kuvvet
print(10 / 5)    # 2 değil, 2.0`],
  ['Film süresi', py`
dakika = 137
saat = dakika // 60
kalan = dakika % 60
print(f"Film {saat} saat {kalan} dakika sürüyor")`],
  ['Para üstü', py`
para_ustu = 87
for banknot in [50, 20, 10, 5, 1]:
    adet = para_ustu // banknot
    para_ustu = para_ustu % banknot
    if adet > 0:
        print(adet, "adet", banknot, "TL")`],
  ['Tek mi çift mi', py`
sayi = int(input("Bir sayı yaz: "))
print("2'ye bölümünden kalan:", sayi % 2)
print("Çift mi?", sayi % 2 == 0)`, ['36']]], 'Film süresini 200 dakika yap. Kaç saat kaç dakika?'),
 P`<p>Bir satırda birden çok işlem varsa sıra şudur: önce <b>parantez</b>, sonra <b>**</b>, sonra <b>* / // %</b>, en son <b>+ -</b>. Eşit olanlar soldan sağa yapılır (yalnızca ** sağdan sola).</p>`,
 K([
  ['Yanlış ortalama', py`
n1 = 70
n2 = 80
n3 = 90
print("Yanlış:", n1 + n2 + n3 / 3)
print("Doğru:", (n1 + n2 + n3) / 3)`],
  ['Fahrenhayt', py`
f = 98.6
print("Yanlış:", f - 32 * 5 / 9)
print("Doğru:", round((f - 32) * 5 / 9, 1))`],
  ['Kuvvet zinciri', py`
print(2 ** 3 ** 2)     # 2 üzeri 9
print((2 ** 3) ** 2)   # 8 üzeri 2`]]),
 T('print(20 - 4 * 3 + 2 ** 2)', ['52', '12', '4', '144'], 1, 'Önce 2 ** 2 = 4, sonra 4 * 3 = 12, en son 20 - 12 + 4 = 12.'),
 G({ id: 'g-sure', m: 'Kullanıcı saniye girsin. Programın bunu dakika ve saniyeye çevirsin. 200 için çıktı <code>3 dakika 20 saniye</code> olmalı.', k: py`
toplam = int(input("Saniye: "))
dakika = 
saniye = 
print(dakika, "dakika", saniye, "saniye")`, c: py`
toplam = int(input("Saniye: "))
dakika = toplam // 60
saniye = toplam % 60
print(dakika, "dakika", saniye, "saniye")`, test: [{ g: ['200'], ic: ['3 dakika 20 saniye'] }, { g: ['59'], ic: ['0 dakika 59 saniye'] }, { g: ['600'], ic: ['10 dakika 0 saniye'] }], ipucu: ['Tam kısım için //, kalan için % kullan.', 'İkisinde de 60’a bölüyorsun.'] }),
]},
{ id: 'mantik', ad: 'Doğru mu, yanlış mı?', kitap: '2.3.1 (mantıksal)', sure: 10, b: [
 P`<p>Karşılaştırmaların sonucu <code>True</code> ya da <code>False</code> olur. Birden fazla koşulu birleştirmek için:</p><ul><li><b>and:</b> hepsi doğruysa doğru</li><li><b>or:</b> en az biri doğruysa doğru</li><li><b>not:</b> tersine çevirir</li></ul>`,
 { t: 'mantik' },
 K([
  ['Lunapark', py`
boy = 142
yas = 11
yaninda_buyuk = True

binebilir = boy >= 130 and (yas >= 12 or yaninda_buyuk)
print("Trene binebilir mi?", binebilir)`],
  ['Alarm', py`
hafta_sonu = False
tatil = False

alarm_calsin = not (hafta_sonu or tatil)
print("Alarm çalsın mı?", alarm_calsin)`],
  ['Aralık', py`
nem = 55
print("İdeal nem:", 40 <= nem <= 60)
print("Aynı şey:", nem >= 40 and nem <= 60)`]], 'Lunapark örneğinde yaninda_buyuk değerini False yap. Sonuç neden değişti?'),
 T(py`
a = 8
print(a > 5 and a < 7 or a == 8)`, ['True', 'False', '8', 'Hata verir'], 0, 'and önce yapılır: (8 > 5 and 8 < 7) False olur. Sonra False or (8 == 8) True verir.'),
 G({ id: 'g-parola', m: 'Parola ancak <b>en az 8 karakter</b> ise ve <b>içinde # varsa</b> güçlü sayılsın. <code>guclu</code> satırını tamamla.', k: py`
parola = input("Parola: ")
guclu = False
print("Güçlü mü?", guclu)`, c: py`
parola = input("Parola: ")
guclu = len(parola) >= 8 and "#" in parola
print("Güçlü mü?", guclu)`, test: [{ g: ['mavi#deniz'], ic: ['true'] }, { g: ['mavideniz'], ic: ['false'] }, { g: ['a#b'], ic: ['false'] }], ipucu: ['len(parola) karakter sayısını verir.', '"#" in parola ifadesi, işaret varsa True olur. İkisini and ile bağla.'] }),
]},
{ id: 'yapay-zeka-denetimi', ad: 'Yapay zekânın kodunu denetle', kitap: '2.4', sure: 12, b: [
 P`<p>Yapay zekâ araçları saniyeler içinde kod yazar, ama yazdığının doğru olduğunu garanti etmez. Bazen olmayan bir komutu varmış gibi uydurur; buna <b>halüsinasyon</b> denir. Bu yüzden son söz insanındır: oku, dene, sorgula, sonra kullan.</p>`,
 { t: 'liste', b: 'Dört soruluk denetim', o: ['Girdiler doğru türe çevrilmiş mi?', 'İşlem önceliği doğru mu, parantez eksik mi?', 'Sıfır, boş ve negatif değerlerde ne oluyor?', 'Kullanılan her komut Python’da gerçekten var mı?'] },
 K([
  ['Sessiz hata', py`
# Çalışıyor gibi görünüyor ama sonuç doğru mu?
en = input("En: ")
boy = input("Boy: ")
print("Çevre:", (en + boy) * 2)`, ['3', '4']],
  ['Uydurma komut', py`
puanlar = [70, 85, 90]
print("Ortalama:", puanlar.average())`, [], { hata: 1 }],
  ['Denetlenmiş', py`
puanlar = [70, 85, 90]
ortalama = sum(puanlar) / len(puanlar)
print(f"Ortalama: {ortalama:.1f}")`]], 'Sessiz hata en tehlikelisidir: program çökmez, yalnızca yanlış söyler. 3 ve 4 için çevre 14 olmalıydı.'),
 G({ id: 'g-denetim', m: 'Yapay zekâ, iki notun ortalamasını bulan bu kodu yazdı. İçinde <b>iki hata</b> var. Bul ve düzelt.', k: py`
not1 = input("1. not: ")
not2 = input("2. not: ")
ortalama = not1 + not2 / 2
print("Ortalama:", ortalama)`, c: py`
not1 = float(input("1. not: "))
not2 = float(input("2. not: "))
ortalama = (not1 + not2) / 2
print("Ortalama:", ortalama)`, test: [{ g: ['60', '80'], ic: [/\b70(\.0+)?\b/] }, { g: ['45', '90'], ic: ['67.5'] }], ipucu: ['input() metin döndürür. Önce türü düzelt.', 'Bölme toplamadan önce yapılır. Toplamı paranteze al.'] }),
]},
],
projeler: [
{ id: 'p-kumbara', ad: 'Hedef kumbarası', sure: 20, kitap: 'Tür dönüşümü', oz: 'Almak istediğin şeye kaç haftada ulaşacağını söyler.', adim: ['Ürünün fiyatını ve haftalık birikimi sor.', 'İkisini de sayıya çevir.', 'Kaç tam hafta gerektiğini // ile, artan var mı diye % ile bul.', 'Artan varsa bir hafta daha ekle.'],
 k: py`
fiyat = input("Ürün kaç TL? ")
haftalik = input("Haftada kaç TL biriktirirsin? ")

# Buradan devam et

print("Gereken hafta:", )`, c: py`
fiyat = int(input("Ürün kaç TL? "))
haftalik = int(input("Haftada kaç TL biriktirirsin? "))

hafta = fiyat // haftalik
if fiyat % haftalik > 0:
    hafta = hafta + 1

print("Gereken hafta:", hafta)`, test: [{ g: ['1000', '150'], ic: ['7'] }, { g: ['600', '200'], ic: ['3'] }], ipucu: ['İlk iki satırda input() sonucunu int() içine al.', 'hafta = fiyat // haftalik, ardından if fiyat % haftalik > 0: hafta = hafta + 1'] },
{ id: 'p-kimlik', ad: 'Dijital öğrenci kartı', sure: 20, kitap: 'print ve f-string', oz: 'Bilgileri alıp hizalı bir kart basar.', adim: ['Ad, sınıf ve okul numarasını sor.', 'Adı büyük harfe çevir: <code>.upper()</code>', 'Kartı çizgilerle çerçevele.', 'Numarayı 5 basamaklı göster: <code>{numara:05d}</code>'],
 k: py`
ad = input("Ad: ")
sinif = input("Sınıf: ")
numara = input("Numara: ")

print("=" * 26)
# kartın satırları buraya
print("=" * 26)`, c: py`
ad = input("Ad: ")
sinif = input("Sınıf: ")
numara = int(input("Numara: "))

print("=" * 26)
print(f"  {ad.upper()}")
print(f"  Sınıf : {sinif}")
print(f"  No    : {numara:05d}")
print("=" * 26)`, test: [{ g: ['Tuna', '9-C', '417'], ic: ['tuna', '9-c', '00417', '======'] }, { g: ['Lara', '9-A', '8'], ic: [/LARA/, '00008'] }], ipucu: ['numara değişkenini int() ile sayıya çevir, yoksa :05d çalışmaz.', 'print(f"  No    : {numara:05d}")'] },
],
test: [
['input() ile alınan 25 değeri hangi türdedir?', ['int', 'float', 'str', 'bool'], 2],
['Hangisi geçerli bir değişken adıdır?', ['2puan', 'puan-2', 'puan_2', 'puan 2'], 2],
['print(9 // 2, 9 % 2) ne yazdırır?', ['4 1', '4.5 1', '5 1', '4 0'], 0],
['print("5" + "5") ne yazdırır?', ['10', '55', '5 5', 'Hata'], 1],
['f"{3.14159:.2f}" sonucu nedir?', ['3.14159', '3.1', '3.14', '3.142'], 2],
['PEP 8’e göre sabitler nasıl yazılır?', ['deveGosterimi', 'BUYUK_HARF', 'kucuk-tire', 'Rastgele'], 1],
['int("12.5") ne yapar?', ['12 verir', '13 verir', '12.5 verir', 'ValueError verir'], 3],
['True and False or True sonucu nedir?', ['True', 'False', 'None', 'Hata'], 0],
['Yorumlayıcı ile derleyici arasındaki fark nedir?', ['Yorumlayıcı satır satır ilerler', 'Derleyici hata bulmaz', 'Yorumlayıcı donanımdır', 'Fark yoktur'], 0],
['Yapay zekânın yazdığı kodu kullanmadan önce ne yapmalısın?', ['Hemen teslim etmelisin', 'Okuyup test etmelisin', 'Yorumları silmelisin', 'Değişken adlarını kısaltmalısın'], 1],
]});
