const User=require('../models/userModel')
const jwt=require('jsonwebtoken')


///register
exports.userRegister=async(req,res)=>{
    console.log("inside register method");
    console.log(req.body);
    const{username,email,password}=req.body
    try{
       const existingUser=await User.findOne({email})

       if(existingUser){
        res.status(409).json({message:"user already exist"})
       }
       else{
        const newUser=new User({username,email,password})
        await newUser.save()
        res.status(200).json({message:"registation successfully completted"})
       }
    }
    catch(err){
        res.status(500).json("server error"+err)
    }
}

///login

exports.userLogin=async(req,res)=>{
    console.log("inside login method");
    console.log(req.body);

    const{email,password}=req.body

    try{
        const existingUser=await User.findOne({email})

        if(!existingUser){
           return res.status(401).json({message:"User not found please register"})
        }
        if(existingUser.password!==password){
          return res.status(401).json({message:"Password Missmatch"})
        }
        
         const token=jwt.sign({usermail:existingUser.email,role:existingUser.role},process.env.Jwtkey)
         console.log(token);
         
        return res.status(200).json({message:"Login successful",existingUser,token})
       
       

    }
    catch(err){
        return res.status(500).json({message:"server error:"+err})
    }
    
}

exports.GoogleUserLogin=async(req,res)=>{
    console.log(req.body);
    const{username,email,password,photo}=req.body
    try{
      const existingUser=await User.findOne({email})
      if(existingUser){
        const token=jwt.sign({UserMail:existingUser.email,role:existingUser.role},process.env.Jwtkey)
        return res.status(200).json({existingUser,token})
      }
      else{

        const newUser=new User({username,email,password,profile:photo})
        await newUser.save()

        const token=jwt.sign({UserMail:newUser.email,role:newUser.role},process.env.Jwtkey)
        return res.status(200).json({existingUser:newUser,token})
      }
    }
    catch(err){
      res.status(500).json("server error"+err)
    }
}


//add event handler

exports.addeventhanler=async(req,res)=>{
  console.log("inside add event handler");
  console.log(req.body);
  const{username,email,password,role}=req.body
   
  try{
     const existingUser=await User.findOne({email})
     if(existingUser){
      res.status(400).json({message:"User Alredy Exist"})
     }
     else{
       const newUser=new User({username,email,password,role})
       await newUser.save()
       res.status(200).json({message:"EventHandler Added Successfully",})
     }
  }
  catch(err){
     res.status(500).json({message:"server error"+err})
  }
}

//get all user

exports.getallusers=async(req,res)=>{
  try{
     const response=await User.find({role:"traditio User"})
     res.status(200).json({message:"all users",response})
  }
  catch(err){
     res.status(500).json({message:"server error"+err})
  }
  
}
//get all eventhandler

exports.getalleventhandler=async(req,res)=>{
  try{
     const response=await User.find({role:"Event handler"})
     res.status(200).json({message:"all users",response})
  }
  catch(err){
     res.status(500).json({message:"server error"+err})
  }
  
}

//update profile user
exports.updatedprofile=async(req,res)=>{
  console.log(req.body);
  const{username,password,bio,profile}=req.body
  const email=req.payload
  const role=req.role

  const uploadedimage=req.file?req.file.filename:profile
  try{
   const updateuser=await User.findOneAndUpdate({email},{username,password,email,profile:uploadedimage,bio,role},{ new: true })
   await updateuser.save()
   res.status(200).json({message:"profile updated",updateuser})

  }
   catch(err){
     res.status(500).json({message:"server error"+err})
  }
}

//get updared user
exports.getuser=async(req,res)=>{
  const email=req.payload
  try{
      const response=await User.findOne({email})
      res.status(200).json({message:"user profile",response})

  }
    catch(err){
     res.status(500).json({message:"server error"+err})
  }
}
//update profile eventgandler
exports.updatedeventhandlerprofile=async(req,res)=>{
  console.log(req.body);
  const{username,password,bio,profile}=req.body
  const email=req.payload
  const role=req.role

  const uploadedimage=req.file?req.file.filename:profile
  try{
   const updateuser=await User.findOneAndUpdate({email},{username,password,email,profile:uploadedimage,bio,role},{ new: true })
   await updateuser.save()
   res.status(200).json({message:"profile updated",updateuser})

  }
   catch(err){
     res.status(500).json({message:"server error"+err})
  }
}

//get updared event handler
exports.geteventhandler=async(req,res)=>{
  const email=req.payload
  try{
      const response=await User.findOne({email})
      res.status(200).json({message:"user profile",response})

  }
    catch(err){
     res.status(500).json({message:"server error"+err})
  }
}
//update profile admin
exports.updatedadminprofile=async(req,res)=>{
  console.log(req.body);
  const{username,password,bio,profile}=req.body
  const email=req.payload
  const role=req.role

  const uploadedimage=req.file?req.file.filename:profile
  try{
   const updateuser=await User.findOneAndUpdate({email},{username,password,email,profile:uploadedimage,bio,role},{ new: true })
   await updateuser.save()
   res.status(200).json({message:"profile updated",updateuser})

  }
   catch(err){
     res.status(500).json({message:"server error"+err})
  }
}

//get updared admin
exports.getadmin=async(req,res)=>{
  const email=req.payload
  try{
      const response=await User.findOne({email})
      res.status(200).json({message:"admin profile",response})

  }
    catch(err){
     res.status(500).json({message:"server error"+err})
  }
}