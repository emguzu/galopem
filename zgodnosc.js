

(function () {
  'use strict';
  function dopisz(o, n, f) { if (o && !o[n]) Object.defineProperty(o, n, {value: f, writable: true, configurable: true, enumerable: false}); }
  function at(n) { n = Math.trunc(n) || 0; if (n < 0) n += this.length; return n < 0 || n >= this.length ? undefined : this[n]; }
  dopisz(Array.prototype, 'at', at); dopisz(String.prototype, 'at', at);
  if (window.Uint8Array) dopisz(Object.getPrototypeOf(Uint8Array.prototype), 'at', at);
  dopisz(Object, 'hasOwn', function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); });
  dopisz(Array.prototype, 'findLast', function (f, t) { for (var i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return this[i]; });
  dopisz(Array.prototype, 'findLastIndex', function (f, t) { for (var i = this.length - 1; i >= 0; i--) if (f.call(t, this[i], i, this)) return i; return -1; });
  if (!window.structuredClone) window.structuredClone = function (o) { return JSON.parse(JSON.stringify(o)); };
  function zaokraglony(x, y, w, h, r) {
    var q = r == null ? [0] : typeof r === 'number' ? [r] : [].slice.call(r).map(function (v) { return typeof v === 'number' ? v : v.x; }); if (!q.length) q = [0];
    var a = q[0], b = q.length > 1 ? q[1] : a, c = q.length > 2 ? q[2] : a, d = q.length > 3 ? q[3] : b, m = Math.abs, s = Math.min(1, m(w) / (a + b || 1), m(w) / (c + d || 1), m(h) / (a + d || 1), m(h) / (b + c || 1)); a *= s; b *= s; c *= s; d *= s;
    this.moveTo(x + a, y); this.arcTo(x + w, y, x + w, y + h, b); this.arcTo(x + w, y + h, x, y + h, c); this.arcTo(x, y + h, x, y, d); this.arcTo(x, y, x + w, y, a); this.closePath();
  }
  if (window.CanvasRenderingContext2D) dopisz(CanvasRenderingContext2D.prototype, 'roundRect', zaokraglony);
  if (window.OffscreenCanvasRenderingContext2D) dopisz(OffscreenCanvasRenderingContext2D.prototype, 'roundRect', zaokraglony);
  if (window.Path2D) dopisz(Path2D.prototype, 'roundRect', zaokraglony);

   
  function drzewo(L) { var ile = new Uint16Array(16), poz = new Uint16Array(16), s = new Uint16Array(L.length), i; for (i = 0; i < L.length; i++) ile[L[i]]++; ile[0] = 0; for (i = 1; i < 16; i++) poz[i] = poz[i - 1] + ile[i - 1]; for (i = 0; i < L.length; i++) if (L[i]) s[poz[L[i]]++] = i; return {ile: ile, s: s}; }
  var DB = [3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67, 83, 99, 115, 131, 163, 195, 227, 258], DE = [0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0];
  var OB = [1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513, 769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577], OE = [0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13], KOL = [16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15];
  function rozpakuj(A) {
    var p = 0, bity = 0, ile = 0, W = new Uint8Array(Math.max(1024, A.length * 4)), n = 0, i;
    function b(k) { while (ile < k) { if (p >= A.length) throw new Error('deflate: koniec danych'); bity |= A[p++] << ile; ile += 8; } var v = bity & (1 << k) - 1; bity >>>= k; ile -= k; return v; }
    function znak(D) { var kod = 0, pierw = 0, nr = 0, l; for (l = 1; l < 16; l++) { if (!ile) { if (p >= A.length) throw new Error('deflate: koniec danych'); bity = A[p++]; ile = 8; } kod |= bity & 1; bity >>>= 1; ile--; var c = D.ile[l]; if (kod - c < pierw) return D.s[nr + kod - pierw]; nr += c; pierw = pierw + c << 1; kod <<= 1; } throw new Error('deflate: zly kod'); }
    function miejsce(k) { if (n + k <= W.length) return; var q = new Uint8Array(Math.max(n + k, W.length * 2)); q.set(W.subarray(0, n)); W = q; }
    var st = null, ost; do {
      ost = b(1); var typ = b(2); if (typ === 3) throw new Error('deflate: zly blok');
      if (!typ) { bity = ile = 0; var dl = A[p] | A[p + 1] << 8; p += 4; miejsce(dl); W.set(A.subarray(p, p + dl), n); n += dl; p += dl; continue; }
      var H, O; if (typ === 1) { if (!st) { var L = new Uint8Array(288); for (i = 0; i < 288; i++) L[i] = i < 144 ? 8 : i < 256 ? 9 : i < 280 ? 7 : 8; st = [drzewo(L), drzewo(new Uint8Array(30).fill(5))]; } H = st[0]; O = st[1]; }
      else { var nl = b(5) + 257, no = b(5) + 1, nk = b(4) + 4, K = new Uint8Array(19), Z = new Uint8Array(320); for (i = 0; i < nk; i++) K[KOL[i]] = b(3); var DK = drzewo(K); i = 0; while (i < nl + no) { var s = znak(DK), v, w; if (s < 16) { Z[i++] = s; continue; } if (s === 16) { v = Z[i - 1]; w = 3 + b(2); } else { v = 0; w = s === 17 ? 3 + b(3) : 11 + b(7); } while (w--) Z[i++] = v; } H = drzewo(Z.subarray(0, nl)); O = drzewo(Z.subarray(nl, nl + no)); }
      for (;;) { var z = znak(H); if (z < 256) { if (n === W.length) miejsce(1); W[n++] = z; continue; } if (z === 256) break; z -= 257; var d = DB[z] + b(DE[z]), y = znak(O), od = OB[y] + b(OE[y]); miejsce(d); for (i = 0; i < d; i++, n++) W[n] = W[n - od]; }
    } while (!ost); return W.subarray(0, n);
  }
  window.rozpakujDeflate = rozpakuj;
  if (!window.DecompressionStream && window.TransformStream) window.DecompressionStream = function (rodzaj) {
    if (rodzaj !== 'deflate-raw') throw new TypeError('tylko deflate-raw'); var L = [], t = new TransformStream({transform: function (k) { L.push(k instanceof Uint8Array ? k : new Uint8Array(k.buffer || k)); }, flush: function (c) { var n = 0, o = 0; L.forEach(function (k) { n += k.length; }); var a = new Uint8Array(n); L.forEach(function (k) { a.set(k, o); o += k.length; }); L = []; c.enqueue(rozpakuj(a)); }}); this.readable = t.readable; this.writable = t.writable;
  };

   
  function napis(tresc) {
    window.padlo = 1; window.niezgodny = tresc; function pokaz() { if (document.getElementById('niezgodny')) return; var l = document.getElementById('lad'), d = document.createElement('div'); d.id = 'niezgodny'; d.setAttribute('role', 'alert'); d.style.cssText = 'position:fixed;left:50%;top:50%;width:80%;max-width:520px;z-index:99;padding:20px 24px;box-sizing:border-box;-webkit-transform:translate(-50%,-50%);transform:translate(-50%,-50%);background:#f7efe1;color:#2b2036;border:3px solid #17101f;border-radius:14px;font:700 20px/1.4 Georgia,serif;text-align:center'; d.appendChild(document.createTextNode(tresc)); if (l) { var p = l.querySelector('.pasek'), c = l.querySelector('#co'); if (p) p.style.display = 'none'; if (c) c.style.display = 'none'; } document.body.appendChild(d); }
    if (document.body) pokaz(); else document.addEventListener('DOMContentLoaded', pokaz);
  }
  window.napisNiezgodny = napis;
  var STARY = 'To urządzenie ma za stary system na tę grę. Zaktualizuj system albo otwórz grę na nowszym telefonie lub komputerze.';
  if (!window.WebGL2RenderingContext) napis(STARY);
  else window.addEventListener('load', function () { setTimeout(function () { if (!window.modulDziala && !window.padlo) napis(STARY); }, 2500); });  
})();
