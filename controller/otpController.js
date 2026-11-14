const crypto=require('crypto')
const otp=require('../models/otpModel')
const sendEmail=require('../utils/sendEmail')

// const generateOTP=()=>{
//     const OTP= crypto.randomInt(100000,1000000).toString()
//     return OTP
// }

sendEmail(
    "athulacsa@gmail.com",
    `Your Otp is ${generateOTP}`
)

// module.exports={generateOTP}