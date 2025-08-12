import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Map from './pages/Map';
import PatientDashboardPage from "./pages/PatientDashboardPage";
import PatientProfilePage from "./pages/PatientProfilePage";
import DoctorProfilePage from "./pages/DoctorProfilePage";
import ChatBotContainer from "./components/ChatBotContainer";
import AppointmentContainer from "./components/AppointmentContainer";
import DoctorDashboardPage from "./pages/DoctorDashboardPage";
import ViewAppoinementPage from "./pages/ViewAppointmentPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate replace to="/login" />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/map" element={<Map />} />
        <Route path="/PatientDashboardPage" element={<PatientDashboardPage />} />
        <Route path="/PatientProfilePage" element={<PatientProfilePage />} />
        <Route path="/chat" element={<ChatBotContainer />} />
        <Route path="/DoctorProfilePage" element={<DoctorProfilePage />} />
        <Route path="/AppointmentContainer" element={<AppointmentContainer />} />
        <Route path="/DoctorDashboardPage" element={<DoctorDashboardPage />} />
        <Route path="/ViewAppoinementPage" element={<ViewAppoinementPage />} />
      </Routes>
    </Router>
  );
}

export default App;
