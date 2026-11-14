require('dotenv').config()
const otpController=require('./controller/otpController')
const sendEmail=require('./utils/sendEmail')

const testEmail=async()=>{
    try{
        const OTP=otpController.generateOTP()
        await sendEmail(
            "athulacsa@gmail.com",
           "Verification code - CivicAI", `OTP is ${OTP}`
        )
        console.log("Email send successfully");
        
    }catch(err){
        console.log(err);
        
    }
}

testEmail()