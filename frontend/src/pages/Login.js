import React, { useState } from 'react';
import '../styles/Login.css';
import loginIcon from '../mockup/login-icon.png';
import { Link, useNavigate} from 'react-router-dom';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();
    const [error, setError] = useState('');

    const handleLogin = async (e) => {
        console.log("test")
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:3001/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('currentLoginUser', JSON.stringify(data.user))
                // setTimeout(() => {
                //     alert("test")
                //     navigate('/PatientDashboardPage');
                // }, 666);
                if (data.user.role === 'doctor') {
                    navigate('/DoctorDashboardPage');
                } else if (data.user.role === 'patient') {
                    navigate('/PatientDashboardPage');
                }
            }
            else {
                // Show error message from server
                setError(data.message || 'Login failed. Please try again.');
            }
        }
        catch (error) {
            console.error('Login error:', error);
            setError('Something went wrong. Please try again.');
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <img src={loginIcon} alt="Login Icon" className="login-icon" />
                <h1 className="login-title">
                    AI <span className="highlight">Health</span> Assistant
                </h1>
                <form className="login-form" onSubmit={handleLogin}>
                    <div className="input-container">
                        <input
                            type="email"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>
                    <div className="input-container">
                        <input
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>
                    <button type="submit" className="login-button">Log In</button>
                </form>
                <p className="signup-text">
                    Don’t have an account? <Link to="/register">Sign up</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;