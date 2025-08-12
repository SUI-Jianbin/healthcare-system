import React from 'react';
import ChatBot from '../pages/ChatBot';
import Header from "../components/Header";

const ChatContainer = () => {
    return (
        <div className='dashboar-container'>
            <Header></Header>
            <ChatBot />
        </div>
    );
};

export default ChatContainer;