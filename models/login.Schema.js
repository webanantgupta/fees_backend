const db = require("../config/db");



 const loginSchema = {

// create login





verify: (data, callback) => {
    const sql = `SELECT * FROM login_admin WHERE user_name = ? AND password_key = ?`;
    db.query(sql, [data.user_name, data.password_key], callback);
  }

 }



 module.exports = loginSchema;