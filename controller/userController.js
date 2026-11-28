const users=require('../models/userModel')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const pendinglists = require('../models/pendingRegistration')
const crypto=require('crypto')
const otpModel=require('../models/otpModel')
const sendEmail=require('../utils/sendEmail')
const officers = require('../models/officerModel')
const {GoogleGenAI}=require('@google/genai')
const rtiForm = require('../models/rtiFormModel')
const complaints=require('../models/complaintModel')



//Registration
exports.registrationController=async(req,res)=>{
    console.log("Inside Register Controller");
    
    const{name,phone,email,gender,dob,panchayath,taluk,district,income,password}=req.body
    //Check if he is an existing User
    const isExistingUser=await users.findOne({email})
    if(isExistingUser){
        res.status(409).json("User already Exist...")
    }else{
        //User Registeration partially Completed anenkil
        const isRetry=await pendinglists.findOne({email})
        if(isRetry){
            const hashedPassword=await bcrypt.hash(password,10)
            await pendinglists.findOneAndUpdate({email},{name,phone,gender,dob,panchayath,taluk,district,income,password:hashedPassword},{new:true})
        }else{
            const hashedPassword=await bcrypt.hash(password,10)
            const newUser=await pendinglists.create({name,phone,email,gender,dob,panchayath,taluk,district,income,password:hashedPassword})
            console.log("Saved User ID : ",newUser._id);
            }

            //OTP Send cheyyunna PART

            const OTP=crypto.randomInt(100000,1000000).toString()

            //OTP Hashing
            const hashedOTP=await bcrypt.hash(OTP,10)

            //Save/Update OTP WRT email

            await otpModel.findOneAndUpdate({email},{email,otp:hashedOTP,expiresAt:new Date(Date.now()+5*60*1000)},{upsert:true,new:true})
            console.log("Inside OTP sending Part-1");
            

            //Send OTP MAIL
            await sendEmail(email,"Civic-AI Email verification",`Your OTP is ${OTP}. It expires in 5 minutes`)
            console.log("Inside OTP sending Part-2");

            res.status(200).json({success:true,message:"OTP sent successfully. Please verify your email"})
    }
}

//Validating OTP and insert data into og Database
exports.validateOTPController=async(req,res)=>{
    console.log("Inside validateOTPController");
    const {otp,email}=req.body
    const otpData=await otpModel.findOne({email})
    const isValidateOTP=await bcrypt.compare(otp,otpData.otp)
    if(isValidateOTP){
        const pendingUser=await pendinglists.findOne({email})
        const newUser=await users.create({name :pendingUser.name,phone:pendingUser.phone,email:pendingUser.email,gender:pendingUser.gender,dob:pendingUser.dob,panchayath:pendingUser.panchayath,taluk:pendingUser.taluk,district:pendingUser.district,income:pendingUser.income,password:pendingUser.password})
        res.status(201).json({status:"success",newUser})
    }else{
        res.status(201).json("Invalid OTP")
    }
}

//Login
exports.userLoginController=async(req,res)=>{
    console.log("Inside userLoginController");
    console.log(req.body);
    const{email,password}=req.body
    //Check if Existing User
    const existingUser=await users.findOne({email})
    console.log(existingUser);
    
    if(existingUser){
        const isPasswordMatch=await bcrypt.compare(password,existingUser.password)
        console.log(isPasswordMatch);
        if(isPasswordMatch){
            const token=jwt.sign({userMail:email},process.env.SECRET_KEY)
            
            
            res.status(200).json({success:true,existingUser:existingUser,token:token})
        }else{
            res.status(401).json({
                success:false,
                message:"not an authorized user..."
            })
        }
    }else{
        //Need Registration
        res.status(404).json({
            success:false,
                message:"User not found..."
        })
    }
}

//Officers View Controlling
exports.officersController=async(req,res)=>{
    console.log("Inside officersController");
    const districtData=await officers.find()
    res.status(200).json(districtData)    
}

//For Department Address Uing Gemini API
exports.searchDepartmentAddressController=async(req,res)=>{
    console.log("Inside searchDepartmentAddressController");

    try{
        const {district,department}=req.body
        if(!district || !department){
            return res.status(400).json({message:"District and Department are required"})
        }

        const ai=new GoogleGenAI({
            apiKey:process.env.GEMINI_API_KEY
        })

        const prompt=`Find the government office details for 
        
        District:${district}
        Department:${department}

        Return only JSON in the format :
        {
        "officename":"",
        "address":"",
        "pincode":"",
        "phone":"",
        "email":""
        }
        Do not invent information . If Information is unavailable, return null
        `
        const response=await ai.models.generateContent({
            model:"gemini-3.1-flash-lite",
            contents:prompt,
            config:{
                responseMimeType:"application/json"
            }
        })

        const result=JSON.parse(response.text)
        return res.status(200).json({
            success:true,data:result
        })
    }catch(error){
        console.log("Gemini Error : ",error);
        return res.status(500).json({
            success:false,
            message:"Failed to generate office details"
        })
        
    }
}

//RTI REQUEST
exports.rtiRequestController=async(req,res)=>{
    console.log("Inside rtiRequestController");
    const{userMail}=req.payload
    const{applicantName,address,district,email,phone,authority,officeAddress,subject,information,fromDate,toDate,format,bpl}=req.body
    const newRequest=await rtiForm.create({
        applicantName,address,district,email,phone,authority,officeAddress,subject,information,fromDate,toDate,format,bpl
    })
    res.status(200).json({message:"Request Recieved...",data:newRequest})
}

//For UPDATING user
exports.editUserController=async(req,res)=>{
    console.log("Inside User Edit Controller");
    const{id}=req.params
    const{name,phone,email,gender,dob,panchayath,taluk,district,income,password}=req.body
    console.log(req.body);    
    const updatedUser=await users.findByIdAndUpdate({_id:id},{name,phone,email,gender,dob,panchayath,taluk,district,income,password},{new:true})
    res.status(201).json({message:"User updated Successfully",data:updatedUser})
}

//Find Schemes
exports.findSchemesController=async(req,res)=>{
    console.log("Inside findSchemesController");

    try{
        const {age,district,gender,income,education,category,employment}=req.body
        if(!age || !district || !gender || !income || !education || !category || !employment){
            return res.status(400).json({message:"Data are required"})
        }

        const ai=new GoogleGenAI({
            apiKey:process.env.GEMINI_API_KEY
        })

        if(!Number.isFinite(Number(age)) || Number(age) <0 || Number(income) <0){
            return res.status(400).json({success:false,message:"Invalid age or Income"})
        }
        const userDetails={age,district,gender,income,education,category,employment}

        const prompt = `
You are a Government Scheme Recommendation Assistant
for Indian citizens.

Find government schemes suitable for the following user.

USER DETAILS:
${JSON.stringify(userDetails, null, 2)}

INSTRUCTIONS:
1. Search for relevant Central Government schemes.
2. Search for relevant State Government schemes.
3. Give priority to Kerala schemes if the user's state is Kerala.
4. Match the user's age, income, category, education
   and occupation with eligibility criteria.
5. Do not invent schemes or eligibility requirements.
6. Do not claim the user is eligible if information is
   insufficient.
7. Include official government application links.
8. Mention the benefits and eligibility criteria.
9. Mention deadlines only if verified.
10. Distinguish eligible, potentially eligible and
    not eligible schemes.
11. If official information cannot be verified,
    clearly mention that.

Return ONLY valid JSON in this format:

{
  "schemes": [
    {
      "schemeName": "Scheme name",
      "government": "Central or Kerala State",
      "description": "Description",
      "benefits": ["Benefit 1", "Benefit 2"],
      "eligibility": ["Requirement 1"],
      "status": "Eligible",
      "reason": "Why this scheme matches the user",
      "officialLink": "Official URL",
      "deadline": "Not specified"
    }
  ],
  "message": "Short recommendation"
}
`;
    
        const response=await ai.models.generateContent({
            model:"gemini-3.1-flash-lite",
            contents:prompt,
            config:{
                temperature:0.2,
            }
        })

        const resultText=response.text;
        if(!resultText){
            throw new Error("Empty response from GEMINI")
        }

        //Response il ninnum json ne extract cheyyann
        const cleanedText = resultText
        .replace(/```json/gi, "")
        .replace(/```/g, "")
        .trim();

        const result=JSON.parse(cleanedText)

        return res.status(200).json({
            success:true,message:"Schemes Fetched",data:result
        })

        
    }catch(error){
        console.log("Gemini Error : ",error);
        return res.status(500).json({
            success:false,
            message:"Failed Find Schemes"
        })
    }

}

//Complaint history
exports.complaintHistoryController=async(req,res)=>{
    console.log("Inside complaintHistoryController");
    const {email}=req.body
    const complaintList=await complaints.find({email})
    res.status(200).json({message:"User Found",data:complaintList})
}
