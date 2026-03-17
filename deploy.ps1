# Quick Deploy Script for CODESTROM Website (Windows)
# This script helps you deploy to Netlify using their CLI

Write-Host "🚀 CODESTROM Website Deployment" -ForegroundColor Cyan
Write-Host "================================" -ForegroundColor Cyan
Write-Host ""

# Check if Netlify CLI is installed
if (!(Get-Command netlify -ErrorAction SilentlyContinue)) {
    Write-Host "📦 Installing Netlify CLI..." -ForegroundColor Yellow
    npm install -g netlify-cli
}

Write-Host "🌐 Deploying to Netlify..." -ForegroundColor Green
Write-Host ""
Write-Host "This will:" -ForegroundColor White
Write-Host "1. Create a new site on Netlify" -ForegroundColor White
Write-Host "2. Deploy your website" -ForegroundColor White
Write-Host "3. Give you a live URL" -ForegroundColor White
Write-Host ""

# Deploy to Netlify
netlify deploy --prod

Write-Host ""
Write-Host "✅ Deployment complete!" -ForegroundColor Green
Write-Host "Your site is now live!" -ForegroundColor Green
