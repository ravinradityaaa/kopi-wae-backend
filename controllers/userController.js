const db = require('../config/db');

// =====================================================================
// [AREA KERJA: AGUNG]
// Tugas: Beranda (Highlight Produk), Menu Produk (Semua Produk)
// =====================================================================

const getBerandaProduk = (req, res) => {
    // TODO: Agung - Bikin query ambil beberapa kopi untuk highlight beranda
    res.send("API Beranda Produk belum dibuat");
};

const getMenuProduk = (req, res) => {
    // TODO: Agung - Bikin query ambil semua kopi untuk halaman list produk
    res.send("API Menu Produk belum dibuat");
};

// =====================================================================
// [AREA KERJA: AZIS]
// Tugas: Detail Produk, Keranjang
// =====================================================================

const getDetailProduk = (req, res) => {
    // TODO: Azis - Bikin query ambil 1 produk berdasarkan id_kopi
    res.send("API Detail Produk belum dibuat");
};

const getKeranjangUser = (req, res) => {
    // TODO: Azis - Bikin query ambil ITEM_KERANJANG berdasarkan id_user
    res.send("API Get Keranjang belum dibuat");
};

const addToKeranjang = (req, res) => {
    // TODO: Azis - Bikin query insert ke KERANJANG & ITEM_KERANJANG
    res.send("API Add to Keranjang belum dibuat");
};

// =====================================================================
// [AREA KERJA: REHAN]
// Tugas: Checkout, History Transaksi, Profil User
// =====================================================================

const prosesCheckout = (req, res) => {
    // TODO: Rehan - Pindah data ITEM_KERANJANG ke DETAIL_TRANSAKSI lalu hapus keranjang
    res.send("API Proses Checkout belum dibuat");
};

const getHistoryTransaksi = (req, res) => {
    // TODO: Rehan - Bikin query ambil TRANSAKSI berdasarkan id_user
    res.send("API History Transaksi belum dibuat");
};

const getProfilUser = (req, res) => {
    // TODO: Rehan - Bikin query ambil data USER berdasarkan id_user
    res.send("API Profil User belum dibuat");
};

module.exports = {
    getBerandaProduk, getMenuProduk,             // <- Punya Agung
    getDetailProduk, getKeranjangUser, addToKeranjang, // <- Punya Azis
    prosesCheckout, getHistoryTransaksi, getProfilUser // <- Punya Rehan
};