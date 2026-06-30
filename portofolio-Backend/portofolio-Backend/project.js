const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const projectSchema = new mongoose.Schema({
    projectName: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        type: String,
        required: true
    },
    github: {
        type: String,
        required: true
    },
    liveDemo: {
        type: String,
        required: false
    },
    technologies: {
        type: [String],
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
});

const Project = mongoose.model("Projects", projectSchema);

// Get All
router.get("/", async (req, res) => {
    const projects = await Project.find({ isDeleted: false });
    res.json(projects);
});

// Get By Id
router.get("/:id", async (req, res) => {
    const project = await Project.findById(req.params.id);
    res.json(project);
});

// Add
router.post("/", async (req, res) => {
    const project = await Project.create(req.body);
    res.json(project);
});

// Update
router.put("/:id", async (req, res) => {
    const project = await Project.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(project);
});

// Soft Delete
router.delete("/:id", async (req, res) => {
    const project = await Project.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json({
        message: "Project Deleted Successfully",
        project
    });
});

module.exports = router;