# Modul 11 PABW — Sistem Inventaris Barang

Repositori contoh untuk materi **Fullstack Deployment Integration NodeJS API dan React menggunakan AI**.
Isinya API Express 5 dengan MySQL serta antarmuka pengguna sederhana yang disajikan dari folder `public`.

## Menjalankan di komputer sendiri

```bash
npm install
cp .env.example .env      # isi DB_HOST, DB_USER, DB_PASSWORD, DB_NAME
npm start
```

Buka `http://localhost:3000`. Tabel `kategori`, `barang`, dan `users` dibuat otomatis
beserta data awal (3 kategori, 19 barang, 4 pengguna) saat basis data masih kosong.

## Endpoint

| Metode | Alamat | Keterangan |
| --- | --- | --- |
| GET | `/api/health` | Status aplikasi dan koneksi basis data |
| GET | `/api/barang` | Daftar barang, mendukung `?q=` dan `?kategori=` |
| GET | `/api/barang/:id` | Rincian satu barang |
| POST | `/api/barang` | Menambah barang |
| PUT | `/api/barang/:id` | Mengubah barang |
| DELETE | `/api/barang/:id` | Menghapus barang (soft delete) |
| GET | `/api/kategori` | Daftar kategori dan jumlah barangnya |

## Variabel lingkungan

Panel hosting mengisi `DB_HOST`, `DB_DATABASE`, `DB_USERNAME`, dan `DB_PASSWORD`.
Berkas `database.js` menerima kedua gaya penamaan, termasuk `DB_NAME` dan `DB_USER`
yang dipakai saat menjalankan proyek di komputer sendiri.

## Deploy

Repositori ini dipakai sebagai sumber pada wizard **Deploy** di Kroombox Panel:
alamat subdomain, sumber GitHub, basis data MySQL, lalu perintah build dan start.
Perintah start: `npm start`. Tidak ada tahap build karena antarmuka disajikan apa adanya.

## CI

`.github/workflows/ci.yml` menjalankan pemasangan dependensi dan pemeriksaan sintaks
setiap ada dorongan ke cabang `main`.
