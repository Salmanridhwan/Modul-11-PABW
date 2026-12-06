// middlewares/notFound.js — rute yang tidak terdaftar tetap menjawab JSON
const AppError = require('../utils/AppError');

function notFound(req, res, next) {
  next(new AppError(`Rute ${req.originalUrl} tidak ditemukan`, 404));
}

module.exports = notFound;
