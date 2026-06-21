const express = require('express');
const cors = require('cors');

// Import semua rute di sini
const authRoutes = require('./routes/authRoutes');
// const adminRoutes = require('./routes/adminRoutes'); // Nanti di-uncomment kalau file-nya sudah ada
// const userRoutes = require('./routes/userRoutes');   // Nanti di-uncomment kalau file-nya sudah ada

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Daftarkan kelompok rute (Endpoint)
app.use('/api/auth', authRoutes);
// app.use('/api/admin', adminRoutes); // Tempat kamu bekerja nanti
// app.use('/api/user', userRoutes);   // Tempat temanmu bekerja nanti

// Cek apakah server hidup
app.get('/', (req, res) => {
  res.send('Server Kopi Wae API berjalan dengan baik!');
});

app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});