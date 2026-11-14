const { default: mongoose } = require("mongoose");
const { Mongoose } = require("mongoose");

const officerSchema=new mongoose.Schema({

    name:String,
    designation:String,
    address:String,
    name:String,
    phone:String,
    mobile:String,
    email:String,
    joinedDate:String,
    image:String,
    car:String,
    completedCases:Number

})

const districtSchema=new mongoose.Schema({
    collector:officerSchema,
    dpc:officerSchema,
    dmo:officerSchema,
    deo:officerSchema,
    rto:officerSchema,
    dfo:officerSchema
})

const officersSchema=new mongoose.Schema({
    districts:{
        type:Map,
        of:districtSchema
    }
})

const officers=mongoose.model("officers",officersSchema)

module.exports=officers