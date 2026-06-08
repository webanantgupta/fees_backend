const express = require("express");
const {createSemester,getAllSemesters,getSemestersByID,updateSemesterByID,deleteSemesterById} = require("../controller/semester.Controller");

const router = express.Router();


router.post("/create", createSemester);
router.delete("/delete/:id", deleteSemesterById);
router.get("/allsemesters", getAllSemesters);
router.get("/:id", getSemestersByID)
router.put("/update/:id", updateSemesterByID);


module.exports = router;

