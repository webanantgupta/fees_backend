const Branch = require("../models/branch.Schema");


exports.createBranch = (req, res) =>{
    try {
        const {branches_fields} = req.body;

        if(!branches_fields){
            return res.status(400).json({message:"Branch fields are required", success:false})
        }
        Branch.create(branches_fields, (err,result)=>{
            if(err){
                return res.status(500).json({message:"Database error", error:err.message, success:false})
            }
            res.status(201).json({message: "Branch created successfully", data:result, success:true})
        })
    } catch (error) {
        return res.status(500).json({message: "Server error", error:error.message, success:false})
    }
}



exports.getAllBranches = (req,res) =>{
    try {
        Branch.getAll((err,result)=>{
            if(err){
                return res.status(500).json({message: "Database error", error:err.message, success:false})
            }
            res.status(200).json({message: "All branches retrieved successfully", data:result, success:true})
        })
    } catch (error) {
        return res.status(500).json({message: "Server error", error:error.message, success:false})
    }
}


exports.getBranchesById = (req,res)=>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({message: "ID is required", success:false});
        }
        Branch.getbyid(id, (err,result) =>{
            if(err){
                return res.status(500).json({message: "Database error", error:err.message, success:false})
            }
            res.status(200).json({message: "Branches fetched successfully", data:result,success:true})
        })
        
    } catch (error) {
        return res.status(500).json({message: "Server error", error:error.message, success:false})
    }
}


exports.updateBranchById = (req,res) =>{
    try {
        const {id} =req.params;
        const {branches_fields} = req.body;
        if(!id || ! branches_fields){
            return res.status(400).json({message: "ID and Branch fileds are required", success: false})
        }
        Branch.updatebyid(id, branches_fields, (err,result) =>{
            if(err){
                return res.status(500).json({message: "Database error", error:err.message, success:false})
            }
            res.status(200).json({message: "Branch updated successfully", data:result, success:true})
        })
    } catch (error) {
        return res.status(500).json({message: "Server error", error:error.message, success:false})
    }
}


exports.deleteBranchById = (req,res) =>{
    try {
        const {id} = req.params;
        if(!id){
            return res.status(400).json({message: "ID is required", success:false})
        }
        Branch.deletebyid(id, (err,result) =>{
            if(err){
                return res.status(500).json({message: "Database error", error:err.message, success:false})
            }
            res.status(200).json({message:"Branch deleted successfully", data:result,success:true})
        })
    } catch (error) {
         return res.status(500).json({message: "Server error", error:error.message, success:false})
    }
}