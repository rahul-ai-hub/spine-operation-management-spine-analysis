#!/bin/bash
# SpineGuide AI - Deploy backend to Google Cloud Run
#
# Prerequisites:
#   1. Google Cloud account with billing enabled
#   2. gcloud CLI installed: https://cloud.google.com/sdk/docs/install
#   3. Docker installed
#
# Usage:
#   chmod +x scripts/deploy-backend-gcloud.sh
#   ./scripts/deploy-backend-gcloud.sh

set -e

# ---- Configuration ----
PROJECT_ID="${GCP_PROJECT_ID:-spineguide-ai}"
REGION="${GCP_REGION:-us-central1}"
SERVICE_NAME="spine-api"
IMAGE_NAME="gcr.io/${PROJECT_ID}/${SERVICE_NAME}"

echo "========================================="
echo "  SpineGuide AI - Backend Deployment"
echo "========================================="
echo ""
echo "Project:  ${PROJECT_ID}"
echo "Region:   ${REGION}"
echo "Service:  ${SERVICE_NAME}"
echo ""

# Step 1: Authenticate (if not already)
echo "Step 1: Checking authentication..."
if ! gcloud auth list --filter=status:ACTIVE --format="value(account)" | head -1 > /dev/null 2>&1; then
    echo "  Logging in to Google Cloud..."
    gcloud auth login
fi

# Step 2: Set project
echo "Step 2: Setting project..."
gcloud config set project "${PROJECT_ID}" 2>/dev/null || {
    echo "  Creating project ${PROJECT_ID}..."
    gcloud projects create "${PROJECT_ID}" --name="SpineGuide AI"
    gcloud config set project "${PROJECT_ID}"
}

# Step 3: Enable required APIs
echo "Step 3: Enabling APIs..."
gcloud services enable run.googleapis.com
gcloud services enable artifactregistry.googleapis.com
gcloud services enable containerregistry.googleapis.com

# Step 4: Build Docker image
echo "Step 4: Building Docker image..."
cd "$(dirname "$0")/../backend"

# Use CPU-only target for cost efficiency (change to gpu-base for GPU)
docker build --target cpu-base -t "${IMAGE_NAME}:latest" .

# Step 5: Push to Google Container Registry
echo "Step 5: Pushing to GCR..."
gcloud auth configure-docker --quiet
docker push "${IMAGE_NAME}:latest"

# Step 6: Deploy to Cloud Run
echo "Step 6: Deploying to Cloud Run..."
gcloud run deploy "${SERVICE_NAME}" \
    --image "${IMAGE_NAME}:latest" \
    --platform managed \
    --region "${REGION}" \
    --allow-unauthenticated \
    --memory 4Gi \
    --cpu 2 \
    --timeout 300 \
    --max-instances 3 \
    --set-env-vars "PORT=8000"

# For GPU-enabled deployment (requires Cloud Run GPU preview access):
# gcloud run deploy "${SERVICE_NAME}" \
#     --image "${IMAGE_NAME}:latest" \
#     --platform managed \
#     --region "${REGION}" \
#     --allow-unauthenticated \
#     --gpu 1 \
#     --gpu-type nvidia-l4 \
#     --memory 8Gi \
#     --cpu 4 \
#     --timeout 300

# Step 7: Get the URL
echo ""
echo "========================================="
SERVICE_URL=$(gcloud run services describe "${SERVICE_NAME}" --region="${REGION}" --format="value(status.url)")
echo "  DEPLOYED SUCCESSFULLY!"
echo ""
echo "  API URL: ${SERVICE_URL}"
echo ""
echo "  Add to your React app .env:"
echo "  VITE_API_URL=${SERVICE_URL}"
echo ""
echo "  Or set in AWS Amplify console:"
echo "  Environment variables → VITE_API_URL"
echo "========================================="
