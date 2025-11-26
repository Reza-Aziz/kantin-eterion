const express = require("express");
const router = express.Router();
const Menu = require("../models/Menu");
const auth = require("../middleware/auth");
const role = require("../middleware/role");
const upload = require("../middleware/upload");

// Create menu - seller only
router.post("/", auth, role("seller"), upload.single("image"), async (req, res) => {
  try {
    const { name, description, price } = req.body;
    if (!name || !price || !req.file) return res.status(400).json({ message: "Name, price and image are required" });
    const menu = new Menu({
      sellerId: req.user._id,
      name,
      description,
      price: Number(price),
      imageUrl: `/uploads/${req.file.filename}`,
    });
    await menu.save();
    res.status(201).json(menu);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get all menus (public) optional query sellerId
router.get("/", async (req, res) => {
  try {
    const { sellerId } = req.query;
    const filter = sellerId ? { sellerId } : {};
    const menus = await Menu.find(filter).populate("sellerId", "name");
    res.json(menus);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Get my menus - seller only
router.get("/my-menu", auth, role("seller"), async (req, res) => {
  try {
    const menus = await Menu.find({ sellerId: req.user._id });
    res.json(menus);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Update menu - seller only
router.put("/:id", auth, role("seller"), upload.single("image"), async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: "Menu not found" });
    if (menu.sellerId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not your menu" });
    const { name, description, price } = req.body;
    if (name) menu.name = name;
    if (description) menu.description = description;
    if (price) menu.price = Number(price);
    if (req.file) menu.imageUrl = `/uploads/${req.file.filename}`;
    await menu.save();
    res.json(menu);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Delete menu - seller only
router.delete("/:id", auth, role("seller"), async (req, res) => {
  try {
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: "Menu not found" });
    if (menu.sellerId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not your menu" });
    await Menu.findByIdAndDelete(req.params.id);
    res.json({ message: "Menu deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// Toggle availability
router.patch("/:id/availability", auth, role("seller"), async (req, res) => {
  try {
    const { isAvailable } = req.body;
    const menu = await Menu.findById(req.params.id);
    if (!menu) return res.status(404).json({ message: "Menu not found" });
    if (menu.sellerId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not your menu" });
    menu.isAvailable = Boolean(isAvailable);
    await menu.save();
    res.json(menu);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
