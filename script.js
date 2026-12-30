// Project Akhir Aljabar Linier - Hasya Nur Amalina Rahman - 140810250002 - Kelas C

(function () {
  'use strict';

  var LETTERS = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i'];
  var EPS = 1e-9;

  var size = 3;
  var gridEl = document.getElementById('matrix-grid');
  var errorEl = document.getElementById('error');
  var outputEl = document.getElementById('output');
  var sizeButtons = document.querySelectorAll('.size-btn');

  /* ---------- Format angka ---------- */

  // Pembulatan galat floating point.
  function fmt(n) {
    var r = Math.round(n * 1e9) / 1e9;
    if (r === 0) r = 0; // hindari -0
    return String(r).replace('.', ',').replace('-', '\u2212');
  }
  // Bilangan negatif diberi tanda kurung agar mudah dibaca.
  function term(n) {
    return n < 0 ? '(' + fmt(n) + ')' : fmt(n);
  }

  /* ---------- Input ---------- */

  function buildGrid(old) {
    gridEl.style.setProperty('--n', size);
    gridEl.innerHTML = '';
    for (var i = 0; i < size; i++) {
      for (var j = 0; j < size; j++) {
        var input = document.createElement('input');
        input.type = 'text';
        input.inputMode = 'decimal';
        input.autocomplete = 'off';
        input.className = 'cell';
        input.id = 'cell-' + i + '-' + j;
        input.placeholder = LETTERS[i * size + j];
        input.setAttribute('aria-label', 'Baris ' + (i + 1) + ', kolom ' + (j + 1));
        if (old && old[i] && old[i][j] !== undefined) input.value = old[i][j];
        input.addEventListener('keydown', onCellKey);
        input.addEventListener('input', function () {
          this.removeAttribute('aria-invalid');
        });
        gridEl.appendChild(input);
      }
    }
  }

  function readRaw() {
    var raw = [];
    for (var i = 0; i < size; i++) {
      raw[i] = [];
      for (var j = 0; j < size; j++) {
        raw[i][j] = document.getElementById('cell-' + i + '-' + j).value;
      }
    }
    return raw;
  }

  function onCellKey(e) {
    if (e.key === 'Enter') {
      e.preventDefault();
      calculate();
    }
  }

  function setSize(n) {
    var old = readRaw();
    size = n;
    sizeButtons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(Number(b.dataset.size) === n));
    });
    buildGrid(old);
    errorEl.textContent = '';
  }

  function fill(values) {
    setSize(values.length);
    for (var i = 0; i < size; i++) {
      for (var j = 0; j < size; j++) {
        document.getElementById('cell-' + i + '-' + j).value = values[i][j];
      }
    }
    calculate();
  }

  // Untuk mengembalikan matriks angka, atau null jika ada input tidak valid.
  function parseMatrix() {
    var m = [];
    var bad = [];
    for (var i = 0; i < size; i++) {
      m[i] = [];
      for (var j = 0; j < size; j++) {
        var el = document.getElementById('cell-' + i + '-' + j);
        var text = el.value.trim().replace(',', '.').replace('\u2212', '-');
        var num = text === '' ? NaN : Number(text);
        el.removeAttribute('aria-invalid');
        if (!isFinite(num)) {
          el.setAttribute('aria-invalid', 'true');
          bad.push(el);
        }
        m[i][j] = num;
      }
    }
    if (bad.length) {
      errorEl.textContent =
        bad.length + ' kotak belum berisi angka yang valid. Isi semua elemen dengan bilangan, misalnya 3, \u22122, atau 1,5.';
      bad[0].focus();
      return null;
    }
    errorEl.textContent = '';
    return m;
  }

  /* ---------- Perhitungan ---------- */

  function compute(m) {
    var n = m.length;
    var plus = [];
    var minus = [];

    if (n === 2) {
      plus.push({ name: 'a\u00B7d', f: [m[0][0], m[1][1]] });
      minus.push({ name: 'b\u00B7c', f: [m[0][1], m[1][0]] });
    } else {
      for (var k = 0; k < 3; k++) {
        // diagonal utama: baris 1 kolom k, baris 2 kolom k+1, baris 3 kolom k+2
        var pc = [k, (k + 1) % 3, (k + 2) % 3];
        plus.push({
          name: LETTERS[pc[0]] + LETTERS[3 + pc[1]] + LETTERS[6 + pc[2]],
          f: [m[0][pc[0]], m[1][pc[1]], m[2][pc[2]]]
        });
        // diagonal sekunder: baris 1 kolom k+2, baris 2 kolom k+1, baris 3 kolom k
        var mc = [(k + 2) % 3, (k + 1) % 3, k];
        minus.push({
          name: LETTERS[mc[0]] + LETTERS[3 + mc[1]] + LETTERS[6 + mc[2]],
          f: [m[0][mc[0]], m[1][mc[1]], m[2][mc[2]]]
        });
      }
    }

    function prod(arr) {
      return arr.reduce(function (a, b) { return a * b; }, 1);
    }
    plus.forEach(function (p) { p.v = prod(p.f); });
    minus.forEach(function (p) { p.v = prod(p.f); });

    var sumPlus = plus.reduce(function (a, p) { return a + p.v; }, 0);
    var sumMinus = minus.reduce(function (a, p) { return a + p.v; }, 0);

    return { plus: plus, minus: minus, sumPlus: sumPlus, sumMinus: sumMinus, det: sumPlus - sumMinus };
  }

  // Verifikasi: ekspansi kofaktor sepanjang baris pertama.
  function cofactor(m) {
    if (m.length === 2) {
      var v2 = m[0][0] * m[1][1] - m[0][1] * m[1][0];
      return {
        text: 'det(A) = a(d) \u2212 b(c) = ' + term(m[0][0]) + '(' + fmt(m[1][1]) + ') \u2212 ' +
          term(m[0][1]) + '(' + fmt(m[1][0]) + ')',
        value: v2
      };
    }
    var a = m[0][0], b = m[0][1], c = m[0][2];
    var d = m[1][0], e = m[1][1], f = m[1][2];
    var g = m[2][0], h = m[2][1], i = m[2][2];
    var m11 = e * i - f * h;
    var m12 = d * i - f * g;
    var m13 = d * h - e * g;
    return {
      text:
        'det(A) = a(ei \u2212 fh) \u2212 b(di \u2212 fg) + c(dh \u2212 eg)',
      numbers:
        'det(A) = ' + term(a) + '\u00B7(' + fmt(m11) + ') \u2212 ' + term(b) + '\u00B7(' + fmt(m12) +
        ') + ' + term(c) + '\u00B7(' + fmt(m13) + ')',
      minors: [m11, m12, m13],
      value: a * m11 - b * m12 + c * m13
    };
  }

  /* ---------- Tampilan ---------- */

  function matrixHtml(m) {
    var n = m.length;
    var cells = '';
    m.forEach(function (row) {
      row.forEach(function (v) { cells += '<span>' + fmt(v) + '</span>'; });
    });
    return '<div class="matrix-show" style="grid-template-columns:repeat(' + n + ',auto)">' + cells + '</div>';
  }

  // Diagram
  function diagramSvg(m) {
    var n = m.length;
    var cols = n === 3 ? 5 : 2;
    var cw = 58, ch = 46, px = 24, py = 14;
    var w = px * 2 + cols * cw;
    var h = py * 2 + n * ch;

    function cx(c) { return px + c * cw + cw / 2; }
    function cy(r) { return py + r * ch + ch / 2; }

    var plusLines = n === 3 ? [[0, 0, 2, 2], [0, 1, 2, 3], [0, 2, 2, 4]] : [[0, 0, 1, 1]];
    var minusLines = n === 3 ? [[0, 2, 2, 0], [0, 3, 2, 1], [0, 4, 2, 2]] : [[0, 1, 1, 0]];

    function path(cls, l) {
      var x1 = cx(l[1]), y1 = cy(l[0]), x2 = cx(l[3]), y2 = cy(l[2]);
      var dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
      var ex = (dx / len) * 12, ey = (dy / len) * 12; // perpanjang sedikit
      return '<path class="' + cls + '" pathLength="1" d="M' + (x1 - ex) + ' ' + (y1 - ey) +
        ' L' + (x2 + ex) + ' ' + (y2 + ey) + '"/>';
    }

    var svg = '<svg class="diagram" viewBox="0 0 ' + w + ' ' + h + '" role="img" ' +
      'aria-label="Matriks dengan diagonal utama berwarna hijau toska dan diagonal sekunder berwarna jingga merah">';

    // kurung matriks asli
    var lx = px - 6, rx = px + n * cw + 6, y1b = py - 4, y2b = h - py + 4;
    svg += '<path class="bracket" d="M' + (lx + 7) + ' ' + y1b + ' H' + lx + ' V' + y2b + ' H' + (lx + 7) + '"/>';
    svg += '<path class="bracket" d="M' + (rx - 7) + ' ' + y1b + ' H' + rx + ' V' + y2b + ' H' + (rx - 7) + '"/>';

    plusLines.forEach(function (l) { svg += path('line-plus', l); });
    minusLines.forEach(function (l) { svg += path('line-minus', l); });

    for (var r = 0; r < n; r++) {
      for (var c = 0; c < cols; c++) {
        var ext = c >= n;
        svg += '<text class="' + (ext ? 'ext' : '') + '" x="' + cx(c) + '" y="' + cy(r) + '">' +
          fmt(m[r][c % n]) + '</text>';
      }
    }
    return svg + '</svg>';
  }

  function listHtml(items, cls) {
    return '<ul class="calc-list">' + items.map(function (p) {
      var eq = p.f.map(term).join(' \u00D7 ');
      return '<li class="' + cls + '"><span class="nm">' + p.name + '</span>' +
        '<span class="eq">' + eq + '</span><span class="val">= ' + fmt(p.v) + '</span></li>';
    }).join('') + '</ul>';
  }

  function render(m, res, cof) {
    var n = m.length;
    var det = res.det;
    var isSingular = Math.abs(det) < EPS;
    var match = Math.abs(det - cof.value) <= EPS * Math.max(1, Math.abs(det));

    var plusSum = res.plus.map(function (p) { return term(p.v); }).join(' + ');
    var minusSum = res.minus.map(function (p) { return term(p.v); }).join(' + ');

    var html = '';

    // Hasil dan interpretasi
    html += '<div class="result-card">' +
      '<div><p class="result-label">Determinan det(A)</p><p class="result-value">' + fmt(det) + '</p></div>' +
      '<span class="verdict ' + (isSingular ? 'singular' : 'nonsingular') + '">' +
      (isSingular ? 'Matriks singular' : 'Matriks non-singular') + '</span></div>';
    html += '<p class="verdict-text">' + (isSingular
      ? 'Determinan sama dengan nol, jadi matriks ini tidak memiliki invers.'
      : 'Determinan tidak sama dengan nol, jadi matriks ini memiliki invers.') + '</p>';

    html += '<ol class="steps">';

    // 1. Matriks
    html += '<li class="step"><h3>Matriks yang dimasukkan</h3>' + matrixHtml(m) + '</li>';

    if (n === 2) {
      // 2. Diagonal
      html += '<li class="step"><h3>Tandai diagonalnya</h3>' +
        '<p>Untuk 2×2, determinan adalah hasil kali diagonal utama dikurangi hasil kali diagonal sekunder.</p>' +
        '<div class="diagram-wrap">' + diagramSvg(m) + '</div>' + legendHtml() + '</li>';
      // 3. Hasil kali
      html += '<li class="step"><h3>Hitung hasil kali diagonal</h3>' +
        '<p class="tag-plus"><strong>Diagonal utama (dijumlahkan)</strong></p>' + listHtml(res.plus, 'plus') +
        '<p class="tag-minus" style="margin-top:.75rem"><strong>Diagonal sekunder (dikurangkan)</strong></p>' + listHtml(res.minus, 'minus') +
        '</li>';
      // 4. Determinan
      html += '<li class="step"><h3>Hitung determinan</h3>' +
        '<p class="formula">det(A) = ad \u2212 bc = <strong>' + fmt(res.sumPlus) + ' \u2212 ' + term(res.sumMinus) +
        ' = ' + fmt(det) + '</strong></p></li>';
    } else {
      // 2. Perluasan kolom
      html += '<li class="step"><h3>Tulis ulang dua kolom pertama di sebelah kanan</h3>' +
        '<p>Kolom 1 dan 2 disalin ke kanan (tampak lebih pudar), lalu tiga diagonal ke bawah dan tiga diagonal ke atas ditandai.</p>' +
        '<div class="diagram-wrap">' + diagramSvg(m) + '</div>' + legendHtml() + '</li>';
      // 3. Hasil kali
      html += '<li class="step"><h3>Hitung hasil kali tiap diagonal</h3>' +
        '<p class="tag-plus"><strong>Diagonal utama (dijumlahkan)</strong></p>' + listHtml(res.plus, 'plus') +
        '<p class="tag-minus" style="margin-top:.75rem"><strong>Diagonal sekunder (dikurangkan)</strong></p>' + listHtml(res.minus, 'minus') +
        '</li>';
      // 4. Determinan
      html += '<li class="step"><h3>Jumlahkan lalu kurangkan</h3>' +
        '<p class="formula">det(A) = aei + bfg + cdh \u2212 ceg \u2212 afh \u2212 bdi<br>' +
        '= (' + plusSum + ') \u2212 (' + minusSum + ')<br>' +
        '= ' + fmt(res.sumPlus) + ' \u2212 ' + term(res.sumMinus) + '<br>' +
        '= <strong>' + fmt(det) + '</strong></p></li>';
    }

    // 5. Verifikasi kofaktor
    html += '<li class="step"><h3>Verifikasi dengan ekspansi kofaktor</h3>' +
      '<p>Ekspansi sepanjang baris pertama sebagai pembanding.</p>' +
      '<p class="formula">' + cof.text +
      (cof.numbers ? '<br>' + cof.numbers : '') +
      '<br>= <strong>' + fmt(cof.value) + '</strong></p>' +
      (match
        ? '<span class="match ok">Cocok dengan hasil Sarrus</span>'
        : '<span class="match bad">Tidak cocok dengan hasil Sarrus, periksa kembali input</span>') +
      '</li>';

    html += '</ol>';
    outputEl.innerHTML = '<h2 id="judul-output" class="sr-only">Hasil perhitungan</h2>' + html;
  }

  function legendHtml() {
    return '<p class="legend">' +
      '<span><i class="k-plus"></i>Diagonal utama (+)</span>' +
      '<span><i class="k-minus"></i>Diagonal sekunder (\u2212)</span></p>';
  }

  /* ---------- Aksi ---------- */

  function calculate() {
    var m = parseMatrix();
    if (!m) return;
    render(m, compute(m), cofactor(m));
    if (window.matchMedia('(max-width: 820px)').matches) {
      outputEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  function reset() {
    buildGrid(null);
    errorEl.textContent = '';
    outputEl.innerHTML = EMPTY_HTML;
    document.getElementById('cell-0-0').focus();
  }

  var EMPTY_HTML = outputEl.innerHTML;

  sizeButtons.forEach(function (b) {
    b.addEventListener('click', function () { setSize(Number(b.dataset.size)); });
  });
  document.getElementById('btn-hitung').addEventListener('click', calculate);
  document.getElementById('btn-reset').addEventListener('click', reset);
  document.getElementById('ex-nonsingular').addEventListener('click', function () {
    fill([[2, 1, 3], [0, -1, 4], [1, 2, 5]]);
  });
  document.getElementById('ex-singular').addEventListener('click', function () {
    fill([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);
  });

  buildGrid(null);
})();
