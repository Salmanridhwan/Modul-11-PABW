-- Basis data proyek induk Sistem Inventaris Barang untuk Modul 9 (Node.js)
-- Struktur mengikuti proyek Laravel db_inventaris_l13uji (Modul 1-6).
DROP TABLE IF EXISTS barang_pemasok;
DROP TABLE IF EXISTS pemasok;
DROP TABLE IF EXISTS barang;
DROP TABLE IF EXISTS kategori;
DROP TABLE IF EXISTS users;

CREATE TABLE kategori (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    nama_kategori VARCHAR(100) NOT NULL,
    keterangan    VARCHAR(255) DEFAULT NULL
);

CREATE TABLE barang (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    kode_barang VARCHAR(20)  NOT NULL UNIQUE,
    nama_barang VARCHAR(150) NOT NULL,
    id_kategori INT          NOT NULL,
    stok        INT          NOT NULL DEFAULT 0,
    satuan      VARCHAR(20)  NOT NULL DEFAULT 'unit',
    harga       DECIMAL(12,2) NOT NULL DEFAULT 0.00,
    created_at  TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    deleted_at  TIMESTAMP    NULL DEFAULT NULL,
    CONSTRAINT fk_barang_kategori FOREIGN KEY (id_kategori) REFERENCES kategori(id)
);

CREATE TABLE users (
    id         INT AUTO_INCREMENT PRIMARY KEY,
    name       VARCHAR(100) NOT NULL,
    email      VARCHAR(100) NOT NULL UNIQUE,
    password   VARCHAR(255) NOT NULL,
    is_admin   TINYINT(1)   NOT NULL DEFAULT 0,
    created_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP    DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO kategori (nama_kategori, keterangan) VALUES
('Alat Tulis',   'Perlengkapan tulis kantor'),
('Elektronik',   'Perangkat elektronik dan aksesorisnya'),
('Rumah Tangga', 'Perlengkapan kebersihan dan rumah tangga');

INSERT INTO barang (kode_barang, nama_barang, id_kategori, stok, satuan, harga) VALUES
('BRG-001', 'Kertas HVS A4',        1,  25, 'rim',    55000.00),
('BRG-002', 'Pulpen Gel Hitam',     1, 120, 'pcs',     3500.00),
('BRG-003', 'Tinta Printer 664',    2,  10, 'botol',  89000.00),
('BRG-004', 'Kabel HDMI 1.5 m',     2,   7, 'pcs',    45000.00),
('BRG-005', 'Sabun Cuci Lantai',    3,  40, 'botol',  18000.00),
('BRG-006', 'Map Plastik F4',       1,  30, 'pak',    32000.00),
('BRG-007', 'Spidol Papan Tulis',   1,  18, 'pcs',     9500.00),
('BRG-008', 'Lakban Bening',        1,  22, 'roll',   12000.00),
('BRG-009', 'Kertas Continuous',    1,   6, 'box',   145000.00),
('BRG-010', 'Mouse Wireless',       2,   9, 'pcs',   125000.00),
('BRG-011', 'Flashdisk 32 GB',      2,   5, 'pcs',    98000.00),
('BRG-012', 'Toner Printer 85A',    2,   4, 'buah',  780000.00),
('BRG-013', 'Lampu LED 12 W',       2,  16, 'pcs',    42000.00),
('BRG-014', 'Sapu Ijuk',            3,  20, 'buah',   25000.00),
('BRG-015', 'Pengki Plastik',       3,  11, 'buah',   15000.00),
('BRG-016', 'Pewangi Ruangan',      3,  24, 'botol',  22000.00),
('BRG-017', 'Keset Kaki',           3,  45, 'lembar', 28000.00),
('BRG-018', 'Tempat Sampah',        3,  12, 'buah',   38000.00),
('BRG-019', 'Stabilo Kuning',       1,  14, 'pcs',    11000.00);

INSERT INTO users (name, email, password, is_admin) VALUES
('Rani Administrator', 'admin@inventaris.test', '$2y$12$contohhashadmin', 1),
('Budi Staf Gudang',   'staf@inventaris.test',  '$2y$12$contohhashstaf',  0),
('Sari Staf Gudang',   'sari@inventaris.test',  '$2y$12$contohhashsari',  0),
('Dedi Staf Gudang',   'dedi@inventaris.test',  '$2y$12$contohhashdedi',  0);
