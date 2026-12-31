# CAMPUSGEAR | Sistem Katalog dan Peminjaman Peralatan Mahasiswa

## Tentang CAMPUSGEAR

Aplikasi **CAMPUSGEAR** adalah sistem berbasis web untuk mengelola katalog dan peminjaman peralatan kegiatan mahasiswa.

## 1. Identitas Mahasiswa

- **Nama**: Arya Dzikra Avicenna
- **NIM**: 2025071003
- **Program Studi**: Informatika
- **Mata Kuliah**: Komputasi Berbasis Web

## 2. Fitur CAMPUSGEAR

1. Mencari peralatan berdasarkan nama secara langsung.
2. Menyaring peralatan berdasarkan kategori.
3. Menampilkan hanya peralatan yang stoknya tersedia.
4. Mengurutkan nama peralatan dari A–Z atau Z–A.
5. Menampilkan pesan ketika pencarian tidak menemukan peralatan.
6. Mengajukan dan membatalkan peminjaman, dengan stok diperbarui dan data disimpan di `localStorage`.

## 3. Struktur File dan Fungsi Utama JavaScript

### Struktur File CAMPUSGEAR

```text
campusgear-uts/
├── README-UTS.md
├── package.json
├── package-lock.json
├── index.html
├── peminjaman.html
├── riwayat.html
├── public/
│   ├── campusgear_logo.png
│   ├── favicon.svg
│   └── images/
│       ├── Gimbal Stabilizer.png
│       ├── Kamera.png
│       ├── Microphone Wireless.png
│       ├── Multimeter.png
│       ├── Proyektor.png
│       ├── Router.png
│       ├── Softbox Lighting.png
│       ├── Speaker.png
│       └── Tripod.png
├── src/
│   ├── css/
│   │   └── style.css
│   └── js/
│       ├── app.js
│       ├── data.js
│       ├── dom.js
│       ├── storage.js
│       └── utils.js
├── docs/
│   └── screenshots/
└── .gitignore
```

### Fungsi Utama JavaScript pada CAMPUSGEAR

- `src/js/data.js`: Menyediakan data awal peralatan.
- `src/js/storage.js`: Membaca dan menyimpan data peralatan serta peminjaman di `localStorage`.
- `src/js/dom.js`: Membuat dan memperbarui tampilan katalog, formulir, dan riwayat peminjaman.
- `src/js/utils.js`: Menyediakan fungsi pencarian, penyaringan, pengurutan, dan validasi.
- `src/js/app.js`: Menghubungkan tampilan dengan data dan menangani interaksi pada setiap halaman.

## 4. Data Individual Berdasarkan NIM

Sesuai dengan ketentuan proyek UTS, aplikasi CAMPUSGEAR mengelola 9 data peralatan pada katalog. 3 data merupakan peralatan dari starter project SIPERALAB, 3 data lainnya merupakan peralatan tambahan yang dihitung berdasarkan digit NIM mahasiswa, dan 3 data peralatan tambahan lainnya dari saya sendiri

### A. Tabel 3 Data Peralatan Tambahan

| No. | ID Peralatan | Nama Peralatan      | Kategori   | Perhitungan Stok Awal | Stok Awal | Status Peralatan |
| :-: | :----------: | :------------------ | :--------- | :-------------------- | :-------: | :--------------: |
|  1  |    003-01    | Microphone Wireless | Audio      | 3+1                   |     4     |     Tersedia     |
|  2  |    003-02    | Softbox Lighting    | Fotografi  | 3+2                   |     5     |     Tersedia     |
|  3  |    003-03    | Gimbal Stabilizer   | Videografi | 3+3                   |     6     |     Tersedia     |

### B. Daftar Seluruh Peralatan

| No. | ID Peralatan | Nama Peralatan      | Kategori   | Stok Awal |
| :-: | :----------: | :------------------ | :--------- | :-------- |
|  1  |    003-01    | Microphone Wireless | Audio      | 4         |
|  2  |    003-02    | Softbox Lighting    | Fotografi  | 5         |
|  3  |    003-03    | Gimbal Stabilizer   | Videografi | 6         |
|  4  |    PRJ-01    | Proyektor           | Elektronik | 3         |
|  5  |    CAM-01    | Kamera              | Fotografi  | 2         |
|  6  |    RTR-01    | Router              | Jaringan   | 3         |
|  7  |    MLT-01    | Multimeter          | Elektronik | 4         |
|  8  |    TRP-01    | Tripod              | Aksesori   | 5         |
|  9  |    SPK-01    | Speaker Portable    | Audio      | 2         |

## 5. Tabel Hasil Pengujian

Pengujian dilakukan melalui browser pada aplikasi lokal Vite menggunakan data sementara. Seluruh 11 skenario di bawah lulus. Data browser sebelumnya dipulihkan setelah pengujian.

| No. | Skenario Pengujian                          | Langkah Pengujian                                                         | Hasil yang Diharapkan                                        | Hasil Aktual                                       |  Status   |
| :-: | :------------------------------------------ | :------------------------------------------------------------------------ | :----------------------------------------------------------- | :------------------------------------------------- | :-------: |
|  1  | Mencari peralatan yang tersedia             | Mengetik "Kamera" di kolom pencarian                                      | Hanya kartu Kamera ditampilkan                               | Kartu Kamera tampil                                | **Lulus** |
|  2  | Mencari peralatan yang tidak tersedia       | Mengetik "Drone" di kolom pencarian                                       | Pesan "Peralatan Tidak Ditemukan" tampil                     | Pesan tampil dan tidak ada kartu peralatan         | **Lulus** |
|  3  | Menggabungkan pencarian dan kategori        | Mengetik "Microphone" dan memilih kategori Audio                          | Hanya Microphone Wireless ditampilkan                        | Hanya Microphone Wireless tampil                   | **Lulus** |
|  4  | Menyaring stok tersedia                     | Mengubah stok Proyektor menjadi 0 lalu mengaktifkan "Hanya Stok Tersedia" | Proyektor tidak ditampilkan                                  | Proyektor tersembunyi                              | **Lulus** |
|  5  | Menolak NIM yang terlalu pendek             | Mengisi NIM 202507 lalu mengirim formulir                                 | Peminjaman ditolak dan pesan validasi NIM tampil             | Peminjaman ditolak; pesan panjang NIM tampil       | **Lulus** |
|  6  | Menolak jumlah yang melebihi stok           | Memilih Microphone Wireless (stok 4) dan mengisi jumlah 6                 | Peminjaman ditolak; pesan menyebut stok maksimum 4 unit      | Peminjaman ditolak; pesan menyebut maksimum 4 unit | **Lulus** |
|  7  | Menyimpan peminjaman yang valid             | Mengisi NIM 2025071003, nama Penguji, Gimbal Stabilizer, dan jumlah 2     | Riwayat tersimpan dan stok Gimbal berkurang dari 6 menjadi 4 | Riwayat tersimpan; stok menjadi 4                  | **Lulus** |
|  8  | Membatalkan peminjaman                      | Menekan "Batalkan peminjaman" di halaman riwayat                          | Status menjadi Dibatalkan dan stok Gimbal kembali menjadi 6  | Status dibatalkan; stok kembali menjadi 6          | **Lulus** |
|  9  | Mencegah pembatalan ganda                   | Mencoba menekan tombol pembatalan yang sudah nonaktif                     | Status dan stok tidak berubah untuk kedua kalinya            | Tombol nonaktif; stok tetap 6                      | **Lulus** |
| 10  | Memastikan data bertahan setelah muat ulang | Memuat ulang halaman riwayat setelah pembatalan                           | Riwayat dan stok tersimpan tetap konsisten                   | Riwayat Dibatalkan dan stok 6 tetap tersimpan      | **Lulus** |
| 11  | Menyesuaikan kategori lama                  | Memuat data berkategori Photography di `localStorage`                     | Kategori diubah menjadi Fotografi agar filter tetap bekerja  | Kategori dinormalisasi menjadi Fotografi           | **Lulus** |

## 6. Kendala dan Penyelesaian

Data stok awal dan kategori pada dokumentasi sebelumnya tidak sepenuhnya sesuai dengan data aplikasi. Tabel di atas telah disesuaikan dengan data pada `src/js/data.js`.

## 7. Penggunaan AI

AI digunakan untuk membantu merapikan dokumentasi, menyamakan istilah pada antarmuka dan kode, serta menjalankan pengujian alur katalog dan peminjaman.
