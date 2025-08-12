// AI healthcare appointment Route

const express = require('express');
const router = express.Router();
const {getAppointments, createAppointment, changeStatus, getDoctors} = require('../controllers/AppointmentController');

router.post('/getAppointments', getAppointments);
router.post('/createAppointment', createAppointment);
router.post('/changeStatus', changeStatus);
router.get('/getDoctors', getDoctors);

module.exports = router;