import BackgroundContainer from "../components/BackgroundContainer";
import Header from "../components/Header";
import '../styles/PatientProfilePage.css';
import UserAvatar from '../mockup/userAvatar.png';
import SingleHealthRecord from "../components/SingleHealthRecord";
import UserDetail from "../components/UserDetail";
import React, { useState, useEffect } from 'react';
import SingleTreatmentPlan from "../components/SingleTreatmentPlan";

const PatientProfilePage = () => {
    const currentUserInfo = localStorage.getItem('currentLoginUser');
    const [currentUser, setCurrentUser] = useState("");
    const [userHealthRecords, setUserHealthRecords] = useState([]);
    const [userTreatmentPlans, setUserTreatmentPlans] = useState([]);

    useEffect(() => {

        const parsedUserInfo = currentUserInfo ? JSON.parse(currentUserInfo) : "";
        setCurrentUser(parsedUserInfo);
    }, []);

    const [selectedTab, setSelectedTab] = useState('userInfo');

    useEffect(() => {
        const storedUser = localStorage.getItem('currentLoginUser');
        let userID = storedUser ? JSON.parse(storedUser).id : null;

        if (userID) {
            const fetchHealthRecords = async () => {
                try {
                    const response = await fetch(`http://localhost:3001/PatientProfilePage/PatientProfile/${userID}`, {
                        method: 'GET',
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    });
                    if (!response.ok) {
                        const { message } = await response.json();
                        throw new Error(message);
                    }

                    const responseData = await response.json();
                    console.log('Fetched health records successfully:', responseData);
                    setUserHealthRecords(responseData);
                } catch (error) {
                    console.error('Error fetching health records:', error.message);
                }
            };
            fetchHealthRecords();
        }
    }, []);

    return (
        <div className="patient-profile-container">
            <BackgroundContainer></BackgroundContainer>
            <Header />
            <div className='profile-container'>
                <div className="patient-name-container">
                    <div className="avatar-container">
                        <img src={UserAvatar} alt="Doctor Avatar" className="user-avatar" />
                    </div>
                    <div className="user-info">
                        <div className="user-name">
                            {currentUser.firstname + " " + currentUser.lastname}
                        </div>
                        <div className="user-role">
                            <span className="role-badge">Patient</span>
                        </div>
                    </div>
                </div>
                <div className="patient-profile-file">
                    <div className="patient-profile-selection">
                        <div onClick={() => setSelectedTab('userInfo')}
                             className={selectedTab === 'userInfo' ? 'selection-btn-user-info active highlight' : 'selection-btn-user-info'}>
                            <h3 className="btn-text">Patient Info</h3>
                        </div>
                        <div onClick={() => setSelectedTab('treatmentPlans')}
                             className={selectedTab === 'treatmentPlans' ? ' selection-btn-health-records active highlight' : 'selection-btn-health-records'}>
                            <h3 className="btn-text">Treatment Plans</h3>
                        </div>
                        <div onClick={() => setSelectedTab('healthRecords')}
                             className={selectedTab === 'healthRecords' ? ' selection-btn-health-records active highlight' : 'selection-btn-health-records'}>
                            <h3 className="btn-text">Health Record</h3>
                        </div>

                    </div>
                    <div className="patient-profile-canvas">
                        {selectedTab === 'healthRecords' && (
                            userHealthRecords.map((record, index) => (
                                <SingleHealthRecord
                                    key={index}
                                    diseaseName={record.diseaseName}
                                    category={record.diseaseCategory}
                                    status={"New"}
                                    date={record.occurDate}
                                    description={record.diseaseDescription}
                                />
                            ))
                        )}
                        {selectedTab === 'treatmentPlans' && (
                            userHealthRecords.map((record, index) => (
                                <SingleTreatmentPlan
                                    key={index}
                                    treatmentPlan={record.treatmentPlan}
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

export default PatientProfilePage;