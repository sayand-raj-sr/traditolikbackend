const history=require('../models/historymodel')


exports.addhistory=async(req,res)=>{
    console.log("inside add history");
    console.log(req.body);
    const{title,description,photo}=req.body
    const userMail=req.payload
    const uploadimage=req.file?req.file.filename:photo

    try{
       const existinghistory=await history.findOne({title})
       if(existinghistory){
        res.status(400).json({message:"history alredy exist"})
       }
       const newhistory=new history({title,description,photo:uploadimage,userMail})
       await newhistory.save()
       res.status(200).json({message:"history added successfully",newhistory})
    }  
    catch(err){
        res.status(500).json(err)
    }
}

///view all history

exports.allhistory=async(req,res)=>{
    try{
       const response=await history.find()
       res.status(200).json({message:"history fetched",response})
    }
    catch(err){
        res.status(500).json(err)
    }
}

//view single

exports.viewhistory=async(req,res)=>{
    console.log(req.params);
    const{id}=req.params
    try{
     const response=await history.findOne({_id:id})
     res.status(200).json(response)
    }
      catch(err){
        res.status(500).json(err)
    }
}

// //remove history

exports.deletehistory=async(req,res)=>{
    console.log(req.params);
    const{id}=req.params

    try{
      const checkid=await history.findOne({_id:id})
      if(checkid){
        const deletedata=await history.findByIdAndDelete({_id:id})
        res.status(200).json({message:'deleted successfully',deletedata})
      }
      else{
      res.status(400).json({message:"history not found"})
     }
    }
        catch(err){
        res.status(500).json(err)
    }
    
}

//edit history

exports.edithistory = async (req, res) => {
  const { id } = req.params;
  const { title, description } = req.body;
  const photo = req.file.filename 

  try {
    const updatedhistory = await history.findOneAndUpdate(
      { _id: id },
      { title, description, photo },
      { new: true }
    );
    res.status(200).json({
      message: "History updated successfully",
      updatedhistory,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
