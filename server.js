const express = require('express');
const app = express();

// Middleware CORS
// Digunakan agar frontend (HTML/JS) boleh mengakses API dari server Node.js
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*'); 
    // Mengizinkan semua origin mengakses API

    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    // Mengizinkan metode CRUD digunakan

    res.header('Access-Control-Allow-Headers', 'Content-Type');
    // Mengizinkan pengiriman data JSON

    next();
});

// Middleware untuk membaca data JSON dari body request
app.use(express.json());

// Middleware untuk mengakses file frontend (HTML, CSS, JS)
app.use(express.static('.'));

// Data mahasiswa disimpan sementara di server (tanpa database)
let dataMahasiswa = [
    { id: 1, nama: 'Aisyah', Nim: '22315043'},
    {id: 2, nama: 'Aya', Nim: '22315023'},
];

// ID otomatis untuk data baru
let nextId = 3;

// READ
// Digunakan untuk mengambil dan menampilkan semua data mahasiswa
app.get('/api', (req, res) => 
    res.json(dataMahasiswa)
);

// CREATE
// Digunakan untuk menambahkan data mahasiswa baru
app.post('/api', (req, res) => {
    const d = { id: nextId++, ...req.body };
    // Membuat data baru dengan ID otomatis

    dataMahasiswa.push(d);
    // Menyimpan data ke array

    res.json(d);
    // Mengirim data baru ke frontend
});

// UPDATE
// Digunakan untuk mengubah data mahasiswa berdasarkan ID
app.put('/api/:id', (req, res) => {
    const i = dataMahasiswa.findIndex(m => m.id == req.params.id);
    // Mencari index data berdasarkan ID

    dataMahasiswa[i] = { id: +req.params.id, ...req.body };
    // Mengganti data lama dengan data baru

    res.json(dataMahasiswa[i]);
    // Mengirim data yang sudah diupdate
});

// DELETE
// Digunakan untuk menghapus data mahasiswa berdasarkan ID
app.delete('/api/:id', (req, res) => {
    const i = dataMahasiswa.findIndex(m => m.id == req.params.id);
    // Mencari index data yang akan dihapus

    res.json(dataMahasiswa.splice(i, 1)[0]);
    // Menghapus data dan mengirim data yang dihapus
});

// Menjalankan server pada port 3000
app.listen(3000, () => 
    console.log('Server: http://localhost:3000')
);
