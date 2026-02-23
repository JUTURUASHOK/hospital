# 🏥 Hospital Appointment System - DEPLOYMENT GUIDE

## **Quick Deployment (2 Methods)**

---

## **METHOD 1: Deploy to Render (RECOMMENDED - FREE)**

### Step 1: Set up Free MongoDB Database
1. Go to https://www.mongodb.com/cloud/atlas
2. Sign up with Google/GitHub
3. Create a free cluster
4. Get connection string like: `mongodb+srv://username:password@cluster.mongodb.net/hospital`

### Step 2: Push to GitHub
```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/hospital-appointment.git
git push -u origin main
```

### Step 3: Deploy on Render
1. Go to https://render.com
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Fill in settings:
   - **Name:** hospital-appointment-backend
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
5. Add Environment Variables:
   ```
   PORT=5000
   MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/hospital?retryWrites=true&w=majority
   TWILIO_ACCOUNT_SID=[YOUR_TWILIO_ACCOUNT_SID]
   TWILIO_AUTH_TOKEN=[YOUR_TWILIO_AUTH_TOKEN]
   TWILIO_PHONE_NUMBER=[YOUR_TWILIO_PHONE_NUMBER]
   ```
6. Click "Deploy"
7. **Your Backend URL:** `https://hospital-appointment-backend.onrender.com`

### Step 4: Deploy Frontend on Netlify
1. Go to https://netlify.com
2. Click "Add new site" → "Deploy manually"
3. Drag and drop `hospital-appointmentproject/doctorcard/doct/` folder
4. Update API endpoint in JavaScript files to use your Render backend URL

---

## **METHOD 2: Deploy Using Heroku (Alternative)**

### Step 1: Install Heroku CLI
```bash
npm install -g heroku
heroku login
```

### Step 2: Create Heroku App
```bash
heroku create hospital-appointment-system
```

### Step 3: Set Environment Variables
```bash
heroku config:set PORT=5000
heroku config:set MONGO_URI="mongodb+srv://..."
heroku config:set TWILIO_ACCOUNT_SID="[YOUR_TWILIO_ACCOUNT_SID]"
heroku config:set TWILIO_AUTH_TOKEN="[YOUR_TWILIO_AUTH_TOKEN]"
heroku config:set TWILIO_PHONE_NUMBER="[YOUR_TWILIO_PHONE_NUMBER]"
```

### Step 4: Deploy
```bash
git push heroku main
```

---

## **AFTER DEPLOYMENT**

### Update Frontend API Calls
In your JavaScript files, change:
```javascript
// OLD
const API_URL = 'http://localhost:5000';

// NEW
const API_URL = 'https://hospital-appointment-backend.onrender.com';
```

### Access Your Application
- **Frontend:** https://your-hospital-app.netlify.app
- **Backend API:** https://hospital-appointment-backend.onrender.com/api/appointments
- **Mobile:** Same links work on any device!

---

## **TESTING ENDPOINTS**

```bash
# Test backend
curl https://hospital-appointment-backend.onrender.com

# Book appointment
curl -X POST https://hospital-appointment-backend.onrender.com/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "age": 30,
    "contact": "9876543210",
    "department": "Cardiology",
    "doctor": "Dr. Smith",
    "date": "2025-02-25",
    "message": "Check-up"
  }'
```

---

## **TROUBLESHOOTING**

### Backend won't deploy?
- Check if all dependencies are in package.json
- Verify .env variables are set in Render dashboard
- Check logs: `render logs hospital-appointment-backend`

### API calls failing from frontend?
- Make sure frontend URL is updated
- Check CORS is enabled in backend
- Verify backend is running

### Database connection issues?
- Test MongoDB URI on https://www.mongodb.com/docs/manual/tools/mongodb-uri-syntax/
- Whitelist your IP in MongoDB Atlas

---

## **FINAL LINKS TO SHARE**

After deployment, you'll have:

✅ **Frontend Link (Mobile & Desktop Compatible):**
```
https://your-hospital-app.netlify.app
```

✅ **API Link:**
```
https://hospital-appointment-backend.onrender.com
```

**Share these links to access from any device globally!**

---

## **Support Files Included**
- `.env` - Configuration template
- `.gitignore` - Git ignore rules
- `app.json` - Render/Heroku configuration
- `package.json` - Dependencies

