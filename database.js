// database.js — satu pintu koneksi MySQL untuk seluruh aplikasi
require('dotenv').config({ quiet: true });
const mysql = require('mysql2/promise');

// Panel hosting mengisi DB_HOST, DB_DATABASE, DB_USERNAME, DB_PASSWORD.
// Di komputer sendiri dipakai DB_NAME dan DB_USER. Keduanya diterima.
const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 3306,
  user: process.env.DB_USERNAME || process.env.DB_USER,
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_DATABASE || process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: Number(process.env.DB_CONNECTION_LIMIT) || 10,
  queueLimit: 0,
});

module.exports = pool;
