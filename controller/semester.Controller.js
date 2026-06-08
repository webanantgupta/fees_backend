const Semester = require("../models/semester.Schema");


exports.createSemester = (req, res) => {
    const { semester_name } = req.body;


    if (!semester_name) {
        return res.status(400).json({ message: "Semester name is required", success: false });
    }

    Semester.create(semester_name, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error", error: err.message, success: false });
        }

        res.status(201).json({ message: "Semester created successfully", data: semester_name, id: result.insertId, success: true });
    })
}


exports.getAllSemesters = (req, res) => {
    Semester.findAll((err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error", error: err.message, success: false });
        }

        res.status(200).json({ message: "Semesters retrieved successfully", data: result, success: true });
    })
}


exports.getSemestersByID = (req, res) => {
    console.log("params", req.params);

    const { id } = req.params;

    Semester.getByID(id, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error", error: err.message, success: false });
        }

        if (result.length === 0) {
            return res.status(404).json({ message: "Semester not found", success: false });
        }

        res.status(200).json({ message: "Semester fetched successfully", data: result, success: true });
    })
}


exports.updateSemesterByID = (req, res) => {
  try {
      const { id } = req.params;
    const { semester_name } = req.body;
    if (!id) {
        return res.status(400).json({ message: "Semester id is required", success: false });
    }
    if (!semester_name) {
        return res.status(400).json({
            message: "Semester name is required",
            success: false
        });
    }
    Semester.updateById(id, semester_name, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error", error: err.message, success: false });
        }
        if (result.affectedRows === 0) {
                return res.status(404).json({
                    message: "Semester not found",
                    success: false
                });
            }
        res.status(200).json({ message: "Semester updated successfully", data: result, success: true });
    })
  } catch (error) {
    return res.status(500).json({message: "Server error", error:error.message, success:false})
  }

}


exports.deleteSemesterById = (req, res) => {
    const { id } = req.params;

    Semester.deleteByID(id, (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Database error", error: err.message, success: false });
        }
        res.status(200).json({ message: "Semester deleted successfully", data: result, success: true });
    })
}

