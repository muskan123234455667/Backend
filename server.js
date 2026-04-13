const authMiddleware = require('./middleware/authmidlleware');

const express=require("express");
const cors=require("cors");
const app = express();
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