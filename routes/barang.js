// routes/barang.js — CRUD barang dengan prepared statement
const express = require('express');
const pool = require('../database');
const AppError = require('../utils/AppError');
const validasiBarang = require('../middlewares/validasi-barang');

const router = express.Router();

const KOLOM = `b.id, b.kode_barang, b.nama_barang, b.id_kategori, b.stok,
               b.satuan, b.harga, k.nama_kategori`;

async function ambilById(id) {
  const [rows] = await pool.execute(
    `SELECT ${KOLOM} FROM barang b
     JOIN kategori k ON k.id = b.id_kategori
     WHERE b.id = ? AND b.deleted_at IS NULL`,
    [id]
  );
  return rows[0];
}

// GET /api/barang?q=kertas&kategori=1
router.get('/', async (req, res, next) => {
  try {
    const syarat = ['b.deleted_at IS NULL'];
    const nilai = [];

    if (req.query.q) {
      syarat.push('b.nama_barang LIKE ?');
      nilai.push(`%${req.query.q}%`);
    }
    if (req.query.kategori) {
      syarat.push('b.id_kategori = ?');
      nilai.push(req.query.kategori);
    }

    const [rows] = await pool.execute(
      `SELECT ${KOLOM} FROM barang b
       JOIN kategori k ON k.id = b.id_kategori
       WHERE ${syarat.join(' AND ')}
       ORDER BY b.kode_barang`,
      nilai
    );

    res.json({ jumlah: rows.length, data: rows });
  } catch (galat) {
    next(galat);
  }
});

// GET /api/barang/:id
router.get('/:id', async (req, res, next) => {
  try {
    const barang = await ambilById(req.params.id);

    if (!barang) {
      throw new AppError('Barang tidak ditemukan', 404);
    }

    res.json({ data: barang });
  } catch (galat) {
    next(galat);
  }
});

// POST /api/barang
router.post('/', validasiBarang, async (req, res, next) => {
  try {
    const {
      kode_barang, nama_barang, id_kategori,
      stok = 0, satuan = 'unit', harga = 0
    } = req.body;

    const [hasil] = await pool.execute(
      `INSERT INTO barang (kode_barang, nama_barang, id_kategori, stok, satuan, harga)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [kode_barang, nama_barang, id_kategori, stok, satuan, harga]
    );

    const barang = await ambilById(hasil.insertId);
    res.status(201).json({ message: 'Barang berhasil ditambahkan', data: barang });
  } catch (galat) {
    next(galat);
  }
});

// PUT /api/barang/:id
router.put('/:id', validasiBarang, async (req, res, next) => {
  try {
    const { kode_barang, nama_barang, id_kategori, stok = 0, satuan = 'unit', harga = 0 } = req.body;

    const [hasil] = await pool.execute(
      `UPDATE barang
       SET kode_barang = ?, nama_barang = ?, id_kategori = ?,
           stok = ?, satuan = ?, harga = ?
       WHERE id = ? AND deleted_at IS NULL`,
      [kode_barang, nama_barang, id_kategori, stok, satuan, harga, req.params.id]
    );

    if (hasil.affectedRows === 0) {
      throw new AppError('Barang tidak ditemukan', 404);
    }

    res.json({ message: 'Barang berhasil diubah', data: await ambilById(req.params.id) });
  } catch (galat) {
    next(galat);
  }
});

// DELETE /api/barang/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const [hasil] = await pool.execute(
      'UPDATE barang SET deleted_at = NOW() WHERE id = ? AND deleted_at IS NULL',
      [req.params.id]
    );

    if (hasil.affectedRows === 0) {
      throw new AppError('Barang tidak ditemukan', 404);
    }

    res.json({ message: 'Barang berhasil dihapus' });
  } catch (galat) {
    next(galat);
  }
});

module.exports = router;
