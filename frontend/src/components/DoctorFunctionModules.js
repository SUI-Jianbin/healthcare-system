import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/PatientFunctionModules.css';
import MedicalAppointmenIcon from '../mockup/medical-appointment.png';

const DoctorFunctionModules = () => {
    return (
        <div className="patient-function-modules-container">
            <div className="patient-function-card">
                <div className="module-icon-container pink">
                    <Link to ="/ViewAppoinementPage">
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
        </div>
    );
};

export default DoctorFunctionModules;