# AI-Healthcare-System
## Project Overview
The AI Healthcare System is an intelligent platform designed to assist patients, doctors, administrator and healthcare support teams. 
Powered by AI agent, the system provides features such as login, register, symptom diagnosis, treatment plan suggestions, appointment scheduling, nearby hospital location and health record management.
The application utilizes AI-driven symptom analysis, treatment recommendations, and supports online consultations to improve the efficiency and quality of healthcare services.
The platform also enables healthcare providers to interact with patients through AI, providing personalized care.

## Key Features
1. Patient Registration & Login: Secure authentication for patients.
2. Doctor Registration & Login: Secure authentication for doctors.
3. Patient Profile: Patients can view and edit personal profile in patient profile page.
4. Doctor Profile: Doctors can view and edit personal profile in doctor profile page.
5. AI Inquiry: Patients can check symptoms using an AI-powered Chatbot.
6. Appointment Booking: Patients can book appointments with doctors by entering data, type of problem and severity, then the system checks availability.
7. Appointment Booking: Doctors can view book appointments, they can accept or reject a selected appointment according to their workload.
8. Health Records Management: Patients can generate and view health records.
9. AI-Generated Treatment Plans: AI analyzes symptoms and generates personalized treatment suggestions.
10. Patients view Treatment Plans: Patients can view their personal treatment plans in their personal page in system.
11. Nearby Hospital Location: Patients can view nearby hospitals.

## Configuration and Deployment
1. Download source code from Canvas
2. Install libraries and packages: Node.js, npm, MongoDB etc.
3. add current device IP into Mongodb cluster network access
4. Update Database connection and port configuration in .env
5. Run React in frontend: cd frontend, npm start
6. Run Node.js in backend: cd backend, node index.js
7. Access the application: http://localhost:3000

## Advanced Technologies
1. AI agent Integration
   - OpenAI API: The AI chatbot is integrated using OpenAI’s GPT model, providing patients with symptom diagnosis and treatment suggestions.
   Natural Language Processing (NLP): The system processes patient input through NLP to improve AI diagnosis accuracy and enhance the user experience.
2. React & MVC (Application framework)
   - React Hooks: The frontend is built with React and utilizes hooks for state management and component lifecycle methods.
3. MongoDB (AWS Cloud service)
   - NoSQL Database: MongoDB is used as the primary database to store patient profiles, records, appointment data, and doctor profiles. It allows flexible schema design for medical data.
4. GitHub:
   - We use git to manage our project and do version control.
5. API (New Techniques)
   - Google Maps API: Integration with Google Maps API for locating nearby hospitals based on the user’s geolocation.
   - News API: Provide latest news at each patient and doctor page.
   
## Contact
If you have any questions or need further assistance, feel free to reach out:
Team: Mon 10-12pm Lab Group 10
Website: AI Healthcare System
