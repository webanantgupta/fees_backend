const express = require("express");
const router = express.Router();
const paymentController = require("../controller/payment.Controller");

// Route for creating a payment and fetching all payments
router.post("/create-payment", paymentController.createPayment);
router.get("/get-all-payment", paymentController.getAllPayments);

// Routes manipulating individual records by mapping the transactionId URL parameter
router.get("/get-payment/:transactionId", paymentController.getPaymentByTransactionId);
router.put("/update-payment/:transactionId", paymentController.updatePaymentByTransactionId);
router.delete("/delete-payment/:transactionId", paymentController.deletePaymentByTransactionId);

module.exports = router;