import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";

import Category from "./models/Category.js";
import Product from "./models/Product.js";

dotenv.config();

const app = express();
app.use(express.json());

// --- Подключение к MongoDB ---
async function startDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL);
        console.log("MongoDB connected");
    } catch (err) {
        console.error(" MongoDB error:", err);
        process.exit(1);
    }
}
startDB();


// пост-категории
app.post("/categories", async (req, res) => {
    try {
        const category = await Category.create(req.body);
        res.status(201).json(category);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// пост-продукты
app.post("/products", async (req, res) => {
    try {
        const product = await Product.create(req.body);
        res.status(201).json(product);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// гет-продукты
app.get("/products", async (req, res) => {
    try {
        const products = await Product.find().populate("category");
        res.json(products);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

//серв
const PORT = 3000;
app.listen(PORT, () => console.log(`Сервер звпущен на порту ${PORT}`));
