    const db = require("../config/db");
    const { updatebyid } = require("./feesPlansParent.Schema");




    const studentDictionarySchema = {

        // create student
        create: (data,callback) =>{
            const sql = `insert into student_dictionary(student_name, roll_no, guardian_phone_no, guardian_name, semester_id, academic_id, branch_id,plan_id) values(?,?,?,?,?,?,?,?)`;
            db.query(sql, [data.student_name, data.roll_no, data.guardian_phone_no, data.guardian_name, data.semester_id, data.academic_id, data.branch_id, data.plan_id], callback);
        },

        // get all students
        getall: (callback)=>{
            const sql = `select * from student_dictionary`;
            db.query(sql,callback);
        },
         
  // get all plan name
  getAll: (callback) =>{
    const sql = `
       SELECT 
s.*,
f.plan_name,
b.branches_fields AS branch_name,
sem.semester_name,
a.academic_year AS session_name
FROM student_dictionary s
LEFT JOIN fees_plans f ON s.plan_id = f.id
LEFT JOIN branches b ON s.branch_id = b.id
LEFT JOIN semester sem ON s.semester_id = sem.id
LEFT JOIN academic_session a ON s.academic_id = a.id;
    `;
    db.query(sql, callback);
  },

  // get all plan name drop down

  getAllPlanName: (callback) =>{
const sql = `select id, plan_name from fees_plans`;
db.query(sql,callback);
  },


        // get by id
        getbyid: (id, callback)=>{
            const sql = `select * from student_dictionary where id = ?`;
            db.query(sql,[id],callback);
        },

        // update by id
        updateById: (id,data,callback)=>{
            const sql = `update student_dictionary set student_name = ?,roll_no = ?, guardian_name = ? , guardian_phone_no = ? , semester_id = ?, academic_id = ? ,   branch_id = ?, plan_id = ? where id = ? `;
    db.query(sql, [data.student_name, data.roll_no,data.guardian_name, data.guardian_phone_no, data.semester_id, data.academic_id, data.branch_id, data.plan_id, id], callback);
        }, 


        //delete by id
        deleteById: (id,callback)=>{
            const sql = `delete from student_dictionary where id = ?`;
            db.query(sql,[id],callback);
        }
    }



    module.exports = studentDictionarySchema;