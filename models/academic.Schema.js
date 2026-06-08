const db = require("../config/db");


const academicSchema = {
    // create academic year
    create: (academic_year, callback) =>{
        const sql = "insert into academic_session(academic_year) values(?)";
        db.query(sql, [academic_year], callback);
    },
//get all academic year
    getAll: (callback) =>{
        const sql = "select * from academic_session";
        db.query(sql,callback);
    },
// get academic year by id
 getById: (id,callback) =>{
    const sql = "select * from academic_session where id=?";
    db.query(sql,[id],callback);
 },

 // update academic year
 update: (id,academic_year, callback) =>{
    const sql = "update academic_session set academic_year=? where id=?";
    db.query(sql,[academic_year,id], callback);
 },

 deleteById: (id,callback) =>{
    const sql = "delete from academic_session where id=?";
    db.query(sql,[id],callback);
 }

}


module.exports = academicSchema;