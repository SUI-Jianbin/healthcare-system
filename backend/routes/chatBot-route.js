// AI healthcare chatbot routes

const express = require('express');
const {diagnose,getMessage} = require('../controllers/ChatBotController');
const router = express.Router();

router.post('/diagnose', diagnose);
router.post('/getMessage', getMessage);

module.exports = router;