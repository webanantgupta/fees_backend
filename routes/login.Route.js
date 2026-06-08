const express = require("express");
const {createLogin} = require("../controller/login.Controller");


const router = express.Router();

router.post("/login",createLogin)











module.exports = router;