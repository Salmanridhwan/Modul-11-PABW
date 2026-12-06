// utils/AppError.js — kelas kesalahan yang membawa kode status HTTP
class AppError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = 'AppError';
  }
}

module.exports = AppError;
