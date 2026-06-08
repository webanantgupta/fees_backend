const db = require("../config/db");


const StaffModel = {


    create:(data,callback)=>{
        const sql = `INSERT INTO staff(staff_id,full_name,password) VALUES (?,?,?)`;
        const values = [
            data.staff_id,
            data.full_name,
            data.password
        ]
        db.query(sql,values,callback);
    },

    getAll:(callback)=>{
        const sql = `SELECT * FROM staff`;
        db.query(sql,callback); 
    },

    getById:(id,callback) =>{
        const sql = `SELECT * FROM staff WHERE id = ?`;
        db.query(sql,[id],callback);
    },

//     updateById:(id,data,callback) =>{
// const fields = [];
// const values = [];

// if(staff_id !== undefined){
//     fields.push("staff_id = ?")
//     values.push(data.staff_id)
// }

// if(full_name !== undefined){
//     fields.push("full_name = ?")
//     values.push(data.full_name)
// }

// if(password !== undefined){
//     fields.push("password = ?")
//     values.push(data.password)
// }
//   // Prevent empty update
//     if(fields.length === 0){
//         return callback(new Error("No fields provided for update"));
//     }

// const sql = `UPDATE staff SET ${fields.join(",")} WHERE id = ?`;
// values.push(id);
// db.query(sql,values,callback);
//     },
updateById:(id,data,callback) =>{
    
    const fields = [];
    const values = [];

    if(data.staff_id !== undefined){
        fields.push("staff_id = ?");
        values.push(data.staff_id);
    }

    if(data.full_name !== undefined){
        fields.push("full_name = ?");
        values.push(data.full_name);
    }

    if(data.password !== undefined){
        fields.push("password = ?");
        values.push(data.password);
    }

    // Prevent empty update
    if(fields.length === 0){
        return callback(new Error("No fields provided for update"));
    }

    const sql = `UPDATE staff SET ${fields.join(", ")} WHERE id = ?`;

    values.push(id);

    db.query(sql, values, callback);
},
    deleteById:(id,callback)=>{
const sql = `DELETE FROM staff WHERE id = ?`;
db.query(sql,[id],callback);
    }
}


module.exports = StaffModel