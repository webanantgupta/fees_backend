const db = require("../config/db");

const PaymentSchema = {
  // 1. Complete Create Method using proper column mapping and backticks
  create: (data, callback) => {
    const sql = `
      INSERT INTO payments (
        \`ï»¿\`, 
        \`MyUnknownColumn\`, 
        \`MyUnknownColumn_[0]\`, 
        \`MyUnknownColumn_[1]\`
      ) VALUES (?, ?, ?, ?)
    `;
    
    const values = [
      data.receipt_date || data["ï»¿"], // Receipt Date
      data.student_name || data.MyUnknownColumn, // Student Name
      data.transaction_id || data["MyUnknownColumn_[0]"], // Transaction ID
      data.amount || data["MyUnknownColumn_[1]"] // Amount
    ];

    db.query(sql, values, callback);
  },

  // 2. Get All Payments
  getAll: (callback) => {
    const sql = `SELECT * FROM payments`;
    db.query(sql, callback);
  },

  // 3. Get Payment by Transaction ID
  getByTransactionId: (transactionId, callback) => {
    const sql = `SELECT * FROM payments WHERE \`MyUnknownColumn_[0]\` = ?`;
    db.query(sql, [transactionId], callback);
  },

  // 4. Delete Payment by Transaction ID
  deleteByTransactionId: (transactionId, callback) => {
    const sql = `DELETE FROM payments WHERE \`MyUnknownColumn_[0]\` = ?`;
    db.query(sql, [transactionId], callback);
  },

  // 5. Update Payment by Transaction ID
  updateByTransactionId: (transactionId, paymentData, callback) => {
    const sql = `UPDATE payments SET ? WHERE \`MyUnknownColumn_[0]\` = ?`;
    // Passes data object first to map to SET, and transactionId second to map to WHERE condition
    db.query(sql, [paymentData, transactionId], callback);
  }
};

module.exports = PaymentSchema;