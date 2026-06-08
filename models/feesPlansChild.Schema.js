// const db = require("../config/db");


// const feesPlansChildSchema = {

//     // create fees paln child
//     create: (data,callback) =>{
//         const sql = `insert into fees_plans_child(fee_head, amount, fees_plan_id) values(?, ?, ?)`;
//         db.query(sql, [data.fee_head, data.amount, data.fees_plan_id], callback);
//     },

//     createBulk: (items, callback) => {
//   const sql = `INSERT INTO fees_plans_child (fee_head, amount, fees_plan_id) VALUES ?`;
//   const values = items.map(item => [item.fee_head, item.amount, item.fees_plan_id]);
//   db.query(sql, [values], callback);
// },

//     // get all fees paln childa
//     getall:(callback)=>{
//     const sql = `select * from fees_plans_child`;
//     db.query(sql,callback);
//     },


//     // get fees paln by id
//     getbyid: (id,callback)=>{
//         const sql = `select * from fees_plans_child where fees_plan_id  = ? `;
//         db.query(sql, [id], callback);
//     },


//     // update by id 
//     updatebyid: (id, data, callback) =>{
// const sql = `update fees_plans_child set fee_head = ? , amount = ? , fees_plan_id = ? where id = ?`;
// db.query(sql, [data.fee_head, data.amount, data.fees_plan_id, id], callback);
//     },


//     // delete by id 
//   deleteByPlanId: (planid,callback) =>{
//     const sql = `delete from fees_plans_child where fees_plan_id = ?`;
//     db.query(sql, [planid], callback);
//   }
// }



// module.exports = feesPlansChildSchema;


const db = require("../config/db");

const feesPlansChildSchema = {
  create: (data, callback) => {
    const sql = `insert into fees_plans_child(fee_head, amount, fees_plan_id) values(?, ?, ?)`;
    db.query(sql, [data.fee_head, data.amount, data.fees_plan_id], callback);
  },

  createBulk: (items, callback) => {
    const sql = `INSERT INTO fees_plans_child (fee_head, amount, fees_plan_id) VALUES ?`;
    const values = items.map(item => [item.fee_head, item.amount, item.fees_plan_id]);
    db.query(sql, [values], callback);
  },

  getall: (callback) => {
    // PROFESSIONAL UPDATE: Filter active records
    const sql = `select * from fees_plans_child where deleted_at is null`;
    db.query(sql, callback);
  },

  getbyid: (id, callback) => {
    // PROFESSIONAL UPDATE: Filter active records
    const sql = `select * from fees_plans_child where fees_plan_id = ? and deleted_at is null`;
    db.query(sql, [id], callback);
  },

  updatebyid: (id, data, callback) => {
    const sql = `update fees_plans_child set fee_head = ? , amount = ? , fees_plan_id = ? where id = ? and deleted_at is null`;
    db.query(sql, [data.fee_head, data.amount, data.fees_plan_id, id], callback);
  },

  deleteByPlanId: (planid, callback) => {
    const currentTime = new Date().toISOString().slice(0, 19).replace('T', ' ');
    const sql = `update fees_plans_child set deleted_at = ? where fees_plan_id = ?`;
    db.query(sql, [currentTime, planid], callback);
  }
};

module.exports = feesPlansChildSchema;