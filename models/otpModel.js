const mongoose=require('mongoose')

const otpSchema=new mongoose.Schema({
    email:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    otp:{
        type:String,
        required:true
    },
    expiresAt:{
        type:Date,
        required:true
    }
})

const otpModel=mongoose.model("otpModel",otpSchema)

module.exports=otpModel