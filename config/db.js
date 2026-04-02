const mongoose=require('mongoose')

mongoose.connect(process.env.DBCONNECTIONSTRING).then((res)=>{
    console.log("mongodb connected");
    
}).catch(err=>{
    console.log("mongo db connection error"+err); 
})