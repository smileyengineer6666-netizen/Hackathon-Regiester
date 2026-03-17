#!/bin/bash

# Quick Deploy Script for CODESTROM Website
# This script helps you deploy to Netlify using their CLI

echo "🚀 CODESTROM Website Deployment"
echo "================================"
echo ""

# Check if Netlify CLI is installed
if ! command -v netlify &> /dev/null
then
    echo "📦 Installing Netlify CLI..."
    npm install -g netlify-cli
fi

echo "🌐 Deploying to Netlify..."
echo ""
echo "This will:"
echo "1. Create a new site on Netlify"
echo "2. Deploy your website"
echo "3. Give you a live URL"
echo ""

# Deploy to Netlify
netlify deploy --prod

echo ""
echo "✅ Deployment complete!"
echo "Your site is now live!"
