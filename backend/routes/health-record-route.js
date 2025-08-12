const express = require('express');
const router = express.Router();
const healthRecordController = require('../controllers/HealthRecordController');

router.post('/create-health-record', healthRecordController.createHealthRecord);
router.get('/PatientProfile/:userID', healthRecordController.getHealthRecordWithUserID);

module.exports = router;