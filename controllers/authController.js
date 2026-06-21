const db = require('../config/db'); // Memanggil koneksi database

// --- LOGIKA REGISTER ---
const register = (req, res) => {
  const { user_name, email, password } = req.body;
  const role = 'user'; 

  const sql = "INSERT INTO USER (user_name, email, password, role) VALUES (?, ?, ?, ?)";
  
  db.query(sql, [user_name, email, password, role], (err, result) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ pesan: "Gagal mendaftar. Username/Email mungkin sudah terpakai." });
    }
    res.status(201).json({ pesan: "Registrasi berhasil! Silakan login." });
  });
};

// --- LOGIKA LOGIN ---
const login = (req, res) => {
  const { email_atau_username, password } = req.body;

  const sql = "SELECT * FROM USER WHERE (email = ? OR user_name = ?) AND password = ?";
  
  db.query(sql, [email_atau_username, email_atau_username, password], (err, results) => {
    if (err) {
      console.error(err);
      return res.status(500).json({ pesan: "Terjadi kesalahan di server." });
    }

    if (results.length > 0) {
      const userData = results[0]; 
      res.json({
        pesan: `Selamat datang, ${userData.user_name}!`,
        role: userData.role,
        user_name: userData.user_name
      });
    } else {
      res.status(401).json({ pesan: "Username/Email atau Password salah!" });
    }
  });
};

// Mengekspor fungsi agar bisa dipakai di file routes
module.exports = { register, login };