const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const certificationSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    organization: {
        type: String,
        required: true
    },
    issueDate: {
        type: Date,
        required: true
    },
    certificationLink: {
        type: String,
        required: false
    },
    image: {
        type: String,
        required: false
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
});

const Certification = mongoose.model("Certification", certificationSchema);

// Get All
router.get("/", async (req, res) => {
    const certifications = await Certification.find({ isDeleted: false });
    res.json(certifications);
});

// Get By Id
router.get("/:id", async (req, res) => {
    const certification = await Certification.findById(req.params.id);
    res.json(certification);
});

// Add
router.post("/", async (req, res) => {
    const certification = await Certification.create(req.body);
    res.json(certification);
});

// Update
router.put("/:id", async (req, res) => {
    const certification = await Certification.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(certification);
});

// Soft Delete
router.delete("/:id", async (req, res) => {
    const certification = await Certification.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json({
        message: "Certification Deleted Successfully",
        certification
    });
});

module.exports = router;