const express = require("express");
const router = express.Router();
const ResumeResult = require("../models/ResumeResult");

// Auth middleware
const authMiddleware = require("../middleware/authMiddleware");

// GET /history (protected)
router.get("/", authMiddleware, async (req, res) => {
  try {
    const allResults = await ResumeResult.find().sort({ createdAt: -1 });
    res.json(allResults);
  } catch (err) {
    res.status(500).json({ error: "Server Error" });
  }
});

module.exports = router;
