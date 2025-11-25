import express from "express";
import twilio from 'twilio';
const router = express.Router();

// Initialize Twilio client
const twilioClient = twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
const ADMIN_PHONE = "7331189623"; // The phone number to receive notifications

router.post("/", async (req, res) => {
  try {
    const { name, age, contact, department, doctor, date, message } = req.body;

    // Format the appointment details for SMS
    const appointmentDetails = `
New Appointment:
Patient: ${name}
Age: ${age}
Contact: ${contact}
Department: ${department}
Doctor: ${doctor}
Date: ${date}
Message: ${message}`;

    // Send SMS to admin
    await twilioClient.messages.create({
      body: appointmentDetails,
      to: `+91${ADMIN_PHONE}`, // Add country code for India
      from: process.env.TWILIO_PHONE_NUMBER
    });

    res.json({ 
      success: true, 
      message: "Your appointment has been booked successfully and notification has been sent!" 
    });
  } catch (error) {
    console.error('Error:', error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to book appointment. Please try again." 
    });
  }
});

export default router;