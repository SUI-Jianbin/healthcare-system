import React from 'react';
import '../styles/Appointment.css';
import PatientIcon from '../mockup/patientIcon.png';

const AppointmentItem = ({ patientName, status, time, condition,onAccept,onReject }) => {
    return (
        <div className="appointment-item">
            <div className="appointment-left">
                <div className="icon-container">
                    <img src={PatientIcon} alt="Patient Icon" className="appointment-icon" />
                </div>
                <div className="appointment-info">
                    <p className="patient-name">{patientName}</p>
                </div>
            </div>
            <div className="appointment-right">
                <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
                <span className="category-badge">{time}</span>
                <span className="condition-badge">{condition}</span>
            </div>
            <div className="action">
                <button onClick={onAccept} >Accept</button>
                <button onClick={onReject} >Reject</button>
            </div>
        </div>
    );
};

const Appointment = ({ patientName, status, time, condition,onAccept,onReject }) => {
    return (
        <div className="appointment-container">
            <AppointmentItem
                patientName={patientName}
                status={status}
                time={time}
                condition={condition}
                onAccept={onAccept}
                onReject={onReject}
            />
        </div>
    );
}

export default Appointment;