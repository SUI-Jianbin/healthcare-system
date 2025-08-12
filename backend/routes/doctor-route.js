// AI healthcare doctor Route

const express = require('express');
const router = express.Router();
const { getDoctors } = require('../controllers/DoctorController');

// Define the route to get the list of doctors
router.get('/doctors', getDoctors);

module.exports = router;