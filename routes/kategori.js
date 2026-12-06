// routes/kategori.js — daftar kategori beserta jumlah barangnya
const express = require('express');
const pool = require('../database');

const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await pool.execute(
      `SELECT k.id, k.nama_kategori, k.keterangan,
              COUNT(b.id) AS jumlah_barang, COALESCE(SUM(b.stok), 0) AS total_stok
       FROM kategori k
       LEFT JOIN barang b ON b.id_kategori = k.id AND b.deleted_at IS NULL
       GROUP BY k.id, k.nama_kategori, k.keterangan
       ORDER BY k.id`
    );

    res.json({ jumlah: rows.length, data: rows });
  } catch (galat) {
    next(galat);
  }
});

module.exports = router;
