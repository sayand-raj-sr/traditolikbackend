const mongoose = require('mongoose')

const eventSchema = mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    date: {
        type:Date,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: false
    },
    type: {
        type: String,
        required: true
    },
    artist: {
        type: String,
        required:false
    },
    description: {
        type: String,
        required: false
    },
    imageurl: {
        type: String,
        required: true
    },
    eventImages: {
        type: Array,
        required: true
    },
    userMail:{
        type: String,
        required: true
    }
})

module.exports=mongoose.model('events',eventSchema)