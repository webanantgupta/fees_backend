const express = require("express")
const {createStaff,getAllStaff,getStaffById,deleteStaffById,updateStaffById} = require("../controller/staff.Controller");


const router = express.Router();


router.post("/create-staff",createStaff);
router.get("/getall-staff",getAllStaff);
router.get("/getbyid-staff/:id",getStaffById);
router.patch("/updatebyid-staff/:id",updateStaffById);
router.delete("/deletebyid-staff/:id",deleteStaffById);



module.exports = router;