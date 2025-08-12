// AI healthcare chatbot model

const mongoose = require('mongoose');

const chatbotSchema = new mongoose.Schema({
    _id : {
        type : mongoose.Schema.Types.ObjectId,
        required : true
    },

    userID : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref:'user'
    },

    question : {
        type : String,
        required : true,
    },

    answer : {
        type : String,
        required : true,
    }
});

module.exports = mongoose.model('chatbot', chatbotSchema);