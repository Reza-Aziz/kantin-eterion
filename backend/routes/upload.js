const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const upload = require("../middleware/upload");

// POST /api/upload - protected
router.post("/", auth, upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });

  const imageUrl = `/uploads/${req.file.filename}`;
  const baseUrl = `${req.protocol}://${req.get("host")}`;
  const fullUrl = `${baseUrl}${imageUrl}`;

  res.json({
    success: true,
    imageUrl, // relative path
    fullUrl, // absolute URL
    filename: req.file.filename,
  });
});

module.exports = router;
