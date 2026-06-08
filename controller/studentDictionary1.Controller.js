const StudentDictionaryModel = require("../models/studentDictionary1.Schema");


// CREATE STUDENT
exports.createStudent = (req, res) => {

    try {

        StudentDictionaryModel.create(req.body, (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Database Error",
                    error: err.message,
                    success: false
                });
            }

            return res.status(201).json({
                message: "Student Added Successfully",
                data: result,
                success: true
            });

        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            error: error.message,
            success: false
        });

    }

};


// GET ALL STUDENTS
exports.getAllStudent = (req, res) => {

    try {

        StudentDictionaryModel.getAll((err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Database Error",
                    error: err.message,
                    success: false
                });

            }

            return res.status(200).json({
                message: "Students Fetched Successfully",
                data: result,
                success: true
            });

        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            error: error.message,
            success: false
        });

    }

};


// GET STUDENT BY NAME
exports.getStudentByName = (req, res) => {

    try {

        const { name } = req.params;

        StudentDictionaryModel.getByName(name, (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Database Error",
                    error: err.message,
                    success: false
                });

            }

            return res.status(200).json({
                message: "Student Found",
                data: result,
                success: true
            });

        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            error: error.message,
            success: false
        });

    }

};


// DELETE STUDENT
exports.deleteStudent = (req, res) => {

    try {

        const { name } = req.params;

        StudentDictionaryModel.deleteStudent(name, (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Database Error",
                    error: err.message,
                    success: false
                });

            }

            return res.status(200).json({
                message: "Student Deleted Successfully",
                success: true
            });

        });

    } catch (error) {

        return res.status(500).json({
            message: "Server Error",
            error: error.message,
            success: false
        });

    }

};