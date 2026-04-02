const events=require('../models/eventmodel')
const stripe = require('stripe')(process.env.paymentKey);

exports.addevent=async(req,res)=>{
   console.log('inside add event');
   console.log(req.body)
   const{title,category,date,time,location,price,type,artist,description,imageurl}=req.body
   var userMail=req.payload
   var eventImages=[]
   // console.log(req.files);
   req.files.map(item=>eventImages.push(item.filename))
   console.log(title,category,date,time,location,price,type,artist,description,imageurl,userMail,eventImages);
   try{
      const Existingevent=await events.findOne({title,date,userMail})
      if(Existingevent){
         res.status(400).json({message:"event already exist"})
      }
      else{
         const newEvent=await events({title,category,date,time,location,price,type,artist,description,imageurl,userMail,eventImages})
         await newEvent.save()
         res.status(200).json({message:"event added successfully",newEvent})
      }
   }
   catch(err){
      res.status(500).json({message:"server error",err})
   }
}
//edit event

exports.editevent=async(req,res)=>{
   console.log('inside add event');
   console.log(req.body)
   const { id } = req.params
   const{title,category,date,time,location,price,type,artist,description,imageurl}=req.body
   var userMail=req.payload
   var eventImages=[]
   req.files.map(item=>eventImages.push(item.filename))
   try{
       const updateevent=await events.findOneAndUpdate({_id:id},{title,category,date,time,location,price,type,artist,description,imageurl,userMail,eventImages},{new:true})
       res.status(200).json({message:"event Updated successfully",updateevent})

   }
    catch(err){
      res.status(500).json({message:"server error",err})
   }
}
// gethomeevent

exports.DisplayHomeEvent=async(req,res)=>{
   try{
      const response=await events.find().sort({_id:-1}).limit(3)
      res.status(200).json(response)
   }
   catch(err){
      res.status(500).json("SERVER ERROR",err)
   }
}

//get all events

exports.Displayallevents=async(req,res)=>{
   try{
     const response=await events.find()
     res.status(200).json({meaasge:"alldata fetched",response})
   }
   catch(err){
     res.status(500).json({message:"Error",err})
   }
}

//viewevzent

exports.viewEvent=async(req,res)=>{
   console.log(req.params);
   const{id}=req.params
   try{
      const response=await events.findOne({_id:id})
      res.status(200).json(response)
   }
   catch(err){
      res.status(500).json("error",err)
   }
}

//delete event

exports.deleteevent=async(req,res)=>{
    console.log(req.params);
    const{id}=req.params

    try{
      const checkid=await events.findOne({_id:id})
      if(checkid){
        const deletedata=await events.findByIdAndDelete({_id:id})
        res.status(200).json({message:'deleted successfully',deletedata})
      }
      else{
      res.status(400).json({message:"event not found"})
     }
    }
        catch(err){
        res.status(500).json(err)
    }
    
}

//payment


exports.bookevent = async (req, res) => {
  console.log("inside payment");

  const {
    _id,
    name,
    type,
    time,
    location,
    imageUrl,
    quantity,
    price,
    category,
  } = req.body;

  const email = req.payload.userMail;

  try {
    const line_items = [
      {
        price_data: {
          currency: "inr",
          product_data: {
            name,
            images: [imageUrl],
            metadata: {
              eventId: _id,
              type,
              time,
              location,
              category,
              userMail: email,
            },
          },
          unit_amount: Math.round(Number(price) * 100), // INR paise
        },
        quantity,
      },
    ];

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      success_url: "http://localhost:5173/user/paymentsucess",
      cancel_url: "http://localhost:5173/user/paymentError",
      line_items,
      mode: "payment",
    });

    // RETURN SESSION URL
    res.status(200).json({
      message: "success",
      session,
      sessionUrl: session.url,  // <-- IMPORTANT
      sessionID: session.id,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

