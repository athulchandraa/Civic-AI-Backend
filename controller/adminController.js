const complaints=require('../models/complaintModel')
const rtiForm = require('../models/rtiFormModel')

//Get Complaint Data
exports.getallComplaintsController=async(req,res)=>{
    console.log("Inside getallComplaintsController");
    const allComplaints=await complaints.find()
    res.status(200).json({message:"Complaintes Fetched",data:allComplaints})
}

//Get RTI Data
exports.getRTIdataController=async(req,res)=>{
    console.log("Inside getRTIdataController");
    const allRTIform=await rtiForm.find()
    res.status(200).json({message:"RTI Form fetched",data:allRTIform})
}