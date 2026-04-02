const mongoose=require('mongoose')


const historyschema=new mongoose.Schema({
title:{
    type:String,
    required:true
},
description:{
    type:String,
    required:true,
},
photo:{
    type:String,
    required:true
},
userMail:{
    type:String,
    required:true
}
})

module.exports=mongoose.model("history",historyschema)