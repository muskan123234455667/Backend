const express = require("express");
const router = express.Router();
const orderController = require("../controllers/orderController");

router.post("/place/:userId", orderController.placeOrder);
router.get("/:userId", orderController.getOrdersByUser);

module.exports = router;