const express = require('express');
const path = require('path');
const cors = require('cors');
const bodyParser = require('body-parser');
const axios = require('axios');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve static files from hospital-appointmentproject/doctorcard/doct/
const frontendPath = path.join(__dirname, '../hospital-appointmentproject/doctorcard/doct');
app.use(express.static(frontendPath));

// API endpoint for appointments
app.post('/api/appointments', async (req, res) => {
  try {
    const { name, age, contact, department, doctor, date, message } = req.body;
    
    // Forward to backend API if available
    const backendUrl = process.env.BACKEND_API_URL || 'http://localhost:5000';
    
    const response = await axios.post(`${backendUrl}/api/appointments`, {
      name, age, contact, department, doctor, date, message
    });
    
    res.json(response.data);
  } catch (error) {
    console.error('Error:', error.message);
    res.status(500).json({ 
      success: false, 
      message: "Failed to book appointment. Please try again." 
    });
  }
});

// Serve frontend SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendPath, 'homepage.html'));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
