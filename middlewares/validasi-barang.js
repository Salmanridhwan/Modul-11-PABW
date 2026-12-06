// middlewares/validasi-barang.js — memeriksa data wajib sebelum menyentuh basis data
const AppError = require('../utils/AppError');

function validasiBarang(req, res, next) {
  const { kode_barang, nama_barang, id_kategori } = req.body ?? {};
  const kosong = [];

  if (!kode_barang || String(kode_barang).trim() === '') kosong.push('kode_barang');
  if (!nama_barang || String(nama_barang).trim() === '') kosong.push('nama_barang');
  if (!id_kategori) kosong.push('id_kategori');

  if (kosong.length > 0) {
    return next(
      new AppError(`Data wajib belum diisi: ${kosong.join(', ')}`, 400)
    );
  }

  if (Number.isNaN(Number(id_kategori))) {
    return next(new AppError('id_kategori harus berupa angka', 400));
  }

  if (req.body.stok !== undefined && (Number.isNaN(Number(req.body.stok)) || Number(req.body.stok) < 0)) {
    return next(new AppError('stok harus berupa angka dan tidak boleh negatif', 400));
  }

  next();
}

module.exports = validasiBarang;
