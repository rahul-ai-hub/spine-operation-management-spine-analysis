# SpineGuide AI - Deployment Guide

## Architecture Overview

```
 YOUR DELL INSPIRON i5 LAPTOP
 ┌─────────────────────────────────────────────────┐
 │  npm run dev → http://localhost:3000             │
 │  React Frontend (SpineAnalysisViewer.tsx)        │
 │                                                  │
 │  ┌──── LOCAL MODE (default) ────┐                │
 │  │  Classic CV in browser       │                │
 │  │  No GPU needed               │                │
 │  │  Instant, ~60-70% accuracy   │                │
 │  └──────────────────────────────┘                │
 └──────────────────────┬──────────────────────────┘
                        │
        When VITE_API_URL is set, images are
        also sent to Cloud GPU for better results
                        │
                        ▼
 ┌──────────────────────────────────────────────────┐
 │  CLOUD GPU BACKEND (pick one)                    │
 │                                                  │
 │  Option A: Google Colab (FREE)                   │
 │    - T4 GPU, ngrok tunnel                        │
 │    - notebooks/spine_segmentation.ipynb           │
 │    - Good for testing / demo                     │
 │                                                  │
 │  Option B: Google Cloud Run (PRODUCTION)         │
 │    - L4/T4 GPU, auto-scaling                     │
 │    - backend/Dockerfile                          │
 │    - scripts/deploy-backend-gcloud.sh            │
 │    - $300 free credits for new accounts          │
 │                                                  │
 │  Option C: Vertex AI (ML-OPTIMIZED)              │
 │    - Managed ML endpoint                         │
 │    - Built-in monitoring + A/B testing           │
 │    - Best for production clinical use            │
 └──────────────────────────────────────────────────┘
                        │
        Returns JSON: vertebrae positions,
        labels, confidence scores
                        │
                        ▼
 ┌──────────────────────────────────────────────────┐
 │  AWS AMPLIFY (Frontend Hosting)                  │
 │  https://main.xxxxx.amplifyapp.com               │
 │                                                  │
 │  - Auto-deploy from GitHub                       │
 │  - Free tier: 1000 build min/month               │
 │  - Set VITE_API_URL env var to connect backend   │
 └──────────────────────────────────────────────────┘
```

---

## Why nnU-Net / VertXNet?

| Feature | Classic CV (Current) | nnU-Net (Cloud GPU) |
|---------|---------------------|---------------------|
| Accuracy (Dice) | ~60-70% | **> 0.95** |
| Speed | < 1 sec | 2-5 sec |
| Training data | None needed | 200+ annotated images |
| GPU required | No | Yes (T4 minimum) |
| Handles poor quality | Limited | Excellent |
| Understands anatomy | No | Yes |
| Cost | Free | $300 free credits |

**Bottom line**: Classic CV works for demos. Cloud GPU is needed for clinical-grade accuracy.

---

## Part 1: Quick Start (Google Colab - FREE)

**Time: 10 minutes. Cost: $0**

This is the fastest way to get GPU-accelerated spine segmentation working with your Google account.

### Step 1: Open Google Colab
1. Go to [Google Colab](https://colab.research.google.com) using your Google account
2. Click **File → Upload notebook**
3. Upload: `notebooks/spine_segmentation.ipynb`

### Step 2: Enable GPU
1. Click **Runtime → Change runtime type**
2. Select **GPU → T4**
3. Click **Save**

### Step 3: Run All Cells
1. Click **Runtime → Run all**
2. Wait for installation (~2 minutes)
3. The last cell starts an API server with ngrok

### Step 4: Copy the API URL
After the server starts, you'll see:
```
PUBLIC URL: https://xxxx-xx-xxx-xxx-xx.ngrok-free.app
```
Copy this URL.

### Step 5: Connect to Your React App
```bash
# In your project folder:
echo 'VITE_API_URL=https://xxxx-xx-xxx-xxx-xx.ngrok-free.app' > .env
npm run dev
```

### Step 6: Test
1. Open http://localhost:3000
2. Go to Spine Analysis
3. Upload an X-ray image
4. Click **Auto Label**
5. The image is sent to Google Colab's GPU for analysis

> **Note**: Keep the Colab tab open while using the API. Free Colab sessions timeout after ~90 minutes of inactivity.

---

## Part 2: AWS Amplify Frontend Deployment

### Prerequisites
- AWS Account (free tier available)
- GitHub repository

### Method A: Amplify Console (Easiest)

1. **Push code to GitHub**
```bash
git add .
git commit -m "Deploy SpineGuide AI"
git push origin main
```

2. **Create Amplify App**
   - Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
   - Click **New app → Host web app**
   - Select **GitHub** and authorize
   - Choose your repository and branch

3. **Build Settings** (auto-detected from `amplify.yml`):
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

4. **Set Environment Variables**
   - Go to **App settings → Environment variables**
   - Add: `VITE_API_URL` = your Cloud Run or Colab URL
   - Add: `VITE_ENABLE_AI_FEATURES` = `true`

5. **Deploy** - Click Save and deploy

Your app is live at: `https://main.xxxxxxxxxx.amplifyapp.com`

### Method B: CLI Deployment

```bash
# Using the provided script:
chmod +x scripts/deploy-amplify.sh
./scripts/deploy-amplify.sh
```

---

## Part 3: Google Cloud Run Backend (Production)

### Prerequisites
- Google Account with $300 free credits
- Docker installed
- gcloud CLI installed

### Step 1: Setup Google Cloud

```bash
# Install gcloud CLI (if not installed)
curl https://sdk.cloud.google.com | bash
exec -l $SHELL

# Login with your Google account
gcloud auth login

# Create project
gcloud projects create spineguide-ai
gcloud config set project spineguide-ai

# Enable billing (required for GPU)
# Go to: https://console.cloud.google.com/billing
```

### Step 2: Deploy (One Command)

```bash
chmod +x scripts/deploy-backend-gcloud.sh
./scripts/deploy-backend-gcloud.sh
```

Or manually:

```bash
# Build
cd backend
docker build --target cpu-base -t gcr.io/spineguide-ai/spine-api .

# Push
gcloud auth configure-docker
docker push gcr.io/spineguide-ai/spine-api

# Deploy
gcloud run deploy spine-api \
  --image gcr.io/spineguide-ai/spine-api \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --memory 4Gi \
  --cpu 2 \
  --timeout 300
```

### Step 3: Get URL and Connect

```bash
# Get the deployed URL
gcloud run services describe spine-api \
  --region us-central1 \
  --format "value(status.url)"

# Output: https://spine-api-xxxxx-uc.a.run.app
```

Set this URL as `VITE_API_URL` in:
- Local `.env` file
- AWS Amplify environment variables

---

## Part 4: GPU-Enabled Cloud Run (Maximum Accuracy)

For GPU acceleration with nnU-Net (Dice > 0.95):

```bash
# Build GPU image
cd backend
docker build --target gpu-base -t gcr.io/spineguide-ai/spine-api:gpu .
docker push gcr.io/spineguide-ai/spine-api:gpu

# Deploy with GPU (requires preview access)
gcloud run deploy spine-api \
  --image gcr.io/spineguide-ai/spine-api:gpu \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --gpu 1 \
  --gpu-type nvidia-l4 \
  --memory 8Gi \
  --cpu 4 \
  --timeout 300
```

> Request GPU access: https://cloud.google.com/run/docs/configuring/services/gpu

---

## Part 5: Training Your Own Model (Optional)

### When You Need This
- You have 200+ annotated spine X-rays
- You need hospital-specific accuracy
- You want to detect specific pathologies

### Dataset Preparation

1. **Collect images**: 200+ spine X-rays (JPG/PNG/DICOM)
2. **Annotate**: Use [CVAT](https://cvat.ai) or [LabelMe](https://github.com/labelmeai/labelme)
   - Draw polygons around each vertebra
   - Label as C1-C7, T1-T12, L1-L5, S1-S5
3. **Convert**: Export as NIfTI format (.nii.gz)

### Train on Google Colab

See `notebooks/spine_segmentation.ipynb` → Section "Option B: Train Your Own Model"

```python
# Training takes 24-48 hours on T4 GPU
!nnUNetv2_plan_and_preprocess -d 100
!nnUNetv2_train 100 3d_fullres 0 --npz
```

---

## Cost Estimation

### Free Tier (enough for POC/Demo)

| Service | What You Get Free |
|---------|-------------------|
| Google Colab | T4 GPU, ~90 min sessions |
| Google Cloud | $300 credits (90 days) |
| AWS Amplify | 1000 build min, 15GB hosting |
| Total | **$0 for 3 months** |

### Production Pricing

| Service | Cost |
|---------|------|
| Cloud Run (CPU) | ~$5/month (low traffic) |
| Cloud Run (GPU) | ~$0.35/hr (on-demand) |
| AWS Amplify | ~$3/month |
| Vertex AI | ~$0.50/hr (on-demand) |

---

## Project Structure

```
spine-operation-management/
├── amplify.yml                    # AWS Amplify build config
├── .env.example                   # Environment variables template
├── .env.production                # Production env vars
│
├── src/
│   ├── components/
│   │   └── SpineAnalysisViewer.tsx # Frontend (auto-detects cloud API)
│   └── services/
│       └── spineApi.ts            # Cloud API client
│
├── backend/
│   ├── app.py                     # FastAPI GPU backend
│   ├── requirements.txt           # Python dependencies
│   └── Dockerfile                 # Docker (GPU + CPU targets)
│
├── notebooks/
│   └── spine_segmentation.ipynb   # Google Colab notebook
│
├── scripts/
│   ├── deploy-amplify.sh          # Frontend deploy script
│   └── deploy-backend-gcloud.sh   # Backend deploy script
│
└── docs/
    └── DEPLOYMENT_GUIDE.md        # This file
```

---

## How It All Connects

```
1. User uploads X-ray in browser
          │
2. SpineAnalysisViewer checks: is VITE_API_URL set?
          │
    ┌─────┴──────┐
    │ YES         │ NO
    ▼             ▼
3a. Send to    3b. Run local
    Cloud GPU      Classic CV
    (spineApi.ts)  (in browser)
    │              │
    ▼              ▼
4a. nnU-Net    4b. Sobel +
    inference      Intensity
    Dice>0.95      profiling
    │              │
    └──────┬───────┘
           ▼
5. Display quadrilateral labels
   on canvas overlay
```

---

## Troubleshooting

### "Cloud API not reachable" in UI
- Check if Colab notebook is still running
- Verify ngrok URL hasn't expired (free tier = 2hr sessions)
- For production, use Cloud Run instead

### "GPU not available in Cloud Run"
- GPU is in preview, request access
- Use CPU deployment (slower but works)

### "Amplify build fails"
- Check Node.js version matches (18.x recommended)
- Run `npm run build` locally first to catch errors

### "CORS error"
- Backend already has CORS enabled for all origins
- For production, restrict to your Amplify domain

### "Images not detecting properly"
- Try switching detection mode (Smart vs Classic CV)
- Adjust sensitivity slider in UI
- Ensure image is a proper spine X-ray (not CT)
