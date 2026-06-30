const express = require("express");
const multer = require("multer");
const path = require("path");

const router = express.Router();

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads/");
    },

    filename: (req, file, cb) => {
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// Upload Image
router.post("/image", upload.single("image"), (req, res) => {
    res.json({
        message: "Image Uploaded Successfully",
        file: req.file.filename
    });
});

// Upload File
router.post("/file", upload.single("file"), (req, res) => {
    res.json({
        message: "File Uploaded Successfully",
        file: req.file.filename
    });
});

module.exports = router;