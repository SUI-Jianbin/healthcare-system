import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/PatientFunctionModules.css';
import MedicalAppointmenIcon from '../mockup/medical-appointment.png';
import InquiryIcon from '../mockup/inquiryIcon.png';
import HospitalIcon from '../mockup/hospital.png';

const PatientFunctionModules = () => {
    return (
        <div className="patient-function-modules-container">
            <div className="patient-function-card">
                <div className="module-icon-container pink">
                    <Link to ="/AppointmentContainer">
                        <img
                            src={MedicalAppointmenIcon}
                            alt="Diagnose Appointment"
                            className="appointment-icon"
                        />
                    </Link>
                </div>
                <div className="icon-text">
                    <p>Diagnose</p>
                    <p>Appointment</p>
                </div>
            </div>
            <div className="patient-function-card">
                <div className="module-icon-container green">
                    <Link to="/chat">
                        <img
                            src={InquiryIcon}
                            alt="AI Inquiry"
                            className="appointment-icon"
                        />
                    </Link>
                </div>
                <div className="icon-text">
                    <p>AI</p>
                    <p>Inquiry</p>
                </div>
            </div>
            <div className="patient-function-card">
                <div className="module-icon-container blue">
                    <Link to="/map">
                        <img
                            src={HospitalIcon}
                            alt="Diagnose Appointment"
                            className="appointment-icon"
                        />
                    </Link>
                </div>
                <div className="icon-text">
                    <p>Nearby</p>
                    <p>Hospital</p>
                </div>
            </div>
        </div>
    );
};

export default PatientFunctionModules;