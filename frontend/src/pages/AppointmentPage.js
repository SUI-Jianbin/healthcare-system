import React, { useState, useEffect } from 'react';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import "react-datepicker/dist/react-datepicker.css";
import '../styles/AppointmentPage.css';

const AppointmentPage = () => {
    const [doctors, setDoctors] = useState([]);
    const [selectedDoctor, setSelectedDoctor] = useState(null);
    const [appointmentDate, setAppointmentDate] = useState(new Date());
    const [selectedTimeSlot, setSelectedTimeSlot] = useState('');
    const [symptom, setSymptom] = useState('');

    const timeSlots = [
        "09:00 - 10:00", "10:00 - 11:00", "11:00 - 12:00",
        "12:00 - 13:00", "13:00 - 14:00", "14:00 - 15:00",
        "15:00 - 16:00", "16:00 - 17:00"
    ];

    useEffect(() => {
        axios.get('http://localhost:3001/appointment/getDoctors')
            .then(response => setDoctors(response.data))
            .catch(error => console.error('Error fetching doctors:', error));
    }, []);

    const handleAppointmentCreate = () => {
        if (!selectedDoctor || !appointmentDate || !selectedTimeSlot || !symptom) {
            alert('Please fill all the fields');
            return;
        }
        axios.post('http://localhost:3001/appointment/createAppointment', {
            patientID: JSON.parse(localStorage.getItem("currentLoginUser")).id,
            doctorID: selectedDoctor,
            time: `${appointmentDate.toLocaleDateString()} ${selectedTimeSlot}`,
            symptom
        }).then(response => {
            alert('Appointment successfully created');
        }).catch(error => {
            alert('Failed to create appointment: ' + error.message);
        });
    };

    return (
        <div className="patient-appointment-container">
            <div className="title">Book an Appointment</div>
            <div className="doctor-selection">
                <ul className="doctor-list">
                    {doctors.map((doctor) => (
                        <li key={doctor._id} onClick={() => setSelectedDoctor(doctor.id)}>
                            <input
                                type="radio"
                                name="doctorSelection"
                                value={doctor._id}
                                checked={selectedDoctor === doctor._id}
                                onChange={() => setSelectedDoctor(doctor._id)}
                            />
                            {doctor.firstname + " " + doctor.lastname} - {doctor.age} - {doctor.gender} - {doctor.field} - {doctor.experience} - {doctor.self_description}
                        </li>
                    ))}
                </ul>
            </div>
            <div className="date-picker-container">
                <DatePicker
                    inline
                    selected={appointmentDate}
                    onChange={date => setAppointmentDate(date)}
                />
                <div className="time-slots">
                    {timeSlots.map(slot => (
                        <button
                            key={slot}
                            className={`time-slot ${selectedTimeSlot === slot ? 'selected' : ''}`}
                            onClick={() => setSelectedTimeSlot(slot)}
                        >
                            {slot}
                        </button>
                    ))}
                </div>
            </div>
            <div className="input-area">
                <input
                    type="text"
                    className="input-field full-width"
                    value={symptom}
                    onChange={(e) => setSymptom(e.target.value)}
                    placeholder="Describe your symptoms"
                />
                <button className="button" onClick={handleAppointmentCreate}>Confirm Appointment</button>
            </div>
        </div>
    );
};

export default AppointmentPage;