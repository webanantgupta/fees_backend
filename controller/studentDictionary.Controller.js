const StudentDictionary = require("../models/studentDictionary.Schema");
const feePlanParent = require("../models/feesPlansParent.Schema");


exports.createStudent = (req, res) => {
    try {
        const { student_name, roll_no, guardian_phone_no, guardian_name, semester_id, academic_id, branch_id, plan_id } = req.body;
        if (!student_name || !roll_no || !guardian_phone_no || !guardian_name || !semester_id || !academic_id  || !branch_id || !plan_id) {
            return res.status(400).json({ message: "All fields are required", success: false });
        }
        StudentDictionary.create({ student_name, roll_no, guardian_phone_no, guardian_name, semester_id, academic_id,  branch_id, plan_id }, (err, result) => {
            if (err) {
                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(400).json({
                        message: "Roll number already exists",
                        success: false
                    })
                }
                return res.status(500).json({ message: "Database error", error: err.message, success: false });
            }
            return res.status(201).json({ message: "Student created successfully", success: true, data: result });
        })
    } catch (error) {
        return res.status(500).json({ message: "Server error", error: error.message, success: false });
    }
}



exports.getAllStudents = (req,res) =>{
    try {
        StudentDictionary.getAll((err, result) =>{
            if(err){
                return res.status(500).json({message: "Database error", error:err.message, success:false});
            }

            res.status(200).json({message: "Student data fetched successfully", data:result, success:true})
        })
    } catch (error) {
         return res.status(500).json({ message: "Server Error", error: error.message, success: false })
    }
}



exports.getPlanName = (req, res) => {
    try {
        StudentDictionary.getAllPlanName((err, result) => {
            if (err) {
                return res.status(500).json({ message: "Database error", error: err.message, success: false });
            }
            return res.status(200).json({ message: "Plan fetched successfully", data: result, success: true })
        })
    } catch (error) {
        return res.status(500).json({ message: "Server Error", error: error.message, success: false })
    }
}


exports.deletePlanNameById = (req,res) => {
    try {
        const {id} = req.params;
        StudentDictionary.deleteById(id,(err,result) =>{
            if(err){
                return res.status(500).json({message: "Database error", error:err.message, success:false})
            }
            return res.status(200).json({message: "Student deleted successfully", data:result, success:true})
        })
    } catch (error) {
        return res.status(500).json({message: "Server Error", error:error.message, success:false})
    }
} 

exports.updatePlanNameById = (req,res) =>{
    try {
        const {id} = req.params;
        const data = req.body;

        if(!data.student_name || !data.roll_no || !data.guardian_name || !data.guardian_phone_no || !data.semester_id || !data.academic_id || !data.branch_id || !data.plan_id){
            return res.status(400).json({message: "All fields are required", success:false})
        }
        StudentDictionary.updateById(id, data, (err,result) =>{
            if(err){
                return res.status(500).json({message: "Update Student Error", success:false, error:err.message})
            }
        res.status(200).json({message: "Student Updated Successfully", success:true, data:result})
        })
    } catch (error) {
          return res.status(500).json({message: "Server Error", error:error.message, success:false})
    }
}