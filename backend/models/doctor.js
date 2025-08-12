// AI healthcare doctor model, created by jianbin

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const doctorSchema = new mongoose.Schema({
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

    experience: {
        type: Number,
        required: true,
    },

    field: {
        type: String,
        required: true,
    },

    institution: {
        type: String,
        required: true,
    },

    feedback: {
        type: String,
    },

    self_description: {
        type: String,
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
doctorSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

const Doctor = mongoose.model('doctor', doctorSchema, 'doctors');
module.exports = Doctor;