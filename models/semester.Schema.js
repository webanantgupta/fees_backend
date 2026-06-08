const db = require("../config/db");

const semesterSchema = {
//carete 
    create: (semester_name, callBack) =>{
const sql = "insert into semester(semester_name) values(?)";
db.query(sql, [semester_name], callBack);
    },
//get all
    findAll: (callBack) =>{
        const sql = "select * from semester";
        db.query(sql,callBack);
    },

    //get by id
    getByID : (id,callBack)=>{
        const sql = "select * from semester where id = ?";
        db.query(sql,[id],callBack);
    },
// update by id 
    updateById : (id,semester_name,callback) =>{
        const sql = "update semester set semester_name = ? where id = ?";
        db.query(sql,[semester_name, id], callback);
    },


    //delete by id
    deleteByID: (id,callBack) =>{
        const sql = "delete from semester where id = ?";
        db.query(sql,[id],callBack);
    }
}


module.exports = semesterSchema;