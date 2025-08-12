import BackgroundContainer from "../components/BackgroundContainer";
import Header from "../components/Header";
import '../styles/DoctorProfilePage.css';
import UserAvatar from '../mockup/userAvatar.png';
import Appointment from "../components/Appointment";
import UserDetail from "../components/DoctorDetail";
import React, { useState, useEffect } from 'react';
import '../styles/Header.css';
import axios from "axios";

const DoctorProfilePage = () => {
    const currentUserInfo = localStorage.getItem('currentLoginUser');
    const [currentUser, setCurrentUser] = useState("");
    const [appointments, setAppointments] = useState([]);

    useEffect(() => {

        const parsedUserInfo = currentUserInfo ? JSON.parse(currentUserInfo) : "";
        setCurrentUser(parsedUserInfo);
    }, []);

    const [selectedTab, setSelectedTab] = useState('userInfo');

    useEffect(() => {
        const storedUser = localStorage.getItem('currentLoginUser');
        let userID = storedUser ? JSON.parse(storedUser).id : null;
        if (userID) {
            const fetchAppointments = async () => {
                try {
                    const response = await axios.post(`http://localhost:3001/appointment/getAppointments`, { userID });
                    console.log(response);
                    console.log('Fetched appointments successfully:', response.data);
                    setAppointments(response.data);
                } catch (error) {
                    console.error('Error fetching appointments:', error.message);
                }
            };
            fetchAppointments();
        }
    }, []);

    const handleStatusChange =(id,status) => {
        axios.post('http://localhost:3001/appointment/changeStatus', {
            _id:id,
            status:status,
        }).then(response => {
            console.log(response.data.status);
            alert(`Appointment successfully ${response.data.status}`);
        }).catch(error => {
            alert('Failed to create appointment: ' + error.message);
        });
    }

    return (
        <div className="doctor-profile-container">
            <BackgroundContainer></BackgroundContainer>
            <Header />
            <div className='profile-container'>
                <div className="doctor-name-container">
                    <div className="avatar-container">
                        <img src={UserAvatar} alt="User Avatar" className="user-avatar" />
                    </div>
                    <div className="user-info">
                        <div className="user-name">
                            {currentUser.firstname + " " + currentUser.lastname}
                        </div>
                        <div className="user-role">
                            <span className="role-badge">Doctor</span>
                        </div>
                    </div>
                </div>
                <div className="doctor-profile-file">
                    <div className="doctor-profile-selection">
                        <div onClick={() => setSelectedTab('userInfo')}
                             className={selectedTab === 'userInfo' ? 'selection-btn-user-info active highlight' : 'selection-btn-user-info'}>
                            <h3 className="btn-text">Doctor Info</h3>
                        </div>
                        <div onClick={() => setSelectedTab('appointments')}
                             className={selectedTab === 'appointments' ? ' selection-btn-health-records active highlight' : 'selection-btn-health-records'}>
                            <h3 className="btn-text">Appointments</h3>
                        </div>
                    </div>
                    <div className="doctor-profile-canvas">
                        {selectedTab === 'appointments' && (
                            appointments.map((appointment, index) => (
                                <Appointment
                                    key={index}
                                    patientName={appointment.patientName}
                                    time = {appointment.time}
                                    status={appointment.status}
                                    condition={appointment.symptom}
                                    onAccept={()=> handleStatusChange(appointment._id,"Accepted")}
                                    onReject={()=>handleStatusChange(appointment._id,"Rejected")}
                                />
                            ))
                        )}
                        {selectedTab === 'userInfo' && <UserDetail />}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DoctorProfilePage;
