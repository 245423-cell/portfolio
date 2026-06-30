const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const skillsSchema = new mongoose.Schema({
    skillName: {
        type: String,
        required: true
    },
    percentage: {
        type: Number,
        required: false
    },
    icon: {
        type: String,
        required: false
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
});

const Skills = mongoose.model("Skills", skillsSchema);

// Get All
router.get("/", async (req, res) => {
    const skills = await Skills.find({ isDeleted: false });
    res.json(skills);
});

// Get By Id
router.get("/:id", async (req, res) => {
    const skill = await Skills.findById(req.params.id);
    res.json(skill);
});

// Add
router.post("/", async (req, res) => {
    const skill = await Skills.create(req.body);
    res.json(skill);
});

// Update
router.put("/:id", async (req, res) => {
    const skill = await Skills.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(skill);
});

// Soft Delete
router.delete("/:id", async (req, res) => {
    const skill = await Skills.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json({
        message: "Skill Deleted Successfully",
        skill
    });
});

module.exports = router;