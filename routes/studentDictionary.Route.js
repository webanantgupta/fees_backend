const express = require("express");
const {createStudent, getPlanName, getAllStudents,deletePlanNameById,updatePlanNameById} = require("../controller/studentDictionary.Controller")




const router = express.Router();

router.post("/create",createStudent );
router.get("/getplan", getPlanName);
router.get("/getallstudent",getAllStudents);
router.delete("/delete/:id", deletePlanNameById);
router.put("/updatestudent/:id", updatePlanNameById)







module.exports = router;