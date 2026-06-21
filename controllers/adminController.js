const db = require('../config/db');

// =====================================================================
// [AREA KERJA: RAVIN] 
// Tugas: Dashboard Admin, Manajemen Produk (Kopi), Manajemen Kategori
// =====================================================================

const getDashboardStats = (req, res) => {
    // Siapkan 4 Query SQL berbeda
    // 1. Total Pendapatan (Hanya pesanan yang sudah selesai)
    const qPendapatan = "SELECT SUM(total_harga) AS total FROM TRANSAKSI WHERE status_pesanan = 'Selesai'";
    // 2. Total Pesanan
    const qPesanan = "SELECT COUNT(*) AS total FROM TRANSAKSI";
    // 3. Total Produk Kopi
    const qProduk = "SELECT COUNT(*) AS total FROM KOPI";
    // 4. Pesanan Terbaru (5 Transaksi terakhir beserta nama pelanggannya)
    const qTerbaru = `
        SELECT t.id_transaksi, u.user_name as pelanggan, t.total_harga, t.status_pesanan, t.tgl_transaksi 
        FROM TRANSAKSI t 
        JOIN USER u ON t.id_user = u.id_user 
        ORDER BY t.tgl_transaksi DESC 
        LIMIT 5
    `;

    // Karena menggunakan driver mysql bawaan, kita jalankan query secara berantai (Nested)
    db.query(qPendapatan, (err1, resPendapatan) => {
        db.query(qPesanan, (err2, resPesanan) => {
            db.query(qProduk, (err3, resProduk) => {
                db.query(qTerbaru, (err4, resTerbaru) => {
                    if (err1 || err2 || err3 || err4) {
                        console.error("Error Dashboard:", err1 || err2 || err3 || err4);
                        return res.status(500).json({ pesan: "Gagal mengambil data dashboard." });
                    }

                    // Gabungkan semua hasil dan kirim ke React
                    res.json({
                        pendapatan: resPendapatan[0].total || 0,
                        pesanan_baru: resPesanan[0].total || 0,
                        total_produk: resProduk[0].total || 0,
                        pesanan_terbaru: resTerbaru || []
                    });
                });
            });
        });
    });
};

// --- Manajemen Kategori ---
const getAllKategori = (req, res) => {
    db.query("SELECT * FROM KATEGORI", (err, results) => {
        if (err) return res.status(500).json({ pesan: "Error database" });
        res.json(results);
    });
};

const tambahKategori = (req, res) => {
    const { nama_kategori } = req.body;
    db.query("INSERT INTO KATEGORI (nama_kategori) VALUES (?)", [nama_kategori], (err, result) => {
        if (err) return res.status(500).json({ pesan: "Gagal menambah kategori" });
        res.status(201).json({ pesan: "Kategori ditambahkan!" });
    });
};

const editKategori = (req, res) => {
    const id = req.params.id;
    const { nama_kategori } = req.body;
    db.query("UPDATE KATEGORI SET nama_kategori = ? WHERE id_kategori = ?", [nama_kategori, id], (err, result) => {
        if (err) return res.status(500).json({ pesan: "Gagal mengupdate kategori" });
        res.json({ pesan: "Kategori diupdate!" });
    });
};

const hapusKategori = (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM KATEGORI WHERE id_kategori = ?", [id], (err, result) => {
        if (err) return res.status(500).json({ pesan: "Gagal menghapus kategori" });
        res.json({ pesan: "Kategori dihapus!" });
    });
};


// --- Manajemen Produk (Kopi) ---
const getAllProdukAdmin = (req, res) => {
    const sql = `
        SELECT KOPI.*, KATEGORI.nama_kategori 
        FROM KOPI 
        JOIN KATEGORI ON KOPI.id_kategori = KATEGORI.id_kategori
        ORDER BY KOPI.id_kopi DESC`;
    
    db.query(sql, (err, results) => {
        if (err) {
            console.error("Gagal mengambil data produk:", err);
            return res.status(500).json({ pesan: "Error saat mengambil data produk" });
        }
        res.json(results);
    });
};

const tambahProduk = (req, res) => {
    const { id_kategori, nama_kopi, harga_kopi, stok, stok_minimal } = req.body;
    const sql = "INSERT INTO KOPI (id_kategori, nama_kopi, harga_kopi, stok, stok_minimal) VALUES (?, ?, ?, ?, ?)";
    
    db.query(sql, [id_kategori, nama_kopi, harga_kopi, stok, stok_minimal], (err, result) => {
        if (err) {
            console.error("Gagal menambah produk:", err);
            return res.status(500).json({ pesan: "Gagal menambah produk ke database." });
        }
        res.status(201).json({ pesan: "Produk berhasil ditambahkan!" });
    });
};

const editProduk = (req, res) => {
    const id = req.params.id;
    const { id_kategori, nama_kopi, harga_kopi, stok, stok_minimal } = req.body;
    const sql = "UPDATE KOPI SET id_kategori=?, nama_kopi=?, harga_kopi=?, stok=?, stok_minimal=? WHERE id_kopi=?";
    
    db.query(sql, [id_kategori, nama_kopi, harga_kopi, stok, stok_minimal, id], (err, result) => {
        if (err) {
            console.error("Gagal mengupdate produk:", err);
            return res.status(500).json({ pesan: "Gagal mengupdate produk." });
        }
        res.json({ pesan: "Produk diupdate!" });
    });
};

const hapusProduk = (req, res) => {
    const id = req.params.id;
    db.query("DELETE FROM KOPI WHERE id_kopi = ?", [id], (err, result) => {
        if (err) {
            console.error("Gagal menghapus produk:", err);
            return res.status(500).json({ pesan: "Gagal menghapus produk." });
        }
        res.json({ pesan: "Produk dihapus!" });
    });
};

// =====================================================================
// [AREA KERJA: RADIT]
// =====================================================================
const getAllPesanan = (req, res) => { res.send("API Get Semua Pesanan belum dibuat"); };
const updateStatusPesanan = (req, res) => { res.send("API Update Status Pesanan belum dibuat"); };
const getLaporanPenjualan = (req, res) => { res.send("API Get Laporan Penjualan belum dibuat"); };


// =====================================================================
// SATU-SATUNYA PINTU KELUAR (MODULE.EXPORTS)
// =====================================================================
module.exports = {
    getDashboardStats, 
    
    // Fungsi Kategori
    getAllKategori, 
    tambahKategori, 
    editKategori, 
    hapusKategori,
    
    // Fungsi Produk
    getAllProdukAdmin, 
    tambahProduk, 
    editProduk, 
    hapusProduk,
    
    // Fungsi Pesanan & Laporan
    getAllPesanan, 
    updateStatusPesanan, 
    getLaporanPenjualan 
};