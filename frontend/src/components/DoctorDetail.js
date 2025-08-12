import React, {useEffect, useState} from 'react';
import '../styles/DoctorInfo.css';

const DoctorInfo = () => {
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
                    <div className="info-label">Experience</div>
                    <div className="info-value">{currentUser.experience} kg</div>
                </div>
                <div className="info-item">
                    <div className="info-label">Field</div>
                    <div className="info-value">{currentUser.field}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">Institution</div>
                    <div className="info-value">{currentUser.institution}</div>
                </div>
                <div className="info-item">
                    <div className="info-label">Feedback</div>
                    <div className="info-value">{currentUser.feedback}</div>
                </div>
            </div>

            <div className="description-container">
                <div className="description">
                    <strong>Self Description</strong>
                    <p>
                        {/*I’m a doctor experiencing symptoms that include [insert symptoms, e.g., fever, fatigue, or pain]. I have a history of [mention relevant medical conditions if applicable], and I’m currently seeking treatment or consultation for [insert current health concern]. I’m here to get help in managing and improving my overall health.*/}
                        {currentUser.self_description}
                    </p>
                </div>
                <div className="empty-box"></div> {}
            </div>
        </div>
    );
};

export default DoctorInfo;