const db = require('../config/db');

// =====================================================================
// [AREA KERJA: RAVIN] 
// Tugas: Dashboard Admin, Manajemen Produk (Kopi), Manajemen Kategori
// =====================================================================

const getDashboardStats = (req, res) => {
    // TODO: Ravin - Bikin query untuk ambil total pesanan, total produk, dll
    res.send("API Dashboard Admin belum dibuat");
};

// --- Manajemen Kategori ---
const getAllKategori = (req, res) => {
    // TODO: Ravin - Bikin query select dari tabel KATEGORI
    res.send("API Get Semua Kategori belum dibuat");
};

// --- Manajemen Produk (Kopi) ---
const getAllProdukAdmin = (req, res) => {
    // TODO: Ravin - Bikin query select dari tabel KOPI (join KATEGORI)
    res.send("API Get Semua Produk (Admin) belum dibuat");
};

// =====================================================================
// [AREA KERJA: RADIT]
// Tugas: Manajemen Pesanan, Laporan Penjualan
// =====================================================================

// --- Manajemen Pesanan ---
const getAllPesanan = (req, res) => {
    // TODO: Radit - Bikin query select dari tabel TRANSAKSI & DETAIL_TRANSAKSI
    res.send("API Get Semua Pesanan belum dibuat");
};

const updateStatusPesanan = (req, res) => {
    // TODO: Radit - Bikin query update status_pesanan di tabel TRANSAKSI
    res.send("API Update Status Pesanan belum dibuat");
};

// --- Laporan Penjualan ---
const getLaporanPenjualan = (req, res) => {
    // TODO: Radit - Bikin query rekap total penjualan per tanggal/bulan
    res.send("API Get Laporan Penjualan belum dibuat");
};

// Export semua fungsi agar bisa dipakai di routes
module.exports = {
    getDashboardStats, getAllKategori, getAllProdukAdmin, // <- Punya Ravin
    getAllPesanan, updateStatusPesanan, getLaporanPenjualan // <- Punya Radit
};