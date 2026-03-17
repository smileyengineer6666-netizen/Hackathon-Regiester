# Deploy to GitHub Pages

## Steps:

1. **Initialize Git** (if not already done):
   ```bash
   git init
   git add .
   git commit -m "Initial commit - CODESTROM website"
   ```

2. **Create GitHub Repository**:
   - Go to [github.com](https://github.com/new)
   - Create a new repository named "codestrom-hackathon"
   - Don't initialize with README

3. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/codestrom-hackathon.git
   git branch -M main
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - Go to repository Settings → Pages
   - Source: Deploy from branch
   - Branch: main / (root)
   - Save

5. **Your site will be live at**:
   `https://YOUR_USERNAME.github.io/codestrom-hackathon/`

## Note:
Since you have a Node.js server, GitHub Pages will only serve the static files (HTML, CSS, JS). The form submission will work if you've configured Google Apps Script as mentioned in README.md.
