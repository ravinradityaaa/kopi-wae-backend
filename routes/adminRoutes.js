const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// =====================================================================
// [AREA KERJA: RAVIN]
// =====================================================================
// router.get('/dashboard', adminController.getDashboardStats);
// router.get('/kategori', adminController.getAllKategori);
// router.get('/produk', adminController.getAllProdukAdmin);


// =====================================================================
// [AREA KERJA: RADIT]
// =====================================================================
// router.get('/pesanan', adminController.getAllPesanan);
// router.put('/pesanan/:id', adminController.updateStatusPesanan);
// router.get('/laporan', adminController.getLaporanPenjualan);

module.exports = router;