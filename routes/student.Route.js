const express = require("express");
const router = express.Router();
const multer = require("multer");
const studentController = require("../controller/student.Controller"); // Adjust path if needed

// Configure multer to hold the Excel file temporarily in RAM memory
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

// Define the bulk upload route
router.post("/upload-excel", upload.single("file"), studentController.bulkUploadStudents);

module.exports = router;