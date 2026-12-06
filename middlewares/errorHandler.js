// middlewares/errorHandler.js — satu pintu penanganan kesalahan
function errorHandler(err, req, res, next) {
  let status = err.status || err.statusCode || 500;
  let pesan = err.message;

  // Kesalahan dari mysql2 diterjemahkan menjadi status HTTP yang bermakna
  if (err.code === 'ER_DUP_ENTRY') {
    status = 409;
    pesan = 'Kode barang sudah dipakai';
  } else if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    status = 422;
    pesan = 'Kategori yang dipilih tidak ada';
  } else if (err.code === 'ER_BAD_DB_ERROR' || err.code === 'ECONNREFUSED') {
    status = 500;
    pesan = 'Layanan basis data tidak tersedia';
  } else if (err.type === 'entity.parse.failed') {
    status = 400;
    pesan = 'Body request bukan JSON yang sah';
  }

  // Detail teknis hanya masuk log server, tidak pernah ke pengguna
  if (status >= 500) {
    console.error('[SERVER ERROR]', err);
    pesan = 'Terjadi kesalahan pada server';
  }

  res.status(status).json({
    status: 'error',
    message: pesan
  });
}

module.exports = errorHandler;
