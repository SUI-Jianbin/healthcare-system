import React from 'react';
import BackgroundContainer from "../components/BackgroundContainer";
import Header from "../components/Header";
import DoctorFunctionModules from "../components/DoctorFunctionModules";

const DoctorDashboardPage = () => {
    return (
        <div className="dashboar-container">
            <BackgroundContainer></BackgroundContainer>
            <Header></Header>
            <DoctorFunctionModules></DoctorFunctionModules>
        </div>
    );
};

export default DoctorDashboardPage;