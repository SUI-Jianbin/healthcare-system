// AI healthcare support model, created by jianbin

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const supportSchema = new mongoose.Schema({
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
supportSchema.pre('save', async function (next) {
    if (this.isModified('password')) {
        this.password = await bcrypt.hash(this.password, 10);
    }
    next();
});

const Support = mongoose.model('support', supportSchema, 'supports');
module.exports = Support;