const express = require("express");
const {createBranch,getAllBranches,getBranchesById,updateBranchById,deleteBranchById} = require("../controller/branch.Controller");




const router = express.Router();


router.post("/create", createBranch);
router.get("/getall", getAllBranches);
router.get("/getbyid/:id", getBranchesById);
router.put("/updatebyid/:id", updateBranchById);
router.delete("/deletebyid/:id", deleteBranchById);



module.exports = router;