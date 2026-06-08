const StaffModel = require("../models/staff.Schema");
const db = require("../config/db");


exports.createStaff = (req,res) =>{
    try {
        const {staff_id,full_name,password} = req.body;

if(!staff_id || !full_name || !password){
    return res.status(400).json({message:"All fields are required",success:false})
}

const data = {
    staff_id,full_name,password
}

        StaffModel.create(data,(err,result)=>{
if(err){
      return res.status(500).json({message:"Server Error", success:false,error:err.message})
}

return res.status(201).json({message:"Staff Created Successfully",success:true,result})
        })
    } catch (error) {
        return res.status(500).json({message:"Server Error", success:false,error:error.message})
    }
}


exports.getAllStaff = (req,res) =>{
    try {
        StaffModel.getAll((err,result)=>{
            if(err){
                 return res.status(500).json({message:"Server Error", success:false,error:err.message})
            }
            return res.status(200).json({message:"Get All Staff successfully",success:true,result});
        })
    } catch (error) {
         return res.status(500).json({message:"Server Error", success:false,error:error.message})
    }
}


exports.getStaffById = (req,res) =>{
    try {
        const {id} = req.params;

        StaffModel.getById(id,(err,result)=>{
              if(err){
                 return res.status(500).json({message:"Server Error", success:false,error:err.message})
            }

            if(result.length === 0){
                return res.status(404).json({message:"Data not found",success:false});
            }
             return res.status(200).json({message:"Get Staff by id successfully",success:true,result});
        })
    } catch (error) {
         return res.status(500).json({message:"Server Error", success:false,error:error.message})
    }
}


exports.updateStaffById = (req,res) =>{
    try {
        const {id} = req.params;
const data = req.body;
        StaffModel.updateById(id,data,(err,result)=>{
    if(err){
                 return res.status(500).json({message:"Server Error", success:false,error:err.message})
            }

            return res.status(200).json({message:"Update Staff by id successfully", success:true, result})
        })
    } catch (error) {
         return res.status(500).json({message:"Server Error", success:false,error:error.message})
    }
}


exports.deleteStaffById = (req,res) =>{
    try {
        const {id} = req.params;
StaffModel.deleteById(id,(err,result)=>{
       if(err){
                 return res.status(500).json({message:"Server Error", success:false,error:err.message})
            }

    if(result.affectedRows === 0){
        return res.status(404).json({message:"Data not found",success:false})
    }

            return res.status(200).json({message:"Staff deleted by id successfully",success:true,result})
})

    } catch (error) {
         return res.status(500).json({message:"Server Error", success:false,error:error.message})
    }
}