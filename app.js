// app.js — pintu masuk aplikasi Node.js proyek inventaris (versi siap deploy)
require('dotenv').config({ quiet: true });
const path = require('path');
const express = require('express');

const logger = require('./middlewares/logger');
const notFound = require('./middlewares/notFound');
const errorHandler = require('./middlewares/errorHandler');
const barang = require('./routes/barang');
const kategori = require('./routes/kategori');
const siapkanBasisData = require('./init-db');
const pool = require('./database');

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Di balik proxy hosting, alamat asli pengunjung dibaca dari X-Forwarded-For
app.set('trust proxy', Number(process.env.TRUST_PROXY) || 1);

app.use(express.json());
app.use(logger);

// CORS untuk frontend React yang dibangun terpisah
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Antarmuka pengguna (berkas statis di folder public)
app.use(express.static(path.join(__dirname, 'public')));

// Pemeriksaan kesehatan: dipakai hosting untuk menilai aplikasi hidup atau tidak
app.get('/api/health', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ status: 'ok', basis_data: rows[0].ok === 1, waktu: new Date().toISOString() });
  } catch (galat) {
    res.status(503).json({ status: 'gagal', pesan: 'Basis data tidak dapat dihubungi' });
  }
});

app.use('/api/barang', barang);
app.use('/api/kategori', kategori);

// Dua pintu terakhir: rute tak dikenal, lalu penanganan error terpusat
app.use(notFound);
app.use(errorHandler);

// Tabel disiapkan lebih dulu supaya kunjungan pertama tidak menemui galat
siapkanBasisData()
  .then(() => console.log('Basis data siap dipakai'))
  .catch((galat) => console.error('Gagal menyiapkan basis data:', galat.message))
  .finally(() => {
    app.listen(PORT, () => {
      console.log(`Server berjalan di port ${PORT}`);
    });
  });
