const RecordPayment = require("../models/recordPayments.Schema");
const db = require("../config/db");


exports.createRecordPayment = (req,res) =>{
  const {
    amount,academic_term,payment_node,transaction_id,student_name_rollno,transaction_date,bank_account_number,branch_id, fee_plan_id, guardian_name, guardian_phone_no
  } = req.body;
  // Validation
  if (!amount ||!academic_term ||!payment_node ||!transaction_id ||!student_name_rollno ||!transaction_date ||!branch_id ||!fee_plan_id ) {
    return res.status(400).json({
      success: false,
      message: "All required fields must be provided"
    });
  } 
  const paymentData = {amount,academic_term,payment_node,transaction_id,student_name_rollno,transaction_date,bank_account_number,branch_id,fee_plan_id,guardian_name,guardian_phone_no};
    RecordPayment.createRecord(paymentData, (err, result) => {
    if (err) {
      // duplicate transaction check
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(409).json({
          success: false,
          message: "Transaction ID already exists"
        });
      }

      return res.status(500).json({
        success: false,
        message: "Database error",
        error: err
      });
    }

    res.status(201).json({
      success: true,
      message: "Payment recorded successfully",
      data: result
    });

  });
  
}

