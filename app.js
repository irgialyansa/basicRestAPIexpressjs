const express = require('express');
const app = express();
const port = 3000;

// Middleware untuk memparsing body JSON
app.use(express.json());

// Data Dummy Awal
let students = [
  { id: 1, nama: "Andi", jurusan: "Informatika" },
  { id: 2, nama: "Budi", jurusan: "Sistem Informasi" },
  { id: 3, nama: "Citra", jurusan: "Teknik Komputer" },
];

// 1. Home Endpoint
app.get('/', (req, res) => {
  res.send('API Mahasiswa berjalan');
});

// 2. GET Semua Mahasiswa
app.get('/students', (req, res) => {
  res.json(students);
});

// 3. GET Mahasiswa Berdasarkan ID
app.get('/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const student = students.find(s => s.id === studentId);

  if (!student) {
    return res.status(404).send('Mahasiswa tidak ditemukan');
  }

  res.json(student);
});

// 4. POST Tambah Mahasiswa
app.post('/students', (req, res) => {
  const { nama, jurusan } = req.body;
  
  // Mencari ID baru (ID tertinggi saat ini + 1)
  const newId = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;

  const newStudent = {
    id: newId,
    nama: nama,
    jurusan: jurusan
  };

  students.push(newStudent);
  res.status(201).json({
    message: "Mahasiswa berhasil ditambahkan",
    data: newStudent
  });
});

// 5. PUT Update Mahasiswa
app.put('/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const { nama, jurusan } = req.body;

  const studentIndex = students.findIndex(s => s.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).send('Mahasiswa tidak ditemukan');
  }

  // Update data
  students[studentIndex].nama = nama;
  students[studentIndex].jurusan = jurusan;

  res.json({
    message: "Data mahasiswa berhasil diperbarui",
    data: students[studentIndex]
  });
});

// 6. DELETE Mahasiswa
app.delete('/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id);
  const studentIndex = students.findIndex(s => s.id === studentId);

  if (studentIndex === -1) {
    return res.status(404).send('Mahasiswa tidak ditemukan');
  }

  // Menghapus data dari array
  const deletedStudent = students.splice(studentIndex, 1);

  res.json({
    message: "Mahasiswa berhasil dihapus",
    data: deletedStudent[0]
  });
});

// Menjalankan server
app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});