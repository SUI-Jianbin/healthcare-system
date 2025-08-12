//  AI healthcare doctor Controller

const Doctor = require('../models/doctor');

// Get controllers for all doctors
exports.getDoctors = async (req, res) => {
    try {
        const doctors = await Doctor.find(); // Get all doctors
        res.status(200).json(doctors);
    } catch (error) {
        res.status(500).json({ message: 'Failed to obtain the doctor list', error });
    }
};