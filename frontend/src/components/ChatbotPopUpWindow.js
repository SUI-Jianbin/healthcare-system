import React from 'react';
import '../styles/ChatbotPopupWindow.css';

const ChatbotPopupWindow = ({ isVisible, onClose, generateTreatmentPlanAndHealthRecord}) => {
    if (!isVisible) return null;

    return (
        <div className="popup-overlay" onClick={onClose}>
            <div className="popup-window" onClick={(e) => e.stopPropagation()}>
                <button className="close-button" onClick={onClose}>X</button>
                <div className="popup-content">
                    <p className="chatbot-popup-text">Do you want to generate Heath Record and Treatment Plan？</p>
                </div>
                <div className="button-group">
                    <button className="yes-button" onClick={generateTreatmentPlanAndHealthRecord} >Generate</button>
                    <button className="no-button" onClick={onClose} >Cancel</button>
                </div>
            </div>
        </div>
    );
};

export default ChatbotPopupWindow;