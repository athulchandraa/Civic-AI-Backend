// const nodemailer=require('nodemailer')

const { Resend } = require('resend')

// const transporter=nodemailer.createTransport({
//     service:"gmail",
//     auth:{
//         user:process.env.EMAIL_USER,
//         pass:process.env.EMAIL_PASS
//     }
// })

// const sendEmail=async(email,subject,message)=>{

//     try{
//         console.log(email,subject,message);
//         await transporter.sendMail({
//         from:process.env.EMAIL_USER,
//         to:email,
//         subject:subject,
//         text:message
//     })
//     }catch(err){
//         console.log("Error is: ",err);
//         throw err
//     }
// }

// module.exports=sendEmail




const resend=new Resend(process.env.RESEND_KEY)

const sendEmail=async(email,subject,message)=>{
    try{
        const{data,error}=await resend.emails.send({
            from:process.env.RESEND_FROM_EMAIL,
            to:[email],
            subject:subject,
            text:message
        })
        if(error){
            console.log("Resend Error: ",error);
            throw new Error(error.message)
        }

        console.log("Email sent: ",data.id);
        return data;
        

    }catch(err){
        console.log("Email error: ",err);
        throw err
    }
}

module.exports=sendEmail