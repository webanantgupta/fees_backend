// const db = require("../config/db");


// const feesPlansSchema = {

// //create fees plan
// create: (data,callback) =>{
//     const sql = `insert into fees_plans(plan_name, installment_frequency) values(?,?)`;
//     db.query(sql, [data.plan_name, data.installment_frequency], callback);
// },

// // get all fees plans
// getall: (callback)=>{
//     const sql= `select * from fees_plans`;
//     db.query(sql,callback);
// } ,

// // get fees plans by id
// getbyid: (id,callback)=>{
//     const sql = `select * from fees_plans where id = ? `;
//     db.query(sql,[id],callback);
// },

// //update fees plan by id
// updatebyid: (id, data, callback)=>{
//   const sql = `update fees_plans set plan_name = ? , installment_frequency = ? where id = ?`;
//   db.query(sql, [data.plan_name, data.installment_frequency,id], callback);
// },

// // delete fees plan by id
// deletebyid: (id,callback)=>{
//     const sql = `delete from fees_plans where id = ? `;
//     db.query(sql,[id],callback);
// }


// }



// module.exports = feesPlansSchema;



const db = require("../config/db");

const feesPlansSchema = {
    create: (data, callback) => {
        const sql = `insert into fees_plans(plan_name, installment_frequency) values(?,?)`;
        db.query(sql, [data.plan_name, data.installment_frequency], callback);
    },

    getall: (callback) => {
        // PROFESSIONAL UPDATE: Filter active records
        const sql = `select * from fees_plans where deleted_at is null`;
        db.query(sql, callback);
    },

    getbyid: (id, callback) => {
        // PROFESSIONAL UPDATE: Filter active records
        const sql = `select * from fees_plans where id = ? and deleted_at is null`;
        db.query(sql, [id], callback);
    },

    updatebyid: (id, data, callback) => {
        const sql = `update fees_plans set plan_name = ? , installment_frequency = ? where id = ? and deleted_at is null`;
        db.query(sql, [data.plan_name, data.installment_frequency, id], callback);
    },

    deletebyid: (id, callback) => {
        // Legacy support fallback: updates timestamp flag indicator
        const currentTime = new Date().toISOString().slice(0, 19).replace('T', ' ');
        const sql = `update fees_plans set deleted_at = ? where id = ?`;
        db.query(sql, [currentTime, id], callback);
    }
};

module.exports = feesPlansSchema;