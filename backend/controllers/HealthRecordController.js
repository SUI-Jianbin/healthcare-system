//  AI healthcare Health Record Controller

const HealthRecord = require('../models/healthRecord');

exports.createHealthRecord = async (req, res) => {
    try {
        const { userID, dateStr, content, diseaseCategory } = req.body;
        console.log(userID);

        const regex = /disease name:\s*(.*?)\s*&&\s*description:\s*(.*?)\s*&&\s*treatment plan:\s*(.*?)\]/;
        const matches = content.match(regex);

        let diseaseName = "Unknown";
        let diseaseDescription = "Unknown";
        let treatmentPlan = "Unknown";

        if (matches) {
            diseaseName = matches[1];
            diseaseDescription = matches[2];
            treatmentPlan = matches[3];
        } else {
            console.log('No match found.');
        }

        const newHealthRecord = new HealthRecord({
            userID,
            diseaseName,
            diseaseCategory,
            diseaseDescription,
            occurDate: dateStr,
            treatmentPlan
        });
        await newHealthRecord.save();

        res.status(201).json({ message: 'Health record created successfully', healthRecord: newHealthRecord });
    } catch (error) {
        console.error('Error in createHealthRecord:', error);
        res.status(500).json({ message: 'Failed to create health record', error: error.message });
    }
};

exports.getHealthRecordWithUserID = async (req, res) => {
    try {
        const { userID } = req.params;
        const healthRecords = await HealthRecord.find({ userID });

        if (!healthRecords || healthRecords.length === 0) {
            return res.status(404).json({ message: 'No health records found for this user.' });
        }
        res.status(200).json(healthRecords);
    } catch (error) {
        console.error('Error fetching health records with userID:', error);
        res.status(500).json({ message: 'Failed to fetch health records', error: error.message });
    }
};


