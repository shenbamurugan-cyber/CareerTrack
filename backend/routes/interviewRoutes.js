
const express = require("express");
const router = express.Router();

const Interview = require("../models/Interview.js");
const protect = require("../middleware/authMiddleware");

// GET - View all interviews
router.get("/", protect, async (req, res) => {
  try {
    const interviews = await Interview.find({ user: req.user })
      .sort({ date: 1 });

    res.json(interviews);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// POST - Add interview
router.post("/", protect, async (req, res) => {
  try {
    const interview = await Interview.create({
      ...req.body,
      user: req.user,
    });

    res.status(201).json(interview);
  } catch (error) {
    console.error("Interview Save Error:", error);

    res.status(400).json({ message: error.message });
  }
});

// PUT - Update interview
router.put("/:id", protect, async (req, res) => {
  try {
    const interview = await Interview.findOneAndUpdate(
      { _id: req.params.id, user: req.user },
      req.body,
      { new: true, runValidators: true }
    );

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.json(interview);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// DELETE - Delete interview
router.delete("/:id", protect, async (req, res) => {
  try {
    const interview = await Interview.findOneAndDelete({
      _id: req.params.id,
      user: req.user,
    });

    if (!interview) {
      return res.status(404).json({ message: "Interview not found" });
    }

    res.json({ message: "Interview deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
