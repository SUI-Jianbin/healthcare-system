// AI healthcare chatbot model

const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
    _id : {
        type : mongoose.Schema.Types.ObjectId,
        required : true
    },

    patientID : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref:'patient'
    },

    doctorID : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref:'doctor'
    },

    time : {
        type : String,
        required : true,
    },

    status :{
        type : String,
        required : true,
    },

    symptom :{
        type : String,
        required : true,
    }
});

module.exports = mongoose.model('appointments', appointmentSchema);