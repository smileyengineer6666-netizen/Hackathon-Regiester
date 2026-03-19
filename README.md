# CODESTROM Hackathon Website - Setup Instructions

## 🎯 Quick Setup

### 1. Google Sheets Integration

#### Step 1: Create a Google Sheet
1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet named "CODESTROM Registrations"
3. Add these column headers in Row 1:
   - Timestamp
   - Team Name
   - Leader Name
   - Leader Email
   - Leader Phone
   - LinkedIn ID
   - GitHub ID
   - Member 2
   - Member 3
   - Member 4
   - Total Members

#### Step 2: Create Google Apps Script
1. In your Google Sheet, click **Extensions** → **Apps Script**
2. Delete the default code and paste the following:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Add new row with registration data
    sheet.appendRow([
      data.timestamp,
      data.teamName,
      data.leaderName,
      data.leaderEmail,
      data.leaderPhone,
      data.leaderLinkedIn,
      data.leaderGitHub,
      data.member2Name,
      data.member3Name,
      data.member4Name,
      data.totalMembers
    ]);
    
    // Send confirmation email
    sendConfirmationEmail(data);
    
    return ContentService.createTextOutput(JSON.stringify({
      status: 'success',
      message: 'Registration successful'
    })).setMimeType(ContentService.MimeType.JSON);
    
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      status: 'error',
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function sendConfirmationEmail(data) {
  const recipientEmail = 'contact@trecentatechnologies.com';
  const subject = `New CODESTROM Registration: ${data.teamName}`;
  
  const emailBody = `
    New Team Registration for CODESTROM
    ====================================
    
    Team Name: ${data.teamName}
    
    Team Leader Information:
    - Name: ${data.leaderName}
    - Email: ${data.leaderEmail}
    - Phone: ${data.leaderPhone}
    - LinkedIn: ${data.leaderLinkedIn}
    - GitHub: ${data.leaderGitHub}
    
    Team Members:
    1. ${data.leaderName} (Leader)
    2. ${data.member2Name}
    ${data.member3Name !== 'N/A' ? '3. ' + data.member3Name : ''}
    ${data.member4Name !== 'N/A' ? '4. ' + data.member4Name : ''}
    
    Total Team Members: ${data.totalMembers}
    Registration Time: ${data.timestamp}
    
    ====================================
    This is an automated email from CODESTROM Registration System.
  `;
  
  // Send to Trecenta Technologies
  GmailApp.sendEmail(recipientEmail, subject, emailBody);
  
  // Send confirmation to team leader
  const leaderSubject = 'CODESTROM Registration Confirmation';
  const leaderBody = `
    Dear ${data.leaderName},
    
    Thank you for registering your team "${data.teamName}" for CODESTROM!
    
    We have successfully received your registration. Our team will review your submission and send further details to ${data.leaderEmail}.
    
    Event Details:
    - Registration Deadline: April 2, 2026, 12:00 PM
    - Abstract Submission: April 6, 2026, 12:00 PM
    - Shortlist Announcement: April 7, 2026
    
    Important Information:
    - Mode: 100% Online Event
    - Duration: 24 Hours
    - Prize Pool: ₹60,000
    
    For any queries, contact us at contact@trecentatechnologies.com or call +91 6369825791.
    
    Best regards,
    TRECENTA TECHNOLOGIES
    
    ---
    Follow us:
    LinkedIn: https://www.linkedin.com/company/trecenta-tech/
    Instagram: https://www.instagram.com/trecenta_tech
    X: https://x.com/Trecenta_Tech
  `;
  
  GmailApp.sendEmail(data.leaderEmail, leaderSubject, leaderBody);
}

function doGet() {
  return ContentService.createTextOutput('CODESTROM Registration API is running');
}
```

#### Step 3: Deploy the Script
1. Click **Deploy** → **New deployment**
2. Choose **Web app**
3. Set the following:
   - Description: "CODESTROM Registration Handler"
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**
5. **Copy the Web App URL** (it will look like: `https://script.google.com/macros/s/.../exec`)

#### Step 4: Update Your Website
1. Open `script.js`
2. Find this line:
   ```javascript
   const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';
   ```
3. Replace it with your actual Web App URL:
   ```javascript
   const SCRIPT_URL = 'https://script.google.com/macros/s/YOUR_ACTUAL_URL/exec';
   ```

### 2. Alternative: EmailJS Setup (Easier Option)

If you want a simpler alternative without Google Apps Script:

1. Go to [EmailJS](https://www.emailjs.com/)
2. Create a free account
3. Set up an email service (Gmail recommended)
4. Create an email template
5. Get your Service ID, Template ID, and Public Key
6. Update `script.js` with EmailJS integration

---

## 🚀 Running the Website

### Option 1: Simple Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve

# Using PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

### Option 2: Live Server (VS Code)
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Click "Open with Live Server"

---

## 🌐 Hosting Options

### Free Hosting:
1. **Netlify** (Recommended)
   - Drag & drop your files
   - Automatic SSL
   - Free custom domain

2. **Vercel**
   - Connect GitHub repo
   - Automatic deployments

3. **GitHub Pages**
   - Push to GitHub
   - Enable Pages in settings

4. **Firebase Hosting**
   - Free tier available
   - Fast CDN

---

## ⚙️ Important Configurations

### Update Email in script.js
Make sure to update the email sending function with your actual integration method (Google Apps Script or EmailJS).

### Test Before Launch
1. Test the countdown timer
2. Test all navigation links
3. Test the registration form
4. Verify email notifications work
5. Check mobile responsiveness

---

## 📱 Mobile Optimization
The website is fully responsive, but test on:
- iPhone (Safari)
- Android (Chrome)
- Tablet devices

---

## 🎨 Customization

### Change Colors
Edit CSS variables in `style.css`:
```css
:root {
    --primary-color: #6366f1;
    --secondary-color: #d75cf6ff;
    --accent-color: #ec4899;
}
```

### Update Countdown Date
Edit in `script.js`:
```javascript
const deadline = new Date('2026-03-01T23:59:59').getTime();
```

---

## 📞 Support

For any issues, contact:
- Email: contact@trecentatechnologies.com
- Phone: +91 6369825791

---

## ✅ Launch Checklist

- [ ] Google Sheets configured
- [ ] Apps Script deployed
- [ ] Script URL updated in code
- [ ] Email notifications tested
- [ ] All links working
- [ ] Mobile responsive
- [ ] SEO optimized
- [ ] Countdown timer working
- [ ] Form validation working
- [ ] Success modal displays correctly

---

**Made with ❤️ for CODESTROM by Trecenta Technologies**
