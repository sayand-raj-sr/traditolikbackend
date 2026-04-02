const multer=require('multer')

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,'./uploads')
    },
    filename:(req,file,cb)=>{
        cb(null,`IMG-${file.originalname}`)
    }

})

const fileFilter=(req, file, cb)=>{
    if(file.mimetype=='image/png'||file.mimetype=='image/jpeg'||file.mimetype=="image/jpg"){
        cb(null,true)
    }
    else{
        cb(null,false)
        return cb(new Error("only accept png jpg or jpeg format"))
    }
}

const multerConfig=multer({
    storage,
    fileFilter
})

module.exports=multerConfig