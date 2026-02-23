# DEPLOYMENT - QUICK REFERENCE

## 3 STEPS TO LIVE DEPLOYMENT

### STEP 1: MongoDB (5 min)
- Go: https://www.mongodb.com/cloud/atlas
- Create FREE cluster
- Copy connection string
- Save it!

### STEP 2: GitHub (5 min)
```
git init
git add .
git commit -m "Deploy"
git remote add origin https://github.com/YOU/hospital-appointment
git push -u origin main
```

### STEP 3: Render (5 min)
- Go: https://render.com
- Create Web Service
- Connect GitHub repo
- Add variables:
  - PORT=5000
  - MONGO_URI=your_string
  - TWILIO_ACCOUNT_SID=[YOUR_TWILIO_ACCOUNT_SID]
  - TWILIO_AUTH_TOKEN=[YOUR_TWILIO_AUTH_TOKEN]
  - TWILIO_PHONE_NUMBER=[YOUR_TWILIO_PHONE_NUMBER]
- Deploy!

---

## YOUR LIVE LINK
```
https://hospital-appointment-backend.onrender.com
```
(Replace 'hospital-appointment-backend' with your service name)

---

## WORKS ON
✓ Desktop
✓ Mobile
✓ Tablet
✓ Anywhere with Internet

---

## COST
FREE

---

## TIME
~15 minutes

---

## FILES TO READ
1. QUICK_DEPLOY.md - Full guide
2. COMMANDS_TO_RUN.md - Commands only
3. DEPLOYMENT_INSTRUCTIONS.md - Very detailed

---

## NEED HELP?
- Check logs on Render dashboard
- Verify MongoDB connection string
- Check environment variables are set
- Make sure GitHub repo is public

---

**READY? START WITH QUICK_DEPLOY.md**
