const customevents = require("../models/costamizemodal");
const stripe = require("stripe")(process.env.paymentKey);

exports.createCustomEvent = async (req, res) => {
    console.log(req.body);
    
  const { title, date, time, type, location, peopleCount } = req.body;
  const userMail = req.payload; 

  try {
    const existingevent = await customevents.findOne({ title });
    if (!existingevent) {
      const newevent = new customevents({
        title,
        date,
        time,
        type,
        location,
        peopleCount,
        userMail,
      });
      await newevent.save();
       res.status(201).json({ message: "Customization request sent", newevent });
    } else {
      return res.status(400).json({ message: "Event already exists" });
    }
  } catch (err) {
    res.status(500).json({ message: "Server error", err });
  }
};

//see all event eventhandler

exports.getallcustomize=async(req,res)=>{
    try{
      const response=await customevents.find()
      res.status(201).json({ message: "all events", response });
    }
    catch (err) {
    res.status(500).json({ message: "Server error", err });
    }
}

//view single event event handler

//viewevzent

exports.viewcustomeEvent=async(req,res)=>{
   console.log(req.params);
   const{id}=req.params
   try{
      const response=await customevents.findOne({_id:id})
      res.status(200).json(response)
   }
   catch(err){
      res.status(500).json("error",err)
   }
}

//edit event
exports.editcustomeevent=async(req,res)=>{
   console.log(req.body)
   const { id } = req.params
   const{date, description,imageUrl, location,peopleCount,price,status,time,title,type}=req.body
   var handlerMail=req.payload

   try{
      const updateevent=await customevents.findOneAndUpdate({_id:id},{date, description,imageUrl, location,peopleCount,price,status,time,title,type,handlerMail},{new:true})
      res.status(200).json({message:"event Updated successfully",updateevent})
   }
     catch(err){
      res.status(500).json("error",err)
   }
}

//show event user


exports.viewcustomeventuser=async(req,res)=>{
   const email=req.payload
   try{
     const response=await customevents.find({userMail:email})
     res.status(200).json({message:"all event fetched",response})
   }
   catch(err){
    res.status(200).json(err)
   }
  }

  ///view a single custome event
  exports.viewacustomEvent=async(req,res)=>{
     console.log(req.params);
     const{id}=req.params
     try{
        const response=await customevents.findOne({_id:id})
        res.status(200).json(response)
     }
     catch(err){
        res.status(500).json("error",err)
     }
  }

///boook custome event


/* ================= CREATE CHECKOUT SESSION ================= */
exports.bookcustomeevent = async (req, res) => {
  console.log("🔔 Inside custom event payment");

  const {
    _id,
    name,
    type,
    time,
    location,
    imageUrl,
    price,
    peopleCount,
  } = req.body;

  const email = req.payload.userMail; 

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",

      success_url:
        "http://localhost:5173/user/paymentsucess?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: "http://localhost:5173/user/paymentError",

      line_items: [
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
                peopleCount,
                userMail: email,
              },
            },
            unit_amount: price * 100, 
          },
          quantity: peopleCount,
        },
      ],
    });

    console.log(" Stripe session created:", session.id);

    res.status(200).json({
      success: true,
      sessionUrl: session.url,
      sessionID: session.id,
    });
  } catch (err) {
    console.error(" Stripe error:", err.message);
    res.status(500).json({ success: false, error: err.message });
  }
};

exports.getSessionDetails = async (req, res) => {
  try {
    const session = await stripe.checkout.sessions.retrieve(req.params.id);
    res.status(200).json(session);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
