import React, {useEffect, useState} from 'react';
import '../styles/PatientInfo.css';

const PatientInfo = () => {

    const currentUserInfo = localStorage.getItem('currentLoginUser');
    const [currentUser, setCurrentUser] = useState("");

    useEffect(() => {

        const parsedUserInfo = currentUserInfo ? JSON.parse(currentUserInfo) : "";
        setCurrentUser(parsedUserInfo);
    }, []);

    return (
        <div className="patient-info-container">
            <div className="info-grid">
                <div className="info-item">
                    <div className="info-label">Age</div>
                    <div className="info-value">{currentUser.age}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">Weight</div>
                    <div className="info-value">{currentUser.weight} kg</div>
                </div>
                <div className="info-item">
                    <div className="info-label">BMI</div>
                    <div className="info-value">{currentUser.bmi} %</div>
                </div>
                <div className="info-item">
                    <div className="info-label">Gender</div>
                    <div className="info-value">{currentUser.gender}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">Height</div>
                    <div className="info-value">{currentUser.height} cm</div>
                </div>
            </div>

            <div className="description-container">
                <div className="description">
                    <strong>Self Description</strong>
                    <p>
                        I’m a patient experiencing symptoms that include [insert symptoms, e.g., fever, fatigue, or pain]. I have a history of [mention relevant medical conditions if applicable], and I’m currently seeking treatment or consultation for [insert current health concern]. I’m here to get help in managing and improving my overall health.
                    </p>
                </div>
                <div className="empty-box"></div> {}
            </div>
        </div>
    );
};

export default PatientInfo;