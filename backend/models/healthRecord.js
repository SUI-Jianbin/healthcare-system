// AI healthcare health record model

const mongoose = require('mongoose');

const HealthRecordSchema = new mongoose.Schema({
    userID : {
        type : mongoose.Schema.Types.ObjectId,
        required : true,
        ref:'patients'
    },

    diseaseName : {
        type : String,
        required : true,
    },

    diseaseCategory : {
        type : String,
        required : true,
    },

    diseaseDescription : {
        type : String,
        required : true,
    },

    occurDate : {
        type : String,
        required : true,
    },

    treatmentPlan : {
        type : String,
        required : true,
    }
});

module.exports = mongoose.model('healthRecord',HealthRecordSchema);