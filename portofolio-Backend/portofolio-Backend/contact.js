const express = require("express");
const mongoose = require("mongoose");

const router = express.Router();

const contactSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    subject: {
        type: String,
        required: true
    },
    message: {
        type: String,
        required: true
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
});

const Contact = mongoose.model("Contact", contactSchema);

// Get All
router.get("/", async (req, res) => {
    const contacts = await Contact.find({ isDeleted: false });
    res.json(contacts);
});

// Get By Id
router.get("/:id", async (req, res) => {
    const contact = await Contact.findById(req.params.id);
    res.json(contact);
});

// Add
router.post("/", async (req, res) => {
    const contact = await Contact.create(req.body);
    res.json(contact);
});

// Update
router.put("/:id", async (req, res) => {
    const contact = await Contact.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.json(contact);
});
 
// Soft Delete
router.delete("/:id", async (req, res) => {
    const contact = await Contact.findByIdAndUpdate(
        req.params.id,
        { isDeleted: true },
        { new: true }
    );

    res.json({
        message: "Contact Deleted Successfully",
        contact
    });
});

module.exports = router;