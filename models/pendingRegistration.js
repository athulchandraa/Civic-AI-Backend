const mongoose=require('mongoose')

const pendingRegistrationSchema=new mongoose.Schema({
        name:{
        type:String,
        required:true
    },
    phone:{
        type:String,
        require:true
    },
    email:{
        type:String,
        require:true
    },
    gender:{
        type:String,
        require:true
    },
    dob:{
        type:String,
        require:true
    },
    panchayath:{
        type:String,
        require:true
    },
    taluk:{
        type:String,
        require:true
    },
    district:{
        type:String,
        require:true
    },
    income:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    role:{
        type:String,
        default:"user"
    }
})

const pendinglists=mongoose.model("pendinglists",pendingRegistrationSchema)

module.exports=pendinglists