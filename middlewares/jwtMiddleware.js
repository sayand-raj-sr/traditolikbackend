const jwt=require('jsonwebtoken')

const jwtMiddleware=(req,res,next)=>{
    console.log("inside jwt");
    console.log(req.headers.authorization.slice(7));
    try{
       const token=req.headers.authorization.slice(7)
       jwtVerification=jwt.verify(token,process.env.Jwtkey)
       console.log(jwtVerification);
       req.payload=jwtVerification.usermail
    }
    catch(err){
        res.status(500).json({message:"authorization error"+err})
    }
    next()
}

module.exports=jwtMiddleware