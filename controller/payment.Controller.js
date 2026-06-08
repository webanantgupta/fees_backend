const PaymentSchema = require("../models/payment.Schema");

// 1. Create a new payment record
exports.createPayment = (req, res) => {
  const paymentData = req.body;

  // Validation check
  if (!paymentData) {
    return res.status(400).json({ success: false, message: "Request body cannot be empty" });
  }

  PaymentSchema.create(paymentData, (err, result) => {
    if (err) {
      console.error("Error creating payment:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
    return res.status(201).json({
      success: true,
      message: "Payment record created successfully",
      insertedId: result.insertId
    });
  });
};

// 2. Get all payment records
exports.getAllPayments = (req, res) => {
  PaymentSchema.getAll((err, results) => {
    if (err) {
      console.error("Error fetching payments:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
    return res.status(200).json({
      success: true,
      result: results
    });
  });
};

// 3. Get a single payment record by Transaction ID
exports.getPaymentByTransactionId = (req, res) => {
  const { transactionId } = req.params;

  PaymentSchema.getByTransactionId(transactionId, (err, results) => {
    if (err) {
      console.error("Error fetching payment by TxId:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ success: false, message: "No payment found with that Transaction ID" });
    }
    return res.status(200).json({
      success: true,
      result: results[0] // Return the single matching record object
    });
  });
};

// 4. Update an existing payment record by Transaction ID
exports.updatePaymentByTransactionId = (req, res) => {
  const { transactionId } = req.params;
  const paymentData = req.body;

  PaymentSchema.updateByTransactionId(transactionId, paymentData, (err, result) => {
    if (err) {
      console.error("Error updating payment by TxId:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "No payment found to update with that Transaction ID" });
    }
    return res.status(200).json({
      success: true,
      message: "Payment record updated successfully"
    });
  });
};

// 5. Delete a payment record by Transaction ID
exports.deletePaymentByTransactionId = (req, res) => {
  const { transactionId } = req.params;

  PaymentSchema.deleteByTransactionId(transactionId, (err, result) => {
    if (err) {
      console.error("Error deleting payment by TxId:", err);
      return res.status(500).json({ success: false, error: err.message });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ success: false, message: "No payment found to delete with that Transaction ID" });
    }
    return res.status(200).json({
      success: true,
      message: "Payment record deleted successfully"
    });
  });
};