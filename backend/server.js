require("dotenv").config();
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

const app = express();

// Pastikan folder uploads ada
const uploadsDir = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
  console.log("Folder uploads created");
}

// Middlewares
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Routes
const authRoutes = require("./routes/auth");
const menuRoutes = require("./routes/menu");
const orderRoutes = require("./routes/order");
const uploadRoutes = require("./routes/upload");

app.use("/api/auth", authRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/order", orderRoutes);
app.use("/api/upload", uploadRoutes);

// Basic health
app.get("/api/health", (req, res) => res.json({ ok: true }));

// Clear database endpoint - DEVELOPMENT ONLY
app.delete("/api/clear-db", async (req, res) => {
  try {
    const Menu = require("./models/Menu");
    const Order = require("./models/Order");
    await Menu.deleteMany({});
    await Order.deleteMany({});
    res.json({ message: "Database cleared successfully! All menus and orders deleted." });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: err.message || "Server Error" });
});

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    // support new env name `atlas_URL` but fall back to MONGO_URI for compatibility
    const mongoUri = process.env.atlas_URL || process.env.MONGO_URI;
    if (!mongoUri) throw new Error("MongoDB connection string not set in environment (atlas_URL or MONGO_URI)");
    await mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log("Connected to MongoDB");
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  } catch (err) {
    console.error("Failed to start server:", err.message || err);
    process.exit(1);
  }
}

start();
