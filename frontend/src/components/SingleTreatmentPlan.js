import DiseaseIcon from "../mockup/diseaseIcon.png";
import React from "react";
import "../styles/SingleHealthRecord.css"

const SingleTreatmentPlan = ({treatmentPlan}) => {
    return (
        <div className="health-records-container">
            <div className="health-record-item">
                <div className="record-left">
                    <div id="treatment_plan">
                        <img src={DiseaseIcon} alt="Disease Icon" className="record-icon" />
                    </div>
                    <div className="record-info">
                        <p className="disease-name">{treatmentPlan}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SingleTreatmentPlan;