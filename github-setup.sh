#!/bin/bash

# Market Underworld GitHub Initialization Script
# Targeted Repository: https://github.com/baalvionservice/market

REPO_URL="https://github.com/baalvionservice/market"

echo "🚀 Initializing Underworld Protocol Git Repository..."

# Initialize git if not already initialized
if [ ! -d ".git" ]; then
    git init
fi

# Add all files
git add .

# Initial commit
git commit -m "Initialize Underworld Protocol: Global Intelligence Node v2.4.0"

# Rename branch to main
git branch -M main

# Add remote (remove if exists)
git remote remove origin 2>/dev/null
git remote add origin $REPO_URL

# Push to GitHub
echo "📡 Pushing code to GitHub: $REPO_URL"
git push -u origin main

echo "✅ Deployment Complete. Node is now live at $REPO_URL"
