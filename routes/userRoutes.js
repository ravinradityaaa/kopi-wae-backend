const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// =====================================================================
// [AREA KERJA: AGUNG]
// =====================================================================
// router.get('/beranda', userController.getBerandaProduk);
// router.get('/menu', userController.getMenuProduk);


// =====================================================================
// [AREA KERJA: AZIS]
// =====================================================================
// router.get('/produk/:id', userController.getDetailProduk);
// router.get('/keranjang/:id_user', userController.getKeranjangUser);
// router.post('/keranjang', userController.addToKeranjang);


// =====================================================================
// [AREA KERJA: REHAN]
// =====================================================================
// router.post('/checkout', userController.prosesCheckout);
// router.get('/history/:id_user', userController.getHistoryTransaksi);
// router.get('/profil/:id_user', userController.getProfilUser);

module.exports = router;