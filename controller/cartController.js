const db = require("../config/db");

exports.placeOrder = (req, res) => {
  const { userId } = req.params;

  const cartSql = `
    SELECT cart.product_id, cart.quantity, products.name, products.price, products.stock
    FROM cart
    JOIN products ON cart.product_id = products.id
    WHERE cart.user_id = ?
  `;

  db.query(cartSql, [userId], (err, cartItems) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching cart items", error: err });
    }

    if (cartItems.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    for (let item of cartItems) {
      if (item.stock < item.quantity) {
        return res.status(400).json({
          message: `Insufficient stock for product ${item.name}`
        });
      }
    }

    const orderValues = cartItems.map(item => [
      userId,
      item.product_id,
      item.name,
      item.quantity,
      item.price * item.quantity
    ]);

    const orderSql = `
      INSERT INTO orders (user_id, product_id, product_name, quantity, total_price)
      VALUES ?
    `;

    db.query(orderSql, [orderValues], (err, orderResult) => {
      if (err) {
        return res.status(500).json({ message: "Error placing order", error: err });
      }

      cartItems.forEach(item => {
        const updateStockSql = "UPDATE products SET stock = stock - ? WHERE id = ?";
        db.query(updateStockSql, [item.quantity, item.product_id]);
      });

      const deleteCartSql = "DELETE FROM cart WHERE user_id = ?";
      db.query(deleteCartSql, [userId]);

      res.status(201).json({ message: "Order placed successfully" });
    });
  });
};

exports.getOrdersByUser = (req, res) => {
  const { userId } = req.params;

  const sql = "SELECT * FROM orders WHERE user_id = ?";
  db.query(sql, [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ message: "Error fetching orders", error: err });
    }
    res.status(200).json(results);
  });
};