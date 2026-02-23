# Hospital Appointment System - Deployment Guide

## Deployment Instructions

### Backend Deployment (Render.com)
1. Push your code to GitHub
2. Go to https://render.com
3. Create new Web Service
4. Connect your GitHub repository
5. Set environment variables:
   - MONGO_URI: Your MongoDB Atlas connection string
   - TWILIO_ACCOUNT_SID: Your Twilio SID
   - TWILIO_AUTH_TOKEN: Your Twilio token
   - TWILIO_PHONE_NUMBER: +917331189623

### Frontend Deployment (Netlify)
1. Deploy the `hospital-appointmentproject/doctorcard/doct/` folder to Netlify
2. Update API calls to point to your Render backend URL

### Links After Deployment
- Backend API: https://your-hospital-backend.onrender.com
- Frontend: https://your-hospital-frontend.netlify.app

## Quick Start
```bash
npm install
npm start
```
