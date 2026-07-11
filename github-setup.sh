#!/bin/bash

# Market Underworld GitHub Initialization Script
# Usage: ./github-setup.sh https://github.com/USERNAME/REPO-NAME.git

REPO_URL=$1

if [ -z "$REPO_URL" ]; then
    echo "❌ Error: Please provide a repository URL."
    echo "Usage: ./github-setup.sh https://github.com/USERNAME/REPO-NAME.git"
    exit 1
fi

echo "🚀 Initializing Underworld Protocol Git Repository..."

# Initialize git
git init

# Add all files
git add .

# Initial commit
git commit -m "Initialize Underworld Protocol: Global Intelligence Node v2.4.0"

# Rename branch to main
git branch -M main

# Add remote
git remote add origin $REPO_URL

# Push to GitHub
echo "📡 Pushing code to GitHub..."
git push -u origin main

echo "✅ Deployment Complete. Node is now live on GitHub."
