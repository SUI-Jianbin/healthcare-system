// AI healthcare chatbot controller

const { default: mongoose } = require('mongoose');
const chatBot = require('../models/chatBot');
const axios = require('axios');

// Chatbot
const diagnose = async (req, res) => {
    const { question, userID } = req.body;
    const apiKey = process.env.OPENAI_API_KEY;
    const apiUrl = 'https://api.openai.com/v1/chat/completions';

    try {
        const newQuestion ="Assuming you're a medical doctor, the patient ask you '" + question + "', first give me bref description, then give me some suggestion, and the final sentence must be [disease name && description && treatment plan]";
        const response = await axios.post(apiUrl, {
            model: "gpt-4o",
            messages: [{ role: 'user', content: newQuestion }],
            max_tokens: 1500
        }, {
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            }
        });

        const answer = response.data.choices[0].message.content.trim();
        const _id = new mongoose.Types.ObjectId();
        const chatbot = new chatBot({_id, userID, question, answer });
        if(answer){
            await chatbot.save();
        }
        res.status(200).json({ chatbot});
    } catch (error) {
        console.error('Error in diagnosing:', error.response ? error.response.data : error.message);
        res.status(500).json({ error: error.message });
    }
};

const getMessage = async (req,res) => {
    const {userID} = req.body;
    try{
        const chatbot = await chatBot.find({userID:userID});
        res.status(200).json(chatbot);
    }
    catch(error){
        res.status(500).json({error:error.message});
    }
}

module.exports = { diagnose, getMessage};