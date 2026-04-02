const jwt=require('jsonwebtoken')

const Eventhandlerjwt=(req,res,next)=>{
    console.log("inside jwt");
    console.log(req.headers.authorization.slice(7));
   
    try{
       const token=req.headers.authorization.slice(7)
       jwtVerification=jwt.verify(token,process.env.Jwtkey)
       console.log(jwtVerification);
       req.payload=jwtVerification.usermail
       req.role=jwtVerification.role
        if(jwtVerification.role=="Event handler"){
        next();
        }
         else {
         res.status(403).json("Authorization faild only for Event handler");

        }
    }
    catch(err){
        res.status(500).json({message:"authorization error"+err})
    }
 
}

module.exports=Eventhandlerjwt