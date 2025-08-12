import React, { useState, useEffect } from 'react';
import axios from 'axios';
import '../styles/ChatBot.css';
import ChatbotPopupWindow from "../components/ChatbotPopUpWindow";

const ChatPage = () => {
    const [conversations, setConversations] = useState([]);
    const [question, setQuestion] = useState(" ");
    const [isReplyClick, setReplyClick] = useState(false);
    const [selectedReply, setSelectedReply] = useState("");

    const currentLoginPatient = localStorage.getItem("currentLoginUser");

    const handleAIChatbotReplyClick = (answer) => {
        setReplyClick(true);
        setSelectedReply(answer);
    }

    const closeReplyPopup = () => {
        setReplyClick(false);
    };

    const handleGenerateTreatmentPlanAndHealthRecord =  async (event) => {

        event.preventDefault();
        const currentLoginPatientInfo = currentLoginPatient ? JSON.parse(currentLoginPatient) : "";
        const currentUserId = currentLoginPatientInfo.id;
        const now = new Date();
        const dateString = now.toISOString().split('T')[0];
        const healthRecord = {
            userID: currentUserId,
            dateStr: dateString,
            content: selectedReply,
            diseaseCategory: "Disease"
        };

        try {
            const response = await fetch('http://localhost:3001/chatbot/create-health-record', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(healthRecord),
            });
            if (!response.ok) {
                const { message } = await response.json();
                throw new Error(message);
            }

            const responseData = await response.json();
            console.log('Health record created successfully:', responseData);
            closeReplyPopup();
            alert("Health record created successfully");

        } catch (error) {
            console.error('Error creating health record:', error.message);
        }
    };

    useEffect(() => {
        const storedUser = localStorage.getItem('currentLoginUser');
        let userID = storedUser ? JSON.parse(storedUser).id : null;
        if (userID) {
            const findMessage = async () => {
                try {
                    const response = await axios.post('http://localhost:3001/chatbot/getMessage', { userID });
                    setConversations(response.data);
                }
                catch (error) {
                    console.error('failed', error);
                }
            }
            findMessage();
        }

    }, []);

    const handleSendMessage = async () => {
        if (!question.trim()) return;
        const storedUser = localStorage.getItem('currentLoginUser');
        let userID = storedUser ? JSON.parse(storedUser).id : null;
        if (userID) {
            try {
                const response = await axios.post('http://localhost:3001/chatbot/diagnose', {
                    userID: userID,
                    question: question
                });
                console.log(response.data._id);
                console.log(response.data.answer);
                const newConversation = {
                    _id: response.data.chatbot._id,
                    userID: userID,
                    question: question,
                    answer: response.data.chatbot.answer
                };
                console.log(newConversation);
                setConversations(prevConversations => [...prevConversations, newConversation]);
                setQuestion("");
            }
            catch (error) {
                console.error('Failed', error);
            }
        }
    };

    return (
        <div className="bg">
            <div className="messageContainer">
                {conversations.map((conversation, index) => (
                    <React.Fragment key={index}>
                        <div className='chatbot-message question'>
                            <p className="question-text">{conversation.question}</p>
                        </div>
                        <div className='chatbot-message answer' onClick={() => handleAIChatbotReplyClick(conversation.answer)}>{conversation.answer}</div>
                    </React.Fragment>
                ))}
                <ChatbotPopupWindow
                    isVisible={isReplyClick}
                    onClose={closeReplyPopup}
                    generateTreatmentPlanAndHealthRecord={handleGenerateTreatmentPlanAndHealthRecord}
                />
            </div>
            <div className='inputArea'>
                <input type="text" value={question} onChange={(e) => setQuestion(e.target.value)}
                       onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} />
                <button onClick={handleSendMessage}>
                    Send
                </button>
            </div>
        </div>
    );
};
export default ChatPage;