const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const homeSchema = new mongoose.Schema({
    welcomeTitle: {
        type: String,
        required: true
    },
    name: {
        type: String,
        required: true
    },
    description: {
        type: String
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
});

const Home = mongoose.model("Home", homeSchema);

// Get All
router.get("/", async (req, res) => {
    const homes = await Home.find({ isDeleted: false });
    res.json(homes);
});

// Get By Id
router.get("/:id", async (req, res) => {
    const home = await Home.findById(req.params.id);
    res.json(home);
});

// Add
router.post("/", async (req, res) => {
    const home = await Home.create(req.body);
    res.json(home);
});

// Update
router.put("/:id", async (req, res) => {
    const home = await Home.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(home);
});

// Soft Delete
router.delete("/:id", async (req, res) => {
    const home = await Home.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json({
        message: "Home Deleted Successfully",
        home
    });
});

module.exports = router;