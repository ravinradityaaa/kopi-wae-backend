const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// 1. Koneksi ke Database buatan temanmu
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      
  password: '',      
  database: 'db_kopi_wae' // Pastikan nama databasenya benar
});

db.connect((err) => {
  if (err) throw err;
  console.log('✅ Mantap! Terhubung ke database db_kopi_wae.');
});

// ==========================================
// API 1: REGISTER (DAFTAR AKUN BARU)
// ==========================================
app.post('/api/register', (req, res) => {
  // Kita sesuaikan dengan kolom di tabel USER
  const { user_name, email, password } = req.body;
  const role = 'user'; // Default akun yang daftar adalah 'user'

  const sql = "INSERT INTO USER (user_name, email, password, role) VALUES (?, ?, ?, ?)";
  
  db.query(sql, [user_name, email, password, role], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ pesan: "Gagal mendaftar. Username/Email mungkin sudah terpakai." });
    }
    res.status(201).json({ pesan: "Registrasi berhasil! Silakan login." });
  });
});

// ==========================================
// API 2: LOGIN AKUN
// ==========================================
app.post('/api/login', (req, res) => {
  const { email_atau_username, password } = req.body;

  // Cek apakah data cocok di tabel USER (Bisa login pakai email ATAU username)
  const sql = "SELECT * FROM USER WHERE (email = ? OR user_name = ?) AND password = ?";
  
  db.query(sql, [email_atau_username, email_atau_username, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ pesan: "Terjadi kesalahan di server." });
    }

    if (results.length > 0) {
      const userData = results[0]; // Ambil data user yang berhasil login
      res.json({
        pesan: `Selamat datang, ${userData.user_name}!`,
        role: userData.role,
        user_name: userData.user_name
      });
    } else {
      res.status(401).json({ pesan: "Username/Email atau Password salah!" });
    }
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});