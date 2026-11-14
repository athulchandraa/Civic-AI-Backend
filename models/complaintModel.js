const mongoose=require('mongoose')

const complaintSchema=new mongoose.Schema({
    complaintId:{
        type:String,
        required:true,
        unique:true
    },
    title:{
        type:String,
        required:true,
    },
    category:{
        type:String,
        required:true,
    },
    location:{
        type:String,
        required:true,
    },
    description:{
        type:String,
        required:true,
    },
    suggestedAuthority:{
        type:String,
        default:"Pending authority Review"
    },
    email:{
        type:String,
        required:true,
    },
    status:{
        type:String,
       enum:["Pending","Under Review","Resolved","Rejected"],
       default:"Pending"
    },
    attachements:[
        {
            fileName:String,
            fileUrl:String,
            publicId:String,
            fileType:String
        },
    ],
},
{timestamps:true}
);

const complaints=mongoose.model("complaints",complaintSchema)

module.exports=complaints