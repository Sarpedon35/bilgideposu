/* motor.js: Python'u tarayıcıda çalıştırır (Skulpt), hataları Türkçe açıklar, görevleri denetler. */
(function (kok) {
'use strict';

/* ---- Python tarafı: sanal dosyalar ve json ---- */
const SANAL = `
import _disk
class FileNotFoundError(IOError):
    pass
class FileExistsError(IOError):
    pass
class _Dosya:
    def __init__(self, ad, mod):
        self.name = ad
        self.mode = mod
        self.closed = False
        self._yer = 0
        self._m = mod.replace("t", "").replace("+", "")
        if self._m == "r":
            if not _disk.varmi(ad):
                raise FileNotFoundError("[Errno 2] No such file or directory: '" + ad + "'")
        elif self._m == "w":
            _disk.yaz(ad, "")
        elif self._m == "x":
            if _disk.varmi(ad):
                raise FileExistsError("[Errno 17] File exists: '" + ad + "'")
            _disk.yaz(ad, "")
        elif self._m == "a":
            if not _disk.varmi(ad):
                _disk.yaz(ad, "")
        else:
            raise ValueError("invalid mode: '" + mod + "'")
    def _acik(self):
        if self.closed:
            raise ValueError("I/O operation on closed file.")
    def _okunur(self):
        self._acik()
        if self._m != "r":
            raise IOError("not readable")
    def read(self, n=-1):
        self._okunur()
        m = _disk.oku(self.name)[self._yer:]
        if n is not None and n >= 0:
            m = m[:n]
        self._yer += len(m)
        return m
    def readline(self):
        self._okunur()
        m = _disk.oku(self.name)[self._yer:]
        i = m.find("\\n")
        if i >= 0:
            m = m[:i + 1]
        self._yer += len(m)
        return m
    def readlines(self):
        l = []
        while True:
            s = self.readline()
            if s == "":
                return l
            l.append(s)
    def write(self, s):
        self._acik()
        if self._m == "r":
            raise IOError("not writable")
        if not isinstance(s, str):
            raise TypeError("write() argument must be str, not " + type(s).__name__)
        _disk.ekle(self.name, s)
        return len(s)
    def writelines(self, l):
        for s in l:
            self.write(s)
    def close(self):
        self.closed = True
    def __enter__(self):
        return self
    def __exit__(self, a, b, c):
        self.close()
        return False
    def __iter__(self):
        return iter(self.readlines())
def open(file, mode="r", encoding=None, newline=None):
    return _Dosya(file, mode)
`;
const JSONPY = `
class JSONDecodeError(ValueError):
    pass
def _metin(s, a):
    r = '"'
    for c in s:
        o = ord(c)
        if c == '"': r += '\\\\"'
        elif c == '\\\\': r += '\\\\\\\\'
        elif c == '\\n': r += '\\\\n'
        elif c == '\\t': r += '\\\\t'
        elif c == '\\r': r += '\\\\r'
        elif o < 32 or (a and o > 126):
            h = hex(o)[2:]
            r += '\\\\u' + '0' * (4 - len(h)) + h
        else: r += c
    return r + '"'
def _yaz(o, a, g, d, sirala):
    if o is None: return "null"
    if o is True: return "true"
    if o is False: return "false"
    if isinstance(o, str): return _metin(o, a)
    if isinstance(o, (int, float)): return str(o)
    if isinstance(o, dict):
        if not o: return "{}"
        ks = list(o.keys())
        if sirala: ks = sorted(ks)
        p = []
        for k in ks:
            if k is True: y = "true"
            elif k is False: y = "false"
            elif k is None: y = "null"
            elif isinstance(k, (str, int, float)): y = str(k)
            else: raise TypeError("keys must be str, int, float, bool or None, not " + type(k).__name__)
            p.append(_metin(y, a) + ": " + _yaz(o[k], a, g, d + 1, sirala))
        return _sar("{", "}", p, g, d)
    if isinstance(o, (list, tuple)):
        if not o: return "[]"
        return _sar("[", "]", [_yaz(x, a, g, d + 1, sirala) for x in o], g, d)
    raise TypeError("Object of type " + type(o).__name__ + " is not JSON serializable")
def _sar(b, s, p, g, d):
    if g is None: return b + ", ".join(p) + s
    ic = "\\n" + " " * (g * (d + 1))
    return b + ic + ("," + ic).join(p) + "\\n" + " " * (g * d) + s
def dumps(obj, ensure_ascii=True, indent=None, sort_keys=False):
    return _yaz(obj, ensure_ascii, indent, 0, sort_keys)
def dump(obj, fp, ensure_ascii=True, indent=None, sort_keys=False):
    fp.write(dumps(obj, ensure_ascii, indent, sort_keys))
class _Oku:
    def __init__(self, s):
        self.s = s
        self.i = 0
    def hata(self, m, i=None):
        if i is None: i = self.i
        once = self.s[:i]
        sat = once.count("\\n") + 1
        sut = i - (once.rfind("\\n") + 1) + 1
        raise JSONDecodeError(m + ": line " + str(sat) + " column " + str(sut) + " (char " + str(i) + ")")
    def bos(self):
        while self.i < len(self.s) and self.s[self.i] in " \\n\\t\\r": self.i += 1
    def bak(self):
        if self.i < len(self.s): return self.s[self.i]
        return ""
    def deger(self):
        self.bos()
        c = self.bak()
        if c == "{":
            self.i += 1
            d = {}
            self.bos()
            if self.bak() == "}":
                self.i += 1
                return d
            while True:
                self.bos()
                if self.bak() != '"': self.hata("Expecting property name enclosed in double quotes")
                k = self.metin()
                self.bos()
                if self.bak() != ":": self.hata("Expecting ':' delimiter")
                self.i += 1
                d[k] = self.deger()
                self.bos()
                c = self.bak()
                if c == ",":
                    self.i += 1
                elif c == "}":
                    self.i += 1
                    return d
                else: self.hata("Expecting ',' delimiter")
        if c == "[":
            self.i += 1
            l = []
            self.bos()
            if self.bak() == "]":
                self.i += 1
                return l
            while True:
                l.append(self.deger())
                self.bos()
                c = self.bak()
                if c == ",":
                    self.i += 1
                elif c == "]":
                    self.i += 1
                    return l
                else: self.hata("Expecting ',' delimiter")
        if c == '"': return self.metin()
        for ad, v in (("true", True), ("false", False), ("null", None)):
            if self.s[self.i:self.i + len(ad)] == ad:
                self.i += len(ad)
                return v
        j = self.i
        while j < len(self.s) and self.s[j] in "+-0123456789.eE": j += 1
        t = self.s[self.i:j]
        if t == "" or t in "+-.eE": self.hata("Expecting value")
        self.i = j
        if "." in t or "e" in t or "E" in t: return float(t)
        return int(t)
    def metin(self):
        bas = self.i
        self.i += 1
        r = ""
        while True:
            c = self.bak()
            if c == "" or c == "\\n": self.hata("Unterminated string starting at", bas)
            self.i += 1
            if c == '"': return r
            if c == "\\\\":
                e = self.bak()
                self.i += 1
                if e == "u":
                    r += chr(int(self.s[self.i:self.i + 4], 16))
                    self.i += 4
                else:
                    r += {"n": "\\n", "t": "\\t", "r": "\\r", "b": "", "f": ""}.get(e, e)
            else: r += c
def loads(s):
    o = _Oku(s)
    v = o.deger()
    o.bos()
    if o.i < len(s): o.hata("Extra data")
    return v
def load(fp):
    return loads(fp.read())
`;
const DISKJS = `var $builtinmodule=function(){var D=Sk.pitoDisk,P=Sk.ffi.remapToPy,J=Sk.ffi.remapToJs,f=function(g){return new Sk.builtin.func(g)};return{
varmi:f(function(a){return P(Object.prototype.hasOwnProperty.call(D.d,J(a)))}),
oku:f(function(a){return new Sk.builtin.str(D.d[J(a)])}),
yaz:f(function(a,b){D.d[J(a)]=J(b);D.degisti&&D.degisti();return Sk.builtin.none.none$}),
ekle:f(function(a,b){D.d[J(a)]+=J(b);D.degisti&&D.degisti();return Sk.builtin.none.none$})}}`;

let kuruldu = false;
function kur() {
  if (kuruldu) return;
  const F = Sk.builtinFiles.files;
  F['src/lib/_disk.js'] = DISKJS;
  F['src/lib/json/__init__.py'] = JSONPY;
  kuruldu = true;
}

/* ---- Söz dizimi hatasının nedenini bul ---- */
const BLOK = /^\s*(if|elif|else|for|while|def|class|try|except|finally|with)\b/;
const ANAHTAR = 'False None True and as assert break class continue def del elif else except finally for from global if import in is lambda not or pass raise return try while with yield'.split(' ');
function ayikla(satir) { // metinleri ve yorumu sil; kapanmayan tırnağı bildir
  let r = '', i = 0, acik = null;
  while (i < satir.length) {
    const c = satir[i];
    if (acik) { if (c === '\\') i++; else if (c === acik) { acik = null; r += '""'; } }
    else if (c === '"' || c === "'") acik = c;
    else if (c === '#') break;
    else r += c;
    i++;
  }
  return { r, acik };
}
function teshis(kod, satir) {
  // üç tırnaklı metinleri boşalt, satır sayısını koru
  const temiz = kod.replace(/("""|''')[\s\S]*?\1/g, m => '""' + '\n'.repeat(m.split('\n').length - 1));
  const S = temiz.split('\n');
  let onceki = null, yigin = [], girinti = [0];
  for (let n = 0; n < S.length; n++) {
    const { r, acik } = ayikla(S[n]);
    if (acik) return ['SyntaxError', `unterminated string literal (detected at line ${n + 1})`, n + 1];
    if (!r.trim()) continue;
    const bosluk = S[n].match(/^[ \t]*/)[0], g = bosluk.replace(/\t/g, '        ').length;
    if (!yigin.length) {
      const son = girinti[girinti.length - 1];
      if (onceki && onceki.blok && g <= onceki.g) return ['IndentationError', `expected an indented block after '${onceki.blok}' statement on line ${onceki.n}`, n + 1];
      if (g > son) { if (!onceki || !onceki.blok) return ['IndentationError', 'unexpected indent', n + 1]; girinti.push(g); }
      else if (g < son) { while (girinti.length > 1 && girinti[girinti.length - 1] > g) girinti.pop(); if (girinti[girinti.length - 1] !== g) return ['IndentationError', 'unindent does not match any outer indentation level', n + 1]; }
      const t = r.trim();
      let m;
      if ((m = t.match(/^(\w+)\s*=[^=]/)) && ANAHTAR.includes(m[1])) return ['SyntaxError', ['True', 'False', 'None'].includes(m[1]) ? `cannot assign to ${m[1]}` : 'invalid syntax', n + 1];
      if (/(^|[^\w.])\d+[a-zA-ZçğıöşüÇĞİÖŞÜ_]\w*/.test(t) && !/(^|[^\w.])(\d+e\d+|0[xbo]\w+|\d+j)\b/i.test(t)) return ['SyntaxError', 'invalid decimal literal', n + 1];
      if ((m = t.match(/^(if|elif|while)\b(.*)/)) && /[^=!<>:]=[^=]/.test(m[2].replace(/\([^()]*\)/g, ''))) return ['SyntaxError', "invalid syntax. Maybe you meant '==' or ':=' instead of '='?", n + 1];
    }
    for (const c of r) {
      if ('([{'.includes(c)) yigin.push([c, n + 1]);
      else if (')]}'.includes(c)) {
        const u = yigin.pop();
        if (!u) return ['SyntaxError', `unmatched '${c}'`, n + 1];
        if ('([{'.indexOf(u[0]) !== ')]}'.indexOf(c)) return ['SyntaxError', `closing parenthesis '${c}' does not match opening parenthesis '${u[0]}'`, n + 1];
      }
    }
    if (yigin.length) {
      // parantez açık kaldıysa ve sonraki satır yeni bir komut gibi başlıyorsa
      const sonra = S.slice(n + 1).find(x => x.trim());
      if (sonra === undefined || /^\s*(\w+\s*=[^=]|print\s*\(|if |for |while |def |else|elif |return)/.test(sonra) && !/,\s*$/.test(r) && yigin[0][0] === '(') return ['SyntaxError', `'${yigin[0][0]}' was never closed`, yigin[0][1]];
      continue;
    }
    const b = r.match(BLOK);
    if (b && !/:/.test(r.replace(/\[[^\]]*\]|\{[^}]*\}/g, ''))) return ['SyntaxError', "expected ':'", n + 1];
    onceki = { n: n + 1, g, blok: b && /:\s*$/.test(r) ? b[1] : null };
  }
  if (onceki && onceki.blok) return ['IndentationError', `expected an indented block after '${onceki.blok}' statement on line ${onceki.n}`, onceki.n];
  return ['SyntaxError', 'invalid syntax', satir || 1];
}

/* ---- Hataların Türkçesi ---- */
const ACIKLA = [
  [/expected ':'/, 'Bu satırın sonunda iki nokta (:) eksik. if, for, while, def gibi blok açan satırlar iki nokta ile biter.'],
  [/unterminated string/, 'Açtığın tırnağı kapatmamışsın. Metnin başında hangi tırnak varsa sonunda da o olmalı.'],
  [/was never closed/, 'Açtığın bir parantezi kapatmamışsın. Açılan her parantezin bir eşi olmalı.'],
  [/unmatched|does not match opening/, 'Parantezler eşleşmiyor. Fazladan ya da yanlış türde bir parantez kapatılmış.'],
  [/Maybe you meant '=='/, 'Karşılaştırma için çift eşittir (==) gerekir. Tek eşittir (=) değer atar, soru sormaz.'],
  [/invalid decimal literal/, 'Değişken adı rakamla başlayamaz. Adın başına bir harf koy ya da rakamı sona taşı.'],
  [/cannot assign to/, 'True, False ve None özel sözcüklerdir, değişken adı olarak kullanılamaz.'],
  [/expected an indented block/, 'İki noktadan sonraki satır içeriden başlamalı. Satırın başına 4 boşluk (Tab) koy.'],
  [/unexpected indent/, 'Bu satır gereksiz yere içeriden başlıyor. Baştaki boşlukları sil.'],
  [/unindent does not match/, 'Bu satırın girintisi üstteki hiçbir blokla aynı hizada değil. Boşlukları 4, 8, 12 gibi eşit adımlarla ver.'],
  [/^SyntaxError/, 'Python bu satırı okuyamadı. Yazım yanlışı, eksik virgül, unutulmuş işaret ya da değişken adında kullanılamayan bir karakter olabilir.'],
  [/UnboundLocalError/, 'Bu değişkene fonksiyonun içinde değer verdiğin için Python onu yerel saydı, ama değer verilmeden önce kullanıldı.'],
  [/NameError/, m => { const a = (m.match(/name '(.+?)'/) || [])[1]; return `Python “${a}” adında bir şey tanımıyor. Yazımını ve büyük küçük harfleri kontrol et. Metin yazmak istediysen tırnak içine al.`; }],
  [/can only concatenate str|unsupported operand.*(str|'int' and|'float' and)/, 'Metin ile sayıyı aynı işleme soktun. Sayıya çevirmek için int() ya da float(), metne çevirmek için str() ya da f-string kullan.'],
  [/missing \d+ required/, 'Fonksiyonu çağırırken parantezin içine yeterli sayıda değer yazmadın.'],
  [/takes .* positional argument/, 'Fonksiyona beklediğinden fazla değer gönderdin.'],
  [/not subscriptable|not iterable|not callable/, 'Bu değer bu şekilde kullanılamaz. Türünü type() ile kontrol et.'],
  [/^TypeError/, 'Bir işlemde uygun olmayan bir veri türü kullanıldı. type() ile değerlerin türüne bak.'],
  [/invalid literal for int/, m => /'-?\d+[.]\d+'/.test(m) ? 'int() ondalıklı bir metni doğrudan çeviremez. Önce float(), sonra int() kullan.' : 'int() yalnızca rakamlardan oluşan bir metni sayıya çevirebilir. Buraya harf ya da boş değer gelmiş.'],
  [/could not convert string to float/, 'float() bu metni sayıya çeviremedi. Ondalık ayırıcı virgül değil nokta olmalı, harf bulunmamalı.'],
  [/JSONDecodeError/, 'JSON metninde bir yazım kuralı bozulmuş. Çift tırnakları, virgülleri ve parantezleri kontrol et.'],
  [/x not in list|not in list/, 'Silmek ya da bulmak istediğin değer listede yok.'],
  [/^ValueError/, 'Değerin türü doğru ama içeriği bu işlem için uygun değil.'],
  [/ZeroDivisionError/, 'Bir sayı sıfıra bölünemez. Bölmeden önce bölenin sıfır olup olmadığına bak.'],
  [/IndexError/, 'Listede olmayan bir sıra numarası istedin. Saymaya 0’dan başlanır: 3 elemanlı listenin son elemanı 2 numaradadır.'],
  [/KeyError/, 'Sözlükte böyle bir anahtar yok. Emin değilsen .get() kullan.'],
  [/FileNotFoundError/, 'Açmak istediğin dosya bulunamadı. Adını kontrol et ya da önce dosyayı oluştur.'],
  [/ModuleNotFoundError/, 'Bu isimde bir modül bulunamadı. Adını kontrol et. (Bu sitedeki Python’da bazı büyük kütüphaneler yoktur.)'],
  [/AttributeError/, 'Bu nesnenin böyle bir özelliği ya da metodu yok. Noktadan sonraki yazımı kontrol et.'],
  [/RecursionError|too much recursion|Maximum call stack/, 'Fonksiyon kendini durmadan çağırdı.'],
  [/SureDoldu/, 'Program çok uzun süre çalıştı ve durduruldu. Büyük olasılıkla sonsuz döngü var: döngünün koşulu bir gün False oluyor mu?'],
  [/CokCikti/, 'Program çok fazla satır yazdırdığı için durduruldu. Döngün bitmiyor olabilir.'],
];
function aciklama(tur, mesaj) {
  const t = tur + ': ' + mesaj;
  for (const [re, a] of ACIKLA) if (re.test(t)) return typeof a === 'function' ? a(t) : a;
  return '';
}

class Iptal extends Error {}
let sira = Promise.resolve(), etkin = null;

function hataCoz(e, kod) {
  if (e instanceof Iptal || (etkin && etkin.iptal)) return { durduruldu: true };
  if (e && (e.cok || (e.nativeError && e.nativeError.cok))) return { tur: 'CokCikti', mesaj: 'çok fazla çıktı', satir: null };
  let tur = (e && e.tp$name) || (e && e.name) || 'Hata', mesaj = '', satir = null;
  try { mesaj = e.tp$str ? e.tp$str().v : String(e.message || e); } catch (_) { mesaj = String(e); }
  if (tur === 'KeyError' && e.args && e.args.v && e.args.v.length === 1) { try { mesaj = Sk.misceval.objectRepr(e.args.v[0]); mesaj = mesaj.v || mesaj; } catch (_) {} }
  const iz = (e && e.traceback) || [];
  const ana = iz.filter(x => /<stdin>|program\.py|^\.\//.test(x.filename || ''));
  if (ana.length) satir = ana[0].lineno;
  if (tur === 'TimeLimitError') return { tur: 'SureDoldu', mesaj: 'süre doldu', satir };
  if (tur === 'SyntaxError' || tur === 'IndentationError' || tur === 'TabError') { const [a, b, c] = teshis(kod, satir); return { tur: a, mesaj: b, satir: c }; }
  if (tur === 'ImportError' && /No module named/.test(mesaj)) { tur = 'ModuleNotFoundError'; mesaj = mesaj.replace(/named (\S+)$/, "named '$1'"); }
  mesaj = mesaj.replace(/missing (\d+) required arguments?: (.+)$/, (m, n, a) => `missing ${n} required positional argument${n > 1 ? 's' : ''}: ` + a.split(', ').map(x => `'${x}'`).join(' and '));
  if (tur === 'ExternalError') { mesaj = String(e.nativeError || mesaj); if (/recursion|call stack/i.test(mesaj)) { tur = 'RecursionError'; mesaj = 'maximum recursion depth exceeded'; } }
  return { tur, mesaj, satir };
}

async function _calistir(kod, o) {
  kur();
  const ben = etkin = { iptal: false, red: null };
  let sayac = 0;
  const kaplumba = !!o.tuval, sure = o.sure || 12000;
  Sk.pitoDisk = { d: o.disk || {}, degisti: o.diskDegisti };
  Sk.configure({
    output: t => { if (ben.iptal) return; if ((sayac += t.length) > 60000) { const e = new Error('cok'); e.cok = true; throw e; } o.cikti && o.cikti(t); },
    read: f => {
      if (Sk.builtinFiles.files[f] !== undefined) return Sk.builtinFiles.files[f];
      const ad = f.replace(/^.*\//, '');
      if (o.dosyalar && /^(\.\/|)[^/]+\.py$/.test(f.replace(/^src\/lib\//, './')) && o.dosyalar[ad] !== undefined) return o.dosyalar[ad];
      throw new Error("File not found: '" + f + "'");
    },
    __future__: Sk.python3, inputfunTakesPrompt: true,
    inputfun: p => new Promise((c, r) => {
      ben.red = r;
      Promise.resolve(o.girdi ? o.girdi(p || '') : '').then(v => { Sk.execStart = Date.now(); c(v); }, r);
    }),
    execLimit: kaplumba ? 1e12 : sure, yieldLimit: 80, killableWhile: true, killableFor: true,
  });
  if (kaplumba) Sk.TurtleGraphics = { target: o.tuval, width: o.en || 400, height: o.boy || 400 };
  try {
    if (/\bopen\s*\(|FileNotFoundError|FileExistsError/.test(kod)) {
      const m = await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('_sanal', false, SANAL, true));
      for (const a of ['open', 'FileNotFoundError', 'FileExistsError']) Sk.builtins[a] = m.$d[a];
    }
    Sk.execStart = Date.now();
    await Sk.misceval.asyncToPromise(() => Sk.importMainWithBody('<stdin>', false, kod.replace(/\r/g, '').replace(/\t/g, '    ') + '\n', true));
    return ben.iptal ? { ok: false, durduruldu: true } : { ok: true };
  } catch (e) {
    const h = hataCoz(e, kod);
    if (h.durduruldu) return { ok: false, durduruldu: true };
    h.aciklama = aciklama(h.tur, h.mesaj);
    return { ok: false, hata: h };
  } finally { if (etkin === ben) etkin = null; }
}
/* Aynı anda tek program çalışır: yenisi gelince eskisi durur. */
function calistir(kod, o) { durdur(); const p = sira.then(() => _calistir(kod, o || {})); sira = p.catch(() => {}); return p; }
function durdur() { if (!etkin) return; etkin.iptal = true; Sk.execLimit = -1; if (etkin.red) etkin.red(new Iptal()); }

/* ---- Görev denetimi ---- */
const duz = s => String(s).toLocaleLowerCase('tr').replace(/\s+/g, ' ').trim();
function iceriyor(cikti, aranan) {
  if (aranan instanceof RegExp) return aranan.test(cikti);
  const a = duz(aranan);
  if (/^-?\d+([.,]\d+)?$/.test(a)) return new RegExp('(^|[^\\d.,-]|[^\\d][.,-])' + a.replace(/[.]/g, '\\.') + '(\\.0+)?(?![\\d]|[.,]\\d)').test(duz(cikti));
  return duz(cikti).includes(a);
}
async function denetle(kod, g) {
  const ciplak = kod.split('\n').map(s => s.replace(/(^|\s)#.*$/, '')).join('\n');
  for (const [re, m] of g.kod || []) if (!re.test(ciplak)) return { ok: false, mesaj: m };
  for (const t of g.test || [{}]) {
    let c = '', i = 0; const gir = t.g || [];
    let bitti = false;
    const disk = Object.assign({}, g.dosyalar, t.dosya);
    const r = await calistir(kod, {
      cikti: x => c += x, sure: 6000, dosyalar: disk, disk, tuval: g.tuval && g.tuval(),
      girdi: () => { if (i >= gir.length) { bitti = true; return Promise.reject(new Error('girdi bitti')); } return gir[i++]; }
    });
    const ek = gir.length ? ` (Denenen girdi: ${gir.map(x => x === '' ? 'boş' : x).join(', ')})` : '';
    if (bitti) return { ok: false, mesaj: 'Program beklenenden fazla kez input() istedi.' + ek };
    if (!r.ok) return { ok: false, mesaj: r.hata ? `Program ${r.hata.tur} verdi: ${r.hata.aciklama || r.hata.mesaj}` + ek : 'Denetim durduruldu.' };
    for (const a of t.ic || []) if (!iceriyor(c, a)) return { ok: false, mesaj: (a instanceof RegExp ? 'Çıktı beklenen biçimde değil.' : `Çıktıda “${a}” bekleniyordu.`) + ek };
    for (const a of t.yok || []) if (iceriyor(c, a)) return { ok: false, mesaj: `Çıktıda “${a}” olmamalıydı.` + ek };
    for (const [ad, liste] of Object.entries(t.disk || {})) {
      if (disk[ad] === undefined) return { ok: false, mesaj: `“${ad}” dosyası oluşmadı.` };
      for (const a of liste) if (!iceriyor(disk[ad], a)) return { ok: false, mesaj: `“${ad}” dosyasının içeriği beklenen gibi değil.` + ek };
    }
  }
  return { ok: true };
}
kok.Motor = { calistir, durdur, denetle, teshis, aciklama, iceriyor };
})(typeof window !== 'undefined' ? window : globalThis);
