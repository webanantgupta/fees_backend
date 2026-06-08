const academic = require("../models/academic.Schema");


exports.createAcademicYear = (req,res) =>{
    const {academic_year} = req.body;

    if(!academic_year){
        return res.status(400).json({message: "Academic year is required", success: false});
    }

    academic.create(academic_year, (err,result)=>{
        if(err){
            return res.status(500).json({message: "Database error", success:false, error:err.message});
        }
        return res.status(201).json({message: "Academic Year Created Successfully", success:true, data:academic_year, id: result.insertId});
    })
}


exports.getAllAcademicYears = (req,res) =>{

    academic.getAll((err,result)=>{
        if(err){
            return res.status(500).json({message: "Database error", success:false, error:err.message});
        }

        res.status(200).json({message: "Academic Year Fetched Successfully", success:true, data:result})
    });
}


exports.getAcademicYearById= (req,res) =>{
    const {id} = req.params;

    academic.getById(id,(err,result)=>{
        if(err){
            return res.status(500).json({message: "Database error", success:false, error:err.message})
        }
        res.status(200).json({message: "Academic year fetched successfully", success:true, data:result, success:true});
    })
}


exports.updateAcademicYear = (req,res) =>{
    const {id} = req.params;
    const {academic_year} = req.body;

    academic.update(id,academic_year, (err,result)=>{
        if(err){
            return res.status(500).json({message: "Database error", success:false, error:err.message})
        }
        res.status(200).json({message: "Academic year updated successfully",success:true, data:result, id:id})
    })
}


exports.deleteAcademicYear = (req,res) =>{
    const {id} = req.params;

    academic.deleteById(id,(err,result)=>{
        if(err){
            return res.status(500).json({message: "Database error",success:false, error:err.message })
        }
        res.status(200).json({message: "Academic year deleted successfully", success:true, data:result})
    })
}

