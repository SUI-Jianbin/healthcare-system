// AI healthcare patient model, created by jianbin

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const patientSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
    },

    lastname: {
        type: String,
        required: true,
    },

    gender: {
        type: String,
        required: true,
    },

    age: {
        type: Number,
        required: true,
    },

    weight: {
        type: Number,
        required: true,
    },

    height: {
        type: Number,
        required: true,
    },

    bmi: {
        type: Number,
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        required: true
    }
});

// Encrypt Password
patientSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

const Patient = mongoose.model('patient', patientSchema, 'patients');
module.exports = Patient;