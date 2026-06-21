const express = require('express');
const cors = require('cors');

// 1. IMPORT RUTE
const authRoutes = require('./routes/authRoutes');
const adminRoutes = require('./routes/adminRoutes'); 
const userRoutes = require('./routes/userRoutes');   

// 2. BIKIN MESIN EXPRESS-NYA DULU (Ini yang tadi hilang/salah tempat)
const app = express();
const PORT = 5000;

// 3. MIDDLEWARE
app.use(cors());
app.use(express.json());

// 4. DAFTARKAN RUTE (app.use baru boleh dipakai di sini ke bawah)
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes); 
app.use('/api/user', userRoutes);   

// Endpoint Test Dasar
app.get('/', (req, res) => {
  res.send('Server Kopi Wae API berjalan dengan baik!');
});

// 5. NYALAKAN SERVER
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});