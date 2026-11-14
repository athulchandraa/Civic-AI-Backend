const complaints=require('../models/complaintModel')
const uploadToCloudinary = require("../utils/uploadtoCloudinary");
const cloudinary = require("../config/cloudinary");

exports.registerComplaint = async (req, res) => {
  const uploadedFiles = [];

  try {
    const {
      title,
      category,
      location,
      description,
      suggestedAuthority,
      email
    } = req.body;

    // Validate complaint details
    if (!title || !category || !location || !description) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required complaint details",
      });
    }

    if (description.trim().length < 10) {
      return res.status(400).json({
        success: false,
        message: "Description must contain at least 10 characters",
      });
    }

    // Upload selected files to Cloudinary
    if (req.files && req.files.length > 0) {
      for (const file of req.files) {
        const uploaded = await uploadToCloudinary(file);
        uploadedFiles.push(uploaded);
      }
    }

    // Generate complaint ID
    const complaintId = `CIV-${Date.now()}`;

    // Save complaint in MongoDB
    const complaint = new complaints({
      complaintId,
      title,
      category,
      location,
      description,
      suggestedAuthority:
        suggestedAuthority || "Pending authority review",
      status: "Pending",
      attachments: uploadedFiles,
      email
    });

    await complaint.save();

    return res.status(201).json({
      success: true,
      message: "Complaint registered successfully",
      complaint,
    });

  } catch (error) {
    // Delete uploaded files if complaint saving fails
    for (const file of uploadedFiles) {
      try {
        await cloudinary.uploader.destroy(file.publicId, {
          resource_type: "image",
        });
      } catch (cleanupError) {
        console.error("Cloudinary cleanup failed:", cleanupError);
      }
    }

    console.error("Complaint registration error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to register complaint",
    });
  }
};

//Update Complaint by ADMIN
exports.updateComplaintController=async(req,res)=>{
  console.log("Inside Update Complaint");
  try{
    const {id}=req.params
    const{status}=req.body
    const updateUser=await complaints.findByIdAndUpdate({_id:id},{status},{new:true})
    res.status(200).json({message:"Update Success",data:updateUser})
  }catch(error){
    res.status(400).json({message:"Something went wrong"})
  }
}

