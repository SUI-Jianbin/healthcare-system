import React from 'react';
import AppointmentPage from '../pages/AppointmentPage';
import Header from "../components/Header";

const ChatContainer = () => {
    return (
        <div className='dashboar-container'>
            <Header></Header>
            <AppointmentPage />
        </div>
    );
};

export default ChatContainer;