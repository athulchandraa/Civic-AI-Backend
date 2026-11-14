const cloudinary=require('../config/cloudinary')

const uploadToCloudinary=(file)=>{
    return new Promise((resolve,reject)=>{
        const uploadStream=cloudinary.uploader.upload_stream(
            {
                folder:"civic-ai/complaints",
                resource_type:"auto"
            },
            (error,result)=>{
                if(error){
                    return reject(error)
                }
                resolve({
                    fileName:file.originalname,
                    fileUrl:result.secure_url,
                    publicId:result.public_id,
                    fileType:file.mimetype,
                })
            }
        )
        uploadStream.end(file.buffer)
    })
}

module.exports=uploadToCloudinary
