const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// 1. Cấu hình kết nối phpMyAdmin (Đảm bảo bạn đã tạo database 'gift_db')
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // Mặc định của XAMPP thường để trống
  database: 'gift_management'
});

db.connect(err => {
  if (err) {
    console.error("Lỗi kết nối MySQL: " + err.message);
  } else {
    console.log("Đã kết nối MySQL thành công!");
  }
});

// --- CÁC API PHỤC VỤ ĐỀ THI ---

// API 1: Lấy danh sách (Màn hình 1)
app.get('/api/products', (req, res) => {
  db.query('SELECT * FROM gift_sets', (err, results) => {
    if (err) res.status(500).send(err);
    else res.json(results);
  });
});

// API 2: Xem chi tiết (Màn hình 2)
app.get('/api/products/:id', (req, res) => {
  db.query('SELECT * FROM gift_sets WHERE id = ?', [req.params.id], (err, results) => {
    if (err) res.status(500).send(err);
    else res.json(results[0]);
  });
});

// API 3: Thêm mới (Màn hình 3)
app.post('/api/products', (req, res) => {
  const { name, price, description } = req.body;
  db.query('INSERT INTO gift_sets (name, price, description) VALUES (?, ?, ?)', 
  [name, price, description], (err, result) => {
    if (err) res.status(500).send(err);
    else res.json({ id: result.insertId });
  });
});

// API 4: Cập nhật (Màn hình 4)
app.put('/api/products/:id', (req, res) => {
  const { name, price, description } = req.body;
  db.query('UPDATE gift_sets SET name=?, price=?, description=? WHERE id=?', 
  [name, price, description, req.params.id], (err) => {
    if (err) res.status(500).send(err);
    else res.json({ message: "Updated" });
  });
});

// API 5: Xóa (Màn hình 5)
app.delete('/api/products/:id', (req, res) => {
  db.query('DELETE FROM gift_sets WHERE id = ?', [req.params.id], (err) => {
    if (err) res.status(500).send(err);
    else res.json({ message: "Deleted" });
  });
});

app.listen(5000, () => console.log('Backend đang chạy tại port 5000...'));