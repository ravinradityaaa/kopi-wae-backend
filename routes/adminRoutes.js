const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// =====================================================================
// [AREA KERJA: RAVIN]
// =====================================================================

// Tambahkan ini di bagian atas rute Kategori
router.get('/dashboard', adminController.getDashboardStats);

// Rute Manajemen Kategori
router.get('/kategori', adminController.getAllKategori);
router.post('/kategori', adminController.tambahKategori);
router.put('/kategori/:id', adminController.editKategori);
router.delete('/kategori/:id', adminController.hapusKategori);

// Rute Produk Kopi
router.get('/produk', adminController.getAllProdukAdmin);
router.post('/produk', adminController.tambahProduk);       // <-- Rute untuk Create
router.put('/produk/:id', adminController.editProduk);      // <-- Rute untuk Update
router.delete('/produk/:id', adminController.hapusProduk);  // <-- Rute untuk Delete


// =====================================================================
// [AREA KERJA: RADIT]
// =====================================================================
// router.get('/pesanan', adminController.getAllPesanan);
// router.put('/pesanan/:id', adminController.updateStatusPesanan);
// router.get('/laporan', adminController.getLaporanPenjualan);

module.exports = router;