import React from 'react';
import BackgroundContainer from "../components/BackgroundContainer";
import Header from "../components/Header";
import PatientFunctionModules from "../components/PatientFunctionModules"

const PatientDashboardPage = () => {
    return (
        <div className="dashboar-container">
            <BackgroundContainer></BackgroundContainer>
            <Header></Header>
            <PatientFunctionModules></PatientFunctionModules>
        </div>
    );
};

export default PatientDashboardPage;