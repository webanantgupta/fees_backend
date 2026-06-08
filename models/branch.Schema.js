const db = require("../config/db");


const branchSchema = {
    // create branch
    create: (branches_fields,callback)=>{
        const sql = "insert into branches(branches_fields) values(?)";
        db.query(sql, [branches_fields], callback);
    },

    // get all branches
    getAll: (callback)=>{
        const sql = "select * from branches";
        db.query(sql,callback);
    },

    // get by id
    getbyid: (id,callback)=>{
        const sql = "select * from branches where id = ?";
        db.query(sql,[id],callback);
    },

    // update by id
    updatebyid: (id, branches_fields, callback)=>{
const sql = "update branches set branches_fields = ? where id = ?";
db.query(sql, [branches_fields, id], callback);
    },

    // delete by id

    deletebyid:(id,callback) =>{
        const sql = "delete from branches where id = ?";
        db.query(sql, [id],callback);
    }
}

module.exports = branchSchema;