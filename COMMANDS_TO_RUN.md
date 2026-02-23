# Hospital Appointment System - Commands to Run

## Prerequisites
- Node.js installed: https://nodejs.org
- Git installed: https://git-scm.com
- GitHub account: https://github.com
- MongoDB Atlas account: https://mongodb.com/cloud/atlas

---

## STEP 1: Prepare Your Code Locally

```powershell
# Navigate to hospital-backend folder
cd "c:\Users\Juturu Ashok\OneDrive\Desktop\html\hospital-backend"

# Install dependencies
npm install

# Test if server starts locally
npm start
# Should see: 🚀 Server running on port 5000
# Press Ctrl+C to stop
```

---

## STEP 2: Initialize Git Repository

```powershell
# From hospital-backend folder
git init
git config user.name "Your Name"
git config user.email "youremail@gmail.com"
git add .
git commit -m "Hospital appointment system - initial commit"
```

---

## STEP 3: Push to GitHub

```powershell
# After creating repo on GitHub, copy the URL and replace below
git remote add origin https://github.com/YOUR_USERNAME/hospital-appointment.git
git branch -M main
git push -u origin main

# Verify
git remote -v
git log --oneline
```

---

## STEP 4: Verify MongoDB Connection

```powershell
# Test MongoDB connection string
npm install mongodb

# Create a test file: test-mongodb.js
# Add this code and run: node test-mongodb.js

# Code:
# const { MongoClient } = require('mongodb');
# const uri = "mongodb+srv://username:password@cluster.mongodb.net/hospital?retryWrites=true&w=majority";
# const client = new MongoClient(uri);
# client.connect().then(() => console.log("✅ Connected!")).catch(e => console.log("❌ Error:", e));
```

---

## STEP 5: Check All Environment Variables

```powershell
# View current .env file
cat .env

# Should contain:
# PORT=5000
# MONGO_URI=mongodb+srv://...
# TWILIO_ACCOUNT_SID=[YOUR_TWILIO_ACCOUNT_SID]
# TWILIO_AUTH_TOKEN=[YOUR_TWILIO_AUTH_TOKEN]
# TWILIO_PHONE_NUMBER=[YOUR_TWILIO_PHONE_NUMBER]
```

---

## STEP 6: After Deployment on Render

```powershell
# Test your live backend
$url = "https://hospital-appointment-backend.onrender.com"
Invoke-WebRequest -Uri $url

# Test API endpoint
$headers = @{"Content-Type" = "application/json"}
$body = @{
    name = "Test Patient"
    age = 25
    contact = "9876543210"
    department = "Cardiology"
    doctor = "Dr. Smith"
    date = "2025-03-01"
    message = "Check-up"
} | ConvertTo-Json

Invoke-WebRequest -Uri "$url/api/appointments" -Method POST -Headers $headers -Body $body
```

---

## STEP 7: View Deployment Logs

```powershell
# On Render.com dashboard:
# 1. Go to your Web Service
# 2. Click "Logs" tab
# 3. Monitor deployment progress

# You can also view logs via CLI if installed:
# curl https://api.render.com/v1/services/[SERVICE_ID]/events
```

---

## STEP 8: Update Frontend API URLs

In your JavaScript files, replace:
```javascript
// OLD (for local testing)
const API_BASE = "http://localhost:5000";

// NEW (for deployed app)
const API_BASE = "https://hospital-appointment-backend.onrender.com";
```

Search for these files and update:
- `hospital.js`
- `bookAppointment.html` (any JavaScript in it)
- Any other JS files making API calls

---

## STEP 9: Redeploy After Code Changes

```powershell
# Make your changes
# Then:
git add .
git commit -m "Fixed API URLs for production"
git push origin main

# Render will automatically redeploy!
# Check logs on Render dashboard
```

---

## USEFUL COMMANDS

```powershell
# Check Node version
node --version

# Check npm version
npm --version

# Install a package
npm install package-name

# List installed packages
npm list

# Check for vulnerabilities
npm audit

# Update packages
npm update

# Clear npm cache (if issues)
npm cache clean --force

# View current directory
pwd

# List files
dir

# Change directory
cd folder-name

# Go back one directory
cd ..

# View file contents
cat filename.txt
type filename.txt

# Create .env file
New-Item -Path ".env" -ItemType File
```

---

## TROUBLESHOOTING COMMANDS

```powershell
# Check if port 5000 is in use locally
netstat -ano | findstr :5000

# Kill process on port 5000
taskkill /PID [PID] /F

# Check Git status
git status

# Check Git log
git log --oneline --graph

# Check Git remote
git remote -v

# Reset last commit (be careful!)
git reset --soft HEAD~1

# View Git diff
git diff

# Stash changes temporarily
git stash

# Pop stashed changes
git stash pop
```

---

## GITHUB DESKTOP ALTERNATIVE (Easier!)

If command line is intimidating:
1. Download GitHub Desktop: https://desktop.github.com
2. Sign in with GitHub account
3. Click "File" → "Clone Repository"
4. Select your hospital-appointment repo
5. Make changes in VS Code
6. In GitHub Desktop: Write commit message → "Commit to main"
7. Click "Push origin"
8. Render will auto-deploy!

---

## FINAL DEPLOYMENT CHECKLIST

- [ ] Node.js and npm installed
- [ ] MongoDB Atlas cluster created
- [ ] .env file with all variables filled
- [ ] Dependencies installed (npm install)
- [ ] Local testing successful (npm start)
- [ ] Code pushed to GitHub
- [ ] Render Web Service created
- [ ] Environment variables set in Render
- [ ] Deployment shows "Live"
- [ ] Frontend URL tested
- [ ] API endpoint tested
- [ ] SMS notifications working
- [ ] Email confirmations working

---

## NEED HELP?

Check these documentation links:
- Express.js: https://expressjs.com
- MongoDB: https://docs.mongodb.com
- Render: https://render.com/docs
- GitHub: https://docs.github.com
- Twilio: https://www.twilio.com/docs

---

**Your hospital app will be live shortly! 🚀**

