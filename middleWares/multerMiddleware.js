const multer=require('multer')

const storage=multer.memoryStorage()

const fileFilter=(req,file,cb)=>{
    const allowedType=[
        "image/jpeg","image/png","image/webp","application/pdf"
    ]

    if(allowedType.includes(file.mimetype)){
        cb(null,true);
    }else{
        cb(new Error("Only JPG< PNG< WEBP and PDF files are allowed"))
    }
};


const upload=multer({
    storage,
    fileFilter,
    limits:{
        fileSize:5*1024*1024,
        files:5
    }
})

module.exports=upload