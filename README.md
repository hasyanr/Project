# Kalkulator Determinan Matriks (Metode Sarrus)

Proyek Akhir Aljabar Linier. Aplikasi web untuk menghitung determinan matriks 2×2 dan 3×3 dengan metode Sarrus, menampilkan langkah perhitungan, memverifikasi hasil dengan ekspansi kofaktor, dan menentukan apakah matriks singular atau non-singular.

Dibuat dengan HTML, CSS, dan JavaScript murni (tanpa framework dan tanpa instalasi).

## Cara menjalankan

1. Ekstrak folder proyek.
2. Buka `index.html` di browser (Chrome, Edge, Firefox, atau Safari).

Font diambil dari Google Fonts. Tanpa internet, tampilan tetap berfungsi dengan font bawaan sistem.

## Fitur

- Pilihan ukuran matriks 2×2 atau 3×3.
- Input bilangan bulat, negatif, atau desimal (titik atau koma), dengan validasi.
- Diagram matriks dengan diagonal berwarna: utama (dijumlahkan) dan sekunder (dikurangkan).
- Langkah perhitungan: hasil kali tiap diagonal, penjumlahan, dan pengurangan.
- Verifikasi dengan ekspansi kofaktor sepanjang baris pertama, beserta status cocok atau tidak.
- Interpretasi: singular (det = 0, tidak punya invers) atau non-singular (det ≠ 0, punya invers).
- Dua tombol contoh (non-singular dan singular) dan tombol kosongkan.

## Struktur file

| File | Isi |
|---|---|
| `index.html` | Kerangka halaman dan area input/hasil |
| `style.css` | Tampilan, palet warna, dan responsif |
| `script.js` | Logika input, perhitungan Sarrus, kofaktor, dan render langkah |
| `README.md` | Dokumentasi ini |

## Konsep matematika

**Matriks 2×2**, A = [[a, b], [c, d]]:

    det(A) = ad − bc

**Matriks 3×3 (Sarrus)**, A = [[a, b, c], [d, e, f], [g, h, i]]. Dua kolom pertama ditulis ulang di sebelah kanan matriks:

    det(A) = aei + bfg + cdh − ceg − afh − bdi

- Tiga diagonal ke bawah (aei, bfg, cdh) dijumlahkan.
- Tiga diagonal ke atas (ceg, afh, bdi) dikurangkan.

**Verifikasi (ekspansi kofaktor baris pertama)**:

    det(A) = a(ei − fh) − b(di − fg) + c(dh − eg)

**Interpretasi**: det = 0 berarti singular (tidak punya invers); det ≠ 0 berarti non-singular (punya invers).

## Alur program (script.js)

1. `buildGrid()` membuat kotak input sesuai ukuran matriks.
2. `parseMatrix()` membaca dan memvalidasi elemen; kotak yang salah ditandai.
3. `compute()` menghitung hasil kali tiap diagonal dan determinan Sarrus.
4. `cofactor()` menghitung determinan dengan ekspansi kofaktor sebagai pembanding.
5. `render()` menampilkan hasil, diagram (`diagramSvg()`), langkah, dan interpretasi.

Galat pembulatan floating point dibulatkan ke 9 angka di belakang koma, dan nilai nol dibandingkan dengan toleransi 1e-9.

## Contoh uji

| Matriks | det | Keterangan |
|---|---|---|
| [[2, 1, 3], [0, −1, 4], [1, 2, 5]] | −19 | Non-singular |
| [[1, 2, 3], [4, 5, 6], [7, 8, 9]] | 0 | Singular |
| [[3, 8], [4, 6]] | −14 | Non-singular (2×2) |

## Palet warna

Fresh `#4ABDAC` (diagonal utama), Vermillion `#FC4A1A` (diagonal sekunder), Sunshine `#F7B733` (hasil determinan), Clean `#DFDCE3` (netral).
