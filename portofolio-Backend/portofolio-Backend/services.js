const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const servicesSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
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

const Services = mongoose.model("Services", servicesSchema);

// Get All
router.get("/", async (req, res) => {
    const services = await Services.find({ isDeleted: false });
    res.json(services);
});

// Get By Id
router.get("/:id", async (req, res) => {
    const service = await Services.findById(req.params.id);
    res.json(service);
});

// Add
router.post("/", async (req, res) => {
    const service = await Services.create(req.body);
    res.json(service);
});

// Update
router.put("/:id", async (req, res) => {
    const service = await Services.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(service);
});

// Soft Delete
router.delete("/:id", async (req, res) => {
    const service = await Services.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json({
        message: "Service Deleted Successfully",
        service
    });
});

module.exports = router;