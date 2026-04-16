const db = require("../config/db");

exports.addProduct = (req, res) => {
  const { name, description, price, stock } = req.body;

  const sql = "INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, description, price, stock], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error adding product", error: err });
    }
    res.status(201).json({ message: "Product added successfully", result });
  });
};

exports.getAllProducts = (req, res) => {
  const sql = "SELECT * FROM products";
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching products", error: err });
    }
    res.status(200).json(results);
  });
};