const Review=require('../models/reviewmodel')

exports.addreview=async(req,res)=>{
  console.log(req.payload);
  const{review,rating}=req.body
  const userMail=req.payload
  try{
    const newrewiew=new Review({review,rating,userMail})
    await newrewiew.save()
    res.status(200).json({message:"review added",newrewiew})
  }
  catch(err){
    res.status(500).json(err)
  }
}

//view all review

exports.viewallreview=async(req,res)=>{
  try{
    const response=await Review.find()
    res.status(200).json({message:"reviews",response})

  }
   catch(err){
    res.status(500).json(err)
  }
}

//wiew 10 reviews

exports.viewhomereview=async(req,res)=>{
  try{
    const response=await Review.find().sort({rating:-1}).limit(10)
    res.status(200).json({message:"reviews",response})

  }
    catch(err){
    res.status(500).json(err)
  }
}

//delete review

exports.deletereview=async(req,res)=>{
  console.log(req.params);
  const{id}=req.params
  try{
      const checkid=await Review.findOne({_id:id})
      if(checkid){
        const response=await Review.findByIdAndDelete({_id:id})
        res.status(200).json({message:'review deletted',response})
      }
      else{
        res.status(400).json({message:"review not found"})
      }
  }
     catch(err){
    res.status(500).json(err)
  }
}