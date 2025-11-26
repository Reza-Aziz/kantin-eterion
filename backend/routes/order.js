const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const Menu = require("../models/Menu");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

// helper to generate order number like #A001
async function generateOrderNumber() {
  const last = await Order.findOne().sort({ createdAt: -1 }).exec();
  if (!last) return "#A001";
  const prev = last.orderNumber || "#A000";
  const num = parseInt(prev.replace(/[^0-9]/g, ""), 10) || 0;
  const next = (num + 1).toString().padStart(3, "0");
  return `#A${next}`;
}

// POST /api/order - buyer only
router.post("/", auth, role("buyer"), async (req, res) => {
  try {
    const { sellerId, items, totalPrice } = req.body;
    if (!sellerId || !items || !items.length || !totalPrice) return res.status(400).json({ message: "Invalid order data" });
    // basic validation: check availability
    for (const it of items) {
      const menu = await Menu.findById(it.menuId);
      if (!menu) return res.status(400).json({ message: `Menu not found: ${it.menuName || it.menuId}` });
      if (!menu.isAvailable) return res.status(400).json({ message: `Menu not available: ${menu.name}` });
    }
    const orderNumber = await generateOrderNumber();
    const order = new Order({ orderNumber, buyerId: req.user._id, sellerId, items, totalPrice, status: "pending" });
    await order.save();
    res.status(201).json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/order/my-orders - buyer only
router.get("/my-orders", auth, role("buyer"), async (req, res) => {
  try {
    const { status } = req.query;
    let filter = { buyerId: req.user._id };
    if (status === "active") filter.status = { $in: ["pending", "cooking", "ready"] };
    else if (status === "completed") filter.status = "completed";
    const orders = await Order.find(filter).populate("sellerId", "name").sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// GET /api/order/incoming - seller only
router.get("/incoming", auth, role("seller"), async (req, res) => {
  try {
    const { status } = req.query;
    let filter = { sellerId: req.user._id };
    if (status) filter.status = status;
    const orders = await Order.find(filter).populate("buyerId", "name email").sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PATCH /api/order/:id/status - seller update status to cooking|ready
router.patch("/:id/status", auth, role("seller"), async (req, res) => {
  try {
    const { status } = req.body;
    if (!["cooking", "ready"].includes(status)) return res.status(400).json({ message: "Invalid status" });
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.sellerId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not your order" });
    order.status = status;
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// PATCH /api/order/:id/complete - buyer marks completed
router.patch("/:id/complete", auth, role("buyer"), async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: "Order not found" });
    if (order.buyerId.toString() !== req.user._id.toString()) return res.status(403).json({ message: "Not your order" });
    order.status = "completed";
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
