import React, { useState } from 'react';
import '../styles/Register.css';
import loginIcon from '../mockup/login-icon.png';
import {Link} from "react-router-dom";

const Register = () => {
    const [formData, setFormData] = useState({
        firstname: '',
        lastname: '',
        age: '',
        weight: '',
        height:'',
        gender: 'male',
        role: 'patient',
        email: '',
        password: '',
        experience: '',
        field: '',
        institution: '',
        feedback:'',
        self_description: '',
    });
    const [error, setError] = useState('');
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: name === 'age' || name === 'experience' || name === 'weight' || name === 'height'
                ? value === '' ? '' : Number(value)
                : value,
        });
    };

    const handleRegister = async (e) => {
        e.preventDefault();
        const dataToSend = { ...formData };

        if (formData.role === 'patient') {
            delete dataToSend.experience;
            delete dataToSend.field;
            delete dataToSend.institution;
            delete dataToSend.feedback;
            delete dataToSend.self_description;
        } else {
            delete dataToSend.weight;
            delete dataToSend.height;
            delete dataToSend.bmi;
        }
        console.log("Data to send: ", dataToSend);
        try {
            const response = await fetch('http://localhost:3001/users/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(dataToSend),
            });

            if (!response.ok) {
                const { message } = await response.json();
                throw new Error(message);
            }

            alert("Registration successful. Please go back login page.");
        } catch (error) {
            setError(error.message);
        }
    };

    return (
        <div className="login-page">
            <div className="login-container">
                <img src={loginIcon} alt="Login Icon" className="login-icon" />
                <h1 className="login-title">
                    AI <span className="highlight">Health</span> Assistant
                </h1>
                <form className="login-form" onSubmit={handleRegister}>
                    <div className="input-container">
                        <input
                            type="text"
                            name="firstname"
                            placeholder="Firstname"
                            value={formData.firstname}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-container">
                        <input
                            type="text"
                            name="lastname"
                            placeholder="Lastname"
                            value={formData.lastname}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-container">
                        <input
                            type="number"
                            name="age"
                            placeholder="Age"
                            value={formData.age}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    {formData.role === 'patient' && (
                        <>
                            <div className="input-container">
                                <input
                                    type="number"
                                    name="weight"
                                    placeholder="Weight (kg)"
                                    value={formData.weight}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-container">
                                <input
                                    type="number"
                                    name="height"
                                    placeholder="Height (cm)"
                                    value={formData.height}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </>
                    )}
                    <div className="input-container gender-container">
                        <label>Gender:</label>
                        <div className="gender-options">
                            <input
                                type="radio"
                                name="gender"
                                value="male"
                                checked={formData.gender === 'male'}
                                onChange={handleChange}
                            />
                            <label>Male</label>
                            <input
                                type="radio"
                                name="gender"
                                value="female"
                                checked={formData.gender === 'female'}
                                onChange={handleChange}
                            />
                            <label>Female</label>
                        </div>
                    </div>
                    <div className="input-container role-container">
                        <label>Role:</label>
                        <div className="role-options">
                            <input
                                type="radio"
                                name="role"
                                value="patient"
                                checked={formData.role === 'patient'}
                                onChange={handleChange}
                            />
                            <label>Patient</label>
                            <input
                                type="radio"
                                name="role"
                                value="doctor"
                                checked={formData.role === 'doctor'}
                                onChange={handleChange}
                            />
                            <label>Doctor</label>
                        </div>
                    </div>
                    {formData.role === 'doctor' && (
                        <>
                            <div className="input-container">
                                <input
                                    type="number"
                                    name="experience"
                                    placeholder="Years of Experience"
                                    min="0"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-container">
                                <input
                                    type="text"
                                    name="field"
                                    placeholder="Field of Expertise"
                                    value={formData.field}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-container">
                                <input
                                    type="text"
                                    name="institution"
                                    placeholder="Institution"
                                    value={formData.institution}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                            <div className="input-container">
                                <textarea
                                    name="feedback"
                                    placeholder="Feedback"
                                    value={formData.feedback}
                                    rows="2"
                                    cols="43"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="input-container">
                                <textarea
                                    name="self_description"
                                    placeholder="Self Description"
                                    value={formData.self_description}
                                    rows="3"
                                    cols="43"
                                    onChange={handleChange}
                                />
                            </div>
                        </>
                    )}
                    <div className="input-container">
                        <input
                            type="email"
                            name="email"
                            placeholder="Email"
                            value={formData.email}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="input-container">
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            value={formData.password}
                            minLength="6"
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <button type="submit" className="login-button">Sign Up</button>
                </form>
                <p className="signup-text">
                    Already have an account? <Link to="/login"> Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;