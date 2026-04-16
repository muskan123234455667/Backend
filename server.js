const authMiddleware = require('./middleware/authmidlleware');

const express=require("express");
const cors=require("cors");
app.use(cors());
app.use(express.json());

const authRoutes=require("./routes/auth");
app.use("/api/auth",authRoutes);

app.get("/profile", authMiddleware, (req, res) => {
    res.json({ message: "This is a protected route", user: req.user });
});

app.listen(5000,()=>
{
    console.log("Server is running on port 5000  http://localhost:5000");
});

const dotenv = require("dotenv");

dotenv.config();

const productRoutes = require("./routes/productRoutes");
const cartRoutes = require("./routes/cartRoutes");
const orderRoutes = require("./routes/orderRoutes");

const app = express();

app.use("/api/products", productRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/orders", orderRoutes);

app.get("/", (req, res) => {
  res.send("E-Commerce Backend API Running");
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});