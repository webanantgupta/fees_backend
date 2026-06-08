const express = require("express");
const {createFeesPlan,getAllFeesPlans,getFeesPlanById, updateFeesPlanById, deleteFeesPlanById} = require("../controller/feesPlansParent.Controller")



const router = express.Router();


router.post("/create",createFeesPlan);
router.get("/getall", getAllFeesPlans);
router.get("/getbyid/:id", getFeesPlanById);
router.put("/updatebyid/:id", updateFeesPlanById);
router.delete("/deletebyid/:id", deleteFeesPlanById);



module.exports = router;