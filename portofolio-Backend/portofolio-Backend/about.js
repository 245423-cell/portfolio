const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const aboutSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    experience: {
        type: String,
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
});

const About = mongoose.model("About", aboutSchema);

// Get All
router.get("/", async (req, res) => {
    const abouts = await About.find({ isDeleted: false });
    res.json(abouts);
});

// Get By Id
router.get("/:id", async (req, res) => {
    const about = await About.findById(req.params.id);
    res.json(about);
});

// Add
router.post("/", async (req, res) => {
    const about = await About.create(req.body);
    res.json(about);
});

// Update
router.put("/:id", async (req, res) => {
    const about = await About.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(about);
});

// Soft Delete
router.delete("/:id", async (req, res) => {
    const about = await About.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json({
        message: "About Deleted Successfully",
        about
    });
});

module.exports = router;