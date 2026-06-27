# Authorized Partner - Signup Automation Test

This repository contains an end-to-end automated script to handle the entire user registration flow on the Authorized Partner platform, including real-time email OTP verification.

## 🛠️ Environment & Prerequisites
- **Language/Framework:** Node.js, Playwright
- **Libraries used:** `imapflow` (for secure mail connection), `mailparser` (for reading email content)
- **Node Version:** v18.x or above

## 🚀 Execution Steps

1. **Install Dependencies:**
   ```bash
   npm init -y
   npm install -D playwright
   npx playwright install
   npm install imapflow
   npm install mailparser


2. **Configure Gmail App Password:**
   Open `utils/email.js` and update the `auth` section with your testing Gmail account and **App Password** (Ensure IMAP is enabled in Gmail settings).

3. **Run the Script:**
   ```bash
   node signup_automation_script.js
   ```

## 📊 Test Data Strategy
- **Dynamic Email:** Generated using `own_email_id+[timestamp]@gmail.com` to support sub-addressing/plus-routing.
- **Dynamic Phone Number:** Automatically created randomly to fulfill unique field requirements.
- **Documents:** Mock PDF attachments located inside the project repository for file upload fields.
