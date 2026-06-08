const db = require("../config/db");


const recordPaymentSchema = {
// create record payment 

createRecord: (data,callback) =>{
    const sql = `insert into record_payment (amount,academic_term,payment_node, transaction_id,student_name_rollno, transaction_date, bank_account_number, branch_id,fee_plan_id,guardian_name,guardian_phone_no) values (?,?,?,?,?,?,?,?,?,?,?)`;
    const values = [
        data.amount, data.academic_term, data.payment_node, data.transaction_id,data.student_name_rollno,data.transaction_date,data.bank_account_number, data.branch_id, data.fee_plan_id, data.guardian_name, data.guardian_phone_no
    ];
    db.query(sql,values,callback);
}


}


module.exports = recordPaymentSchema;