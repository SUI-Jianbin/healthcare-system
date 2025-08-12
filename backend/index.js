/**
 *
 * Index.js for starting a server
 *
 */

require('dotenv').config();
const cors = require('cors');
const mongoose = require('mongoose');
const express = require('express');
const app = express();
const chatBot = require('./routes/chatBot-route');
const healthRecordRoutes = require('./routes/health-record-route')
const appointmentRouter = require('./routes/appointment-route');

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('MongoDB connected'))
    .catch((err) => console.error('MongoDB connection error:', err));

// Routes, add route if need
app.use('/users', require('./routes/user-route'));
app.use('/chatbot',chatBot);
app.use('/chatbot', healthRecordRoutes);
app.use('/PatientProfilePage', healthRecordRoutes);
app.use('/appointment',appointmentRouter);

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));