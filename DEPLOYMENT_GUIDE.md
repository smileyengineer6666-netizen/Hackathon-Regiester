# 🚀 CODESTROM Website - Deployment Guide

Your website is currently running locally at **http://localhost:8080**

## ⚡ Fastest Deployment Options

### Option 1: Netlify Drop (EASIEST - 2 minutes)
**No command line needed!**

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag and drop your entire `red club register` folder
3. Get instant live URL like: `https://your-site-name.netlify.app`
4. **Done!** ✅

**Pros:**
- Instant deployment
- Free SSL certificate
- Free custom domain
- Automatic CDN
- No configuration needed

---

### Option 2: Netlify CLI (Automated)
**Use the script I created!**

```powershell
# Run this in PowerShell
.\deploy.ps1
```

Or manually:
```powershell
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

---

### Option 3: Vercel (Developer-Friendly)

```powershell
# Install Vercel CLI
npm install -g vercel

# Deploy (follow prompts)
vercel

# For production
vercel --prod
```

I've created a `deploy-vercel.json` config file for you.

---

### Option 4: GitHub Pages (Free Forever)

Follow the steps in `deploy-github.md` file I created.

**Your site will be at:**
`https://YOUR_USERNAME.github.io/codestrom-hackathon/`

---

## 📋 Before You Deploy - Checklist

- [ ] **Update Google Apps Script URL** in `script.js`
  - Find: `const SCRIPT_URL = 'YOUR_GOOGLE_APPS_SCRIPT_URL_HERE';`
  - Replace with your actual Google Apps Script Web App URL
  
- [ ] **Test the registration form** locally
  - Go to http://localhost:8080/register.html
  - Submit a test registration
  - Check if data appears in Google Sheets

- [ ] **Verify countdown timer** is working
  - Deadline: March 1, 2026, 11:59 PM

- [ ] **Test all navigation links**

---

## 🎯 My Recommendation

**For immediate deployment:** Use **Netlify Drop** (Option 1)
- No technical setup
- Instant results
- Professional URL
- Free SSL

**For long-term:** Set up **Vercel** or **GitHub Pages**
- Automatic deployments
- Version control
- Easy updates

---

## 🔧 Important Notes

### Your Current Setup:
- ✅ Static HTML/CSS/JS files
- ✅ Node.js server (for local development)
- ✅ Google Apps Script integration (for form submissions)
- ✅ Responsive design

### What Gets Deployed:
When you deploy to Netlify/Vercel/GitHub Pages, only the **static files** are hosted:
- index.html
- register.html
- style.css
- script.js
- register.js

The `server.js` is **not needed** for production - it's only for local development.

### Form Submissions:
Your registration form will work via Google Apps Script (as configured in README.md).

---

## 🆘 Need Help?

### Quick Deploy Now:
1. Open PowerShell in your project folder
2. Run: `.\deploy.ps1`
3. Follow the prompts

### Manual Deploy:
1. Go to [netlify.com/drop](https://app.netlify.com/drop)
2. Drag your folder
3. Done!

---

## 📞 Support

For deployment issues:
- Email: alfiyatechnologyservices@gmail.com
- Phone: +91 6369825791

---

**Made with ❤️ for CODESTROM by Alfiya Technologies**
