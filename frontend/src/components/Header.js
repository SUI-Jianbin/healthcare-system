import React from 'react';
import {useState, useEffect} from 'react';
import '../styles/Header.css';
import AIAssistantIcon from '../mockup/ai-assistant.png';
import UserIcon from '../mockup/userIcon.png';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Header = () => {
    const currentUserInfo = localStorage.getItem('currentLoginUser');
    const [currentUser, setCurrentUser] = useState("");
    const [onShow, setOnShow] = useState(false);
    useEffect(() => {
        const parsedUserInfo = currentUserInfo ? JSON.parse(currentUserInfo) : "";
        setCurrentUser(parsedUserInfo);
    }, []);

    const apiKey = '6579e1ca622c41b88dc3a8320042f7d5';
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [currentShowNews, setCurrentShowNews] = useState("");

    useEffect(() => {
        const fetchNews = async () => {
            try {
                const url = `https://newsapi.org/v2/everything?q=medical&pageSize=5&apiKey=${apiKey}`;
                const response = await axios.get(url);
                setNews(response.data.articles);
                setLoading(false);
            } catch (err) {
                setError(err);
                setLoading(false);
            }
        };
        fetchNews();
    }, []);

    useEffect(() => {
        if (news.length > 0) {
            const randomIndex = Math.floor(Math.random() * news.length);
            setCurrentShowNews(news[randomIndex]);
        }
    }, [news]);
    const handleNewsClick = () => {
        setOnShow(!onShow);
    }
    const navigate = useNavigate();
    const handleUserIconClick = () => {
        const currentRole = currentUser.role;
        currentRole == "doctor" ? navigate('/DoctorProfilePage') : navigate('/PatientProfilePage');
    };

    return (
        <div className="header">
            <div className={`icon-left ${onShow ? 'show-class' : ''}`}>
                <img src={AIAssistantIcon} alt="ChatbotIcon" className="icon"/>
                <div className="message" onClick={handleNewsClick}>
                    Good morning, {currentUser?.firstname || 'Guest'} {currentUser?.lastname || ''}!
                    <br />
                    <h1 className="news-title"> {"Do you know:" + currentShowNews.title}</h1>
                    {onShow &&
                        <div className="news-content">
                            <p>{currentShowNews.content.substring(0, 200)}</p>
                            <br />
                            <span>See origin at: <span className="news-content-url">{currentShowNews.url}</span></span>
                        </div>}
                </div>
            </div>
            <div className="icon-right" onClick={handleUserIconClick}>
                <img src={UserIcon} alt="UserIcon" className="user-icon"/>
            </div>
        </div>
    );
};
export default Header;