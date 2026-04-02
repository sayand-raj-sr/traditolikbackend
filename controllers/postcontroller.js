const posts=require('../models/postmodel')


exports.addpost=async(req,res)=>{
    console.log(req.body)
    
    const{title,description,postimg}=req.body
    const userMail=req.payload
    const uploadedimage = req.file.filename  
    try{
       const newpost=new posts({title,description,postimg:uploadedimage,userMail})
       await newpost.save()
       res.status(200).json({message:"post added",newpost})
    }
    catch(err){
        res.status(500).json(err)
    }
}

exports.getpost=async(req,res)=>{
   try{
      const response=await posts.find().sort({createdAt:1})
      res.status(200).json({message:"all post fetched",response})
   }
   catch(err){
    res.status(200).json(err)
   }
}

//get post emailwise
exports.getuserpost=async(req,res)=>{
   const email=req.payload
   try{
     const response=await posts.find({userMail:email})
     res.status(200).json({message:"all post fetched",response})
   }
   catch(err){
    res.status(200).json(err)
   }
}
///get singlepost
exports.viewsinglepost=async(req,res)=>{
   console.log(req.params);
   const{id}=req.params
   try{
      const response=await posts.findOne({_id:id})
      res.status(200).json(response)
   }
   catch(err){
      res.status(500).json("error",err)
   }
}


exports.likePost = async (req, res) => {
  const { id } = req.params;
  const userMail = req.payload;

  try {
    const post = await posts.findById(id);
    if (!post) return res.status(404).json({ message: "Post not found" });

    if (!userMail) return res.status(400).json({ message: "User email missing in payload" });

    if (post.likes.includes(userMail)) {
      post.likes = post.likes.filter(email => email !== userMail); 
    } else {
      post.likes.push(userMail); 
    }

    await post.save();
    res.status(200).json(post); 
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};
