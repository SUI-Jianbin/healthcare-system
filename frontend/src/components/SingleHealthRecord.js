import React, { useState } from 'react';
import '../styles/SingleHealthRecord.css';
import DiseaseIcon from '../mockup/diseaseIcon.png';

const HealthRecordItem = ({ diseaseName, category, status, date, onClick }) => {
    return (
        <div className="health-record-item" onClick={onClick}>
            <div className="record-left">
                <div className="icon-container">
                    <img src={DiseaseIcon} alt="Disease Icon" className="record-icon" />
                </div>
                <div className="record-info">
                    <p className="disease-name">{diseaseName}</p>
                    <span className="category-badge">{category}</span>
                </div>
            </div>
            <div className="record-right">
                <span className={`status-badge ${status.toLowerCase()}`}>{status}</span>
                <h1 className="record-date">{date}</h1>
            </div>
        </div>
    );
};

const SingleHealthRecord = ({ diseaseName, category, status, date, description }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className="health-records-container">
            <HealthRecordItem
                diseaseName={diseaseName}
                category={category}
                status={status}
                date={date}
                onClick={handleOpenModal}
            />
            {isModalOpen && (
                <div className="modal-overlay" onClick={handleCloseModal}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        <p>{description}</p>
                        <button onClick={handleCloseModal}>Close</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SingleHealthRecord;