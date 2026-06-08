const express = require("express");
const {createRecordPayment} = require("../controller/recordPayment.Controller");



const router = express.Router();


router.post("/createPayment", createRecordPayment);




module.exports = router;

