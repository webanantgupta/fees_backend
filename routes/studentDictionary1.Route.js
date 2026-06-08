const express = require("express");

const {
    createStudent,
    getAllStudent,
    getStudentByName,
    deleteStudent
} = require("../controller/studentDictionary1.Controller");

const router = express.Router();


// CREATE
router.post("/create-student", createStudent);

// GET ALL
router.get("/getall-students", getAllStudent);

// GET BY NAME
router.get("/get-student/:name", getStudentByName);

// DELETE
router.delete("/delete-student/:name", deleteStudent);

module.exports = router;