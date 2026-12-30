# Kalkulator Determinan Matriks dengan Metode Sarrus

Aplikasi web untuk menghitung determinan matriks 2×2 dan 3×3, beserta dengan langkah perhitungannya. Dibuat sebagai Project Akhir mata kuliah Aljabar Linier.

Determinan adalah nilai dari sebuah matriks persegi yang menunjukkan, antara lain, apakah matriks tersebut memiliki invers. Menghitungnya secara manual mudah salah, terutama pada matriks 3×3 yang melibatkan enam hasil kali dengan tanda berbeda. Karena itu, aplikasi tidak hanya menampilkan jawaban akhir, tetapi juga prosesnya, sehingga bisa dipakai sebagai alat bantu belajar.

Metode yang dipakai bergantung pada ukuran matriks:

- **Matriks 3×3** dihitung dengan **metode Sarrus**. Dua kolom pertama ditulis ulang di sebelah kanan matriks, lalu jumlah hasil kali tiga diagonal ke bawah dikurangi jumlah hasil kali tiga diagonal ke atas. Hasilnya diverifikasi dengan ekspansi kofaktor.
- **Matriks 2×2** dihitung dengan **cara biasa**, yaitu `ad − bc` (hasil kali diagonal utama dikurangi hasil kali diagonal lainnya). Metode Sarrus tidak dipakai di sini karena hanya berlaku untuk matriks 3×3.

## Fitur

- Menghitung determinan matriks 2×2 (`ad − bc`) dan 3×3 (metode Sarrus)
- Menampilkan diagram diagonal berwarna dan hasil kali tiap diagonal
- Memverifikasi hasil 3×3 dengan ekspansi kofaktor baris pertama
- Menentukan apakah matriks singular atau non-singular
- Menerima bilangan bulat, negatif, dan desimal (titik atau koma)
- Menyediakan tombol contoh (Non-singular dan Singular) serta tombol Kosongkan

## Teknologi

HTML, CSS, dan JavaScript murni. Aplikasi berjalan sepenuhnya di browser, tanpa server, basis data, atau framework. Font diambil dari Google Fonts. Tanpa internet, tampilan memakai font bawaan sistem.

## Struktur Berkas

```
Proyek AlLin/
├── index.html   # Kerangka halaman: panel input dan panel hasil
├── style.css    # Tampilan, warna, animasi diagonal, tata letak responsif
├── script.js    # Validasi input, perhitungan, verifikasi, render hasil
└── README.md    # Dokumentasi singkat
```

## Cara Menjalankan

1. Unduh atau ekstrak proyek, dan pastikan semua berkas berada dalam satu folder.
2. Klik ganda `index.html`, atau buka dengan Chrome, Edge, Firefox, atau Safari.

Alternatif lewat localhost (membutuhkan Python):

```bash
python3 -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Cara Menggunakan

1. Pilih ukuran matriks, **2 × 2** atau **3 × 3**.
2. Isi semua elemen matriks.
3. Tekan **Hitung determinan** atau tombol **Enter**.
4. Lihat hasil, langkah perhitungan, dan status matriks.

## Konsep Matematika

Untuk matriks 2×2 `[[a, b], [c, d]]`:

```
det(A) = ad − bc
```

Untuk matriks 3×3 `[[a, b, c], [d, e, f], [g, h, i]]`:

```
Sarrus   : det(A) = aei + bfg + cdh − ceg − afh − bdi
Kofaktor : det(A) = a(ei − fh) − b(di − fg) + c(dh − eg)
```

- `det(A) = 0`: matriks **singular**, tidak memiliki invers.
- `det(A) ≠ 0`: matriks **non-singular**, memiliki invers.

## Contoh Hasil

| Matriks | Determinan | Keterangan |
|---|---|---|
| `[[2,1,3],[0,−1,4],[1,2,5]]` | −19 | Non-singular |
| `[[1,2,3],[4,5,6],[7,8,9]]` | 0 | Singular |
| `[[3,8],[4,6]]` | −14 | Non-singular |
