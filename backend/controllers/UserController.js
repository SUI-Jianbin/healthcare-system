// AI healthcare user controller, created by jianbin

const bcrypt = require('bcryptjs');
const Patient = require('../models/patient');
const Doctor = require('../models/doctor');

// login part
exports.login = async (req, res) => {
    const { email, password } = req.body;
    try {
        // First, search in the Patient collection
        let user = await Patient.findOne({ email });
        let role = 'patient';
        // If not found in the Patient collection, search in the Doctor collection
        if (!user) {
            user = await Doctor.findOne({ email });
            role = 'doctor';
        }
        if (!user) {
            return res.status(400).json({ message: 'AI healthcare user is not found!' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: 'This is an invalid password, please try again!' });
        }
        res.status(200).json({
            message: 'Login successful',
            user: {
                id: user._id,
                firstname: user.firstname,
                lastname: user.lastname,
                email: user.email,
                role: user.role,
                age: user.age,
                gender: user.gender,
                ...(role === 'patient' && { weight: user.weight, height: user.height, bmi: user.bmi }), // Patient-specific fields
                ...(role === 'doctor' && { experience: user.experience, field: user.field, institution: user.institution, feedback: user.feedback, self_description: user.self_description  }) // Doctor-specific fields
            }
        });
    }
    catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// register part
exports.register = async (req, res) => {
    const { firstname, lastname, age, weight, height, gender, experience, field, institution, feedback, self_description, role, email, password } = req.body;
    try {
        // Check if user already exists
        const existingUser = await (role === 'patient' ? Patient : Doctor).findOne({ email });
        if (existingUser) {
            console.log('The current user already exists:', existingUser);
            return res.status(400).json({ message: 'User already exists, please to use another email!' });
        }
        let newUser;
        // Create new user
        if (role === 'patient') {
            if (!weight || !height) {
                return res.status(400).json({ message: 'Weight and height are required to calculate BMI!' });
            }
            const heightInMeters = height / 100;  // Convert height to meters
            const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);  // Calculate BMI
            newUser = new Patient({
                firstname,
                lastname,
                gender,
                age,
                weight,
                height,
                bmi,
                email,
                password,
                role
            });
        }
        else if (role === 'doctor') {
            newUser = new Doctor({
                firstname,
                lastname,
                gender,
                age,
                experience,
                field,
                institution,
                feedback,
                self_description,
                email,
                password,
                role
            });
        }
        // Save the user to the database
        await newUser.save({ validateBeforeSave: false });
        console.log("New user saved successfully:", newUser);
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (err) {
        console.error('Error occurred:', err);
        res.status(500).json({ message: err.message });
    }
};