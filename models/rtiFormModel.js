const mongoose=require('mongoose')

const rtiSchema=new mongoose.Schema({
    applicantName: {
        type:String,
        required:true
    },
    address: {
        type:String,
        required:true
    },
    district: {
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true
    },
    phone: {
        type:String,
        required:true
    },
    authority: {
        type:String,
        required:true
    },
    officeAddress: {
        type:String,
        required:true
    },
    subject: {
        type:String,
        required:true
    },
    information: {
        type:String,
        required:true
    },
    fromDate: {
        type:String,
        required:true
    },
    toDate: {
        type:String,
        required:true
    },
    format:{
        type:String,
        required:true
    },
    bpl: {
        type:String,
        required:true
    },
    submittedAt:{
        type:Date,
        default:Date.now
    }
})

const rtiForm=mongoose.model("rtiForm",rtiSchema)

module.exports=rtiForm