// AI healthcare appointment controller

const mongoose = require('mongoose');
const Appointment = require('../models/appointment');
const Patient = require('../models/patient');
const Doctor = require('../models/doctor');

const getAppointments = async (req, res) => {
    const { userID } = req.body;
    try {
        const allAppointment = await Appointment.find({ doctorID: userID });
        const appointmentsWithPatientName = await Promise.all(allAppointment.map(async (appointment) => {
            const patient = await Patient.findById(appointment.patientID);
            return {
                ...appointment.toObject(),
                patientName: patient ? patient.firstname + " " + patient.lastname : 'Unknown'
            };
        }));
        res.status(200).json(appointmentsWithPatientName);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

const changeStatus = async (req, res) => {
    const { _id, status} = req.body;
    try {
        const newAppointment = await Appointment.findById(_id);
        newAppointment.status = status;
        await newAppointment.save();
        res.status(200).json(newAppointment);
    }catch(error){
        res.status(400).json({error:error.message});
    }
}

const createAppointment = async (req,res) => {
    const {patientID,doctorID,time,symptom} = req.body;
    try{
        const checkAppointment = await Appointment.findOne({ doctorID: doctorID, time: time });
        if(checkAppointment){
            res.status(409).json("This time had been appointmented,please choose other time.");
        }
        else{
            const _id = new mongoose.Types.ObjectId();
            const newAppointment = new Appointment({_id,patientID,doctorID,time,symptom,status : "Waiting for the doctor to accept."});
            await newAppointment.save();
            res.status(200).json(newAppointment);
        }
    }catch(error){
        res.status(400).json({error:error.message});
    }
}

const getDoctors = async (req,res) => {
    try{
        const doctors = await Doctor.find();
        res.status(200).json(doctors);
    }catch(error){
        res.status(400).json({error:error.message});
    }
}

module.exports = { createAppointment, getAppointments, changeStatus, getDoctors};

