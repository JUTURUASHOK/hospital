#!/bin/bash

echo "🏥 Hospital Appointment System - Quick Deploy Script"
echo "======================================================"
echo ""
echo "Step 1: Initialize Git Repository"
git init
git add .
git commit -m "Initial commit - Hospital Appointment System"

echo ""
echo "Step 2: Set up GitHub Repository"
echo "Go to https://github.com/new and create a repository named 'hospital-appointment'"
echo ""
read -p "Enter your GitHub repository URL (e.g., https://github.com/yourusername/hospital-appointment): " repo_url

git remote add origin $repo_url
git branch -M main
git push -u origin main

echo ""
echo "✅ Code pushed to GitHub!"
echo ""
echo "Step 3: Deploy to Render"
echo "1. Go to https://render.com"
echo "2. Click 'New +' → 'Web Service'"
echo "3. Connect your GitHub repository"
echo "4. Set Environment Variables:"
echo "   - PORT=5000"
echo "   - MONGO_URI=your_mongodb_connection_string"
echo "   - TWILIO_ACCOUNT_SID=[YOUR_TWILIO_ACCOUNT_SID]"
echo "   - TWILIO_AUTH_TOKEN=[YOUR_TWILIO_AUTH_TOKEN]"
echo "   - TWILIO_PHONE_NUMBER=[YOUR_TWILIO_PHONE_NUMBER]"
echo ""
echo "✅ Deployment complete!"
