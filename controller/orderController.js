const db = require("../config/db");

exports.addToCart = (req, res) => {
  const { userId, productId, quantity } = req.body;

  const sql = "INSERT INTO cart (user_id, product_id, quantity) VALUES (?, ?, ?)";
  db.query(sql, [userId, productId, quantity], (err, result) => {
    if (err) {
      return res.status(500).json({ message: "Error adding to cart", error: err });
    }
    res.status(201).json({ message: "Product added to cart", result });
  });
};

exports.getCartByUser = (req, res) => {
  const { userId } = req.params;

  const sql = `
    SELECT cart.id, cart.user_id, cart.quantity, products.name, products.price
    FROM cart
    JOIN products ON cart.product_id = products.id
    WHERE cart.user_id = ?
  `;

  db.query(sql, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching cart", error: err });
    }
    res.status(200).json(results);
  });
};