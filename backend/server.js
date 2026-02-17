require("dotenv").config();
const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");
const { connectRedis } = require("./config/redis");

const productRoutes = require("./routes/productRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/products", productRoutes);
app.get("/seed-large", async (req, res) => {
    const Product = require("./models/Product");

    const total = 5000; // change to 10000 if you want

    const bulkData = [];

    for (let i = 1; i <= total; i++) {
        bulkData.push({
            title: `Product ${i}`,
            price: Math.floor(Math.random() * 10000),
            stock: Math.floor(Math.random() * 200),
            rating: (Math.random() * 5).toFixed(1)
        });
    }

    await Product.insertMany(bulkData);

    res.send(`${total} products inserted`);
});


const startServer = async () => {
    await connectDB();
    await connectRedis();

    app.listen(process.env.PORT, () => {
        console.log(`🚀 Server running on port ${process.env.PORT}`);
    });
};

startServer();
