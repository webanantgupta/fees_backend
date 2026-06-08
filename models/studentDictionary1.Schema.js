const db = require("../config/db");

const StudentDictionaryModel = {

    // CREATE STUDENT
    create: (data, callback) => {

        const sql = `
        INSERT INTO student_dictionary1 
        (Name, Guardian, Program, Branch, Semester, Session)
        VALUES (?, ?, ?, ?, ?, ?)
        `;

        const values = [
            data.Name,
            data.Guardian,
            data.Program,
            data.Branch,
            data.Semester,
            data.Session
        ];

        db.query(sql, values, callback);
    },

    // GET ALL STUDENTS
    getAll: (callback) => {

        const sql = `SELECT * FROM student_dictionary1`;

        db.query(sql, callback);
    },

    // GET STUDENT BY NAME
    getByName: (name, callback) => {

        const sql = `
        SELECT * FROM student_dictionary1
        WHERE Name = ?
        `;

        db.query(sql, [name], callback);
    },

    // DELETE STUDENT
    deleteStudent: (name, callback) => {

        const sql = `
        DELETE FROM student_dictionary1
        WHERE Name = ?
        `;

        db.query(sql, [name], callback);
    }

};

module.exports = StudentDictionaryModel;