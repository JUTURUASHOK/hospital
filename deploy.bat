@echo off
echo 🏥 Hospital Appointment System - Quick Deploy
echo =============================================
echo.
echo Step 1: Initialize Git Repository
git init
git add .
git commit -m "Initial commit - Hospital Appointment System"

echo.
echo Step 2: Create GitHub Repository
echo Go to https://github.com/new and create 'hospital-appointment' repo
echo.
set /p repo_url="Enter your GitHub repository URL: "

git remote add origin %repo_url%
git branch -M main
git push -u origin main

echo.
echo Step 3: Deploy to Render
echo Go to https://render.com and:
echo 1. Create New Web Service
echo 2. Connect GitHub repo
echo 3. Set PORT=5000
echo 4. Add other environment variables
echo.
echo ✅ Ready for deployment!
pause
