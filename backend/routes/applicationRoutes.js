const express = require("express");
const router = express.Router();
const protect = require("../middleware/authMiddleware");
const Application = require("../models/Application");

// GET - View all applications
router.get("/", protect, async (req, res) => {
    try {
        const applications = await Application.find({ user: req.user });
        res.json(applications);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST - Add new application
router.post("/", protect, async (req, res) => {
    try {
        const newApplication = new Application({
    ...req.body,
    user: req.user
});
        const savedApplication = await newApplication.save();
        res.status(201).json(savedApplication);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});
// PUT - Update application
router.put("/:id", protect, async (req, res) => {
    try {
        const updatedApplication = await Application.findOneAndUpdate(
    { _id: req.params.id, user: req.user },
    req.body,
    { new: true, runValidators: true }
);

        if (!updatedApplication) {
            return res.status(404).json({ message: "Application not found" });
        }

        res.json(updatedApplication);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE - Delete application
router.delete("/:id", protect, async (req, res) => {
    try {
        const deletedApplication = await Application.findOneAndDelete({
    _id: req.params.id,
    user: req.user
});

        if (!deletedApplication) {
            return res.status(404).json({ message: "Application not found" });
        }

        res.json({ message: "Application deleted successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;