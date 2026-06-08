const express = require("express");
const {createAcademicYear, getAllAcademicYears, getAcademicYearById, updateAcademicYear, deleteAcademicYear} = require("../controller/academic.Controller")



const router = express.Router();


router.post("/create", createAcademicYear);
router.get("/getall", getAllAcademicYears);
router.get("/getbyid/:id", getAcademicYearById)
router.put("/updatebyid/:id", updateAcademicYear)
router.delete("/deletebyid/:id", deleteAcademicYear)



module.exports = router;

