const express = require('express');
const app = express();

app.use(express.json());

const logging = require('./middleware/logging');
app.use(logging);

const validasiProduk = require('./middleware/validasiProduk');
const auth = require('./middleware/auth');

let produk = [
  { id: 1, nama_produk: "Laptop", jml_stock: 10, harga: 7000000 }
];

app.get('/produk', (req, res) => {
  res.json(produk);
});

app.post('/produk', validasiProduk, (req, res) => {
  const { nama_produk, jml_stock, harga } = req.body;
  const newProduk = {
    id: produk.length + 1,
    nama_produk: nama_produk || req.body.nama,
    jml_stock,
    harga
  };
  produk.push(newProduk);
  res.status(201).json({ message: "Produk berhasil ditambahkan", data: newProduk });
});

app.delete('/produk/:id', auth, (req, res) => {
  const id = parseInt(req.params.id);
  produk = produk.filter(p => p.id !== id);
  res.json({ message: `Produk dengan ID ${id} berhasil dihapus` });
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});