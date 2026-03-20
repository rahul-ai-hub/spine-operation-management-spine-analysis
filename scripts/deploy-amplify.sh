#!/bin/bash
# SpineGuide AI - Deploy frontend to AWS Amplify
#
# Prerequisites:
#   1. AWS Account
#   2. AWS CLI installed and configured
#   3. Amplify CLI: npm install -g @aws-amplify/cli
#
# Usage:
#   chmod +x scripts/deploy-amplify.sh
#   ./scripts/deploy-amplify.sh

set -e

echo "========================================="
echo "  SpineGuide AI - Frontend Deployment"
echo "  Target: AWS Amplify"
echo "========================================="
echo ""

PROJECT_ROOT="$(dirname "$0")/.."
cd "$PROJECT_ROOT"

# Step 1: Build the project
echo "Step 1: Building React app..."
npm ci
npm run build

echo ""
echo "  Build output: dist/"
echo ""

# Step 2: Check if Amplify CLI is installed
if ! command -v amplify &> /dev/null; then
    echo "  Amplify CLI not found. Installing..."
    npm install -g @aws-amplify/cli
fi

# Step 3: Initialize Amplify (if not already done)
if [ ! -d "amplify" ]; then
    echo "Step 2: Initializing Amplify..."
    echo ""
    echo "  Follow the prompts to connect your AWS account."
    echo ""
    amplify init
fi

# Step 4: Add hosting (if not already added)
echo "Step 3: Configuring hosting..."
amplify add hosting 2>/dev/null || echo "  Hosting already configured"

# Step 5: Publish
echo "Step 4: Publishing to Amplify..."
amplify publish

echo ""
echo "========================================="
echo "  DEPLOYMENT COMPLETE!"
echo ""
echo "  Next: Set VITE_API_URL in Amplify Console"
echo "  Go to: Amplify Console → App settings → Environment variables"
echo "========================================="
