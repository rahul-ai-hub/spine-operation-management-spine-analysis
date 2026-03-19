# SpineGuide AI - AWS Amplify Deployment Guide

## Prerequisites

- AWS Account with appropriate permissions
- AWS CLI configured (`aws configure`)
- Git repository (GitHub, GitLab, Bitbucket, or CodeCommit)
- Node.js 18+ installed locally

---

## Method 1: Amplify Console (Recommended)

### Step 1: Push Code to Git Repository

```bash
# Initialize git if not already done
cd spineguide-ui
git init
git add .
git commit -m "Initial commit: SpineGuide AI UI"

# Push to GitHub (create repo first on GitHub)
git remote add origin https://github.com/YOUR_USERNAME/spineguide-ai.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy via AWS Amplify Console

1. Open [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click **"New app"** → **"Host web app"**
3. Select your Git provider (GitHub recommended)
4. Authorize AWS Amplify to access your repository
5. Select the `spineguide-ai` repository and `main` branch
6. Amplify will auto-detect the build settings from `amplify.yml`
7. Click **"Save and deploy"**

### Step 3: Configure Environment Variables

In Amplify Console → App settings → Environment variables:

| Variable | Value | Branch |
|----------|-------|--------|
| `VITE_API_URL` | `https://api.spineguide.ai/api/v1` | All |
| `VITE_DICOM_SERVER_URL` | `https://dicom.spineguide.ai` | All |
| `VITE_ENABLE_AI_FEATURES` | `true` | All |
| `VITE_APP_ENV` | `production` | main |
| `VITE_APP_ENV` | `staging` | develop |

### Step 4: Configure Custom Domain (Optional)

1. Go to **App settings** → **Domain management**
2. Click **"Add domain"**
3. Enter your domain: `app.spineguide.ai`
4. Configure subdomains:
   - `app.spineguide.ai` → main branch
   - `staging.spineguide.ai` → develop branch
5. Update DNS records as shown in Amplify

---

## Method 2: Amplify CLI

### Step 1: Install Amplify CLI

```bash
npm install -g @aws-amplify/cli
amplify configure
```

### Step 2: Initialize Amplify in Project

```bash
cd spineguide-ui
amplify init
```

Follow the prompts:
- Project name: `spineguideai`
- Environment: `dev`
- Default editor: `Visual Studio Code`
- App type: `javascript`
- Framework: `react`
- Source directory: `src`
- Distribution directory: `dist`
- Build command: `npm run build`
- Start command: `npm run dev`

### Step 3: Add Hosting

```bash
amplify add hosting
```

Select:
- Hosting with Amplify Console
- Continuous deployment (Git-based deployments)

### Step 4: Publish

```bash
amplify publish
```

---

## Method 3: Manual Deployment (S3 + CloudFront via Amplify)

### Step 1: Build Locally

```bash
cd spineguide-ui
npm ci
npm run build
```

### Step 2: Deploy via Amplify CLI

```bash
amplify add hosting
# Select: Hosting with Amplify Console
# Select: Manual deployment

amplify publish
```

---

## Build Configuration Details

### amplify.yml (Auto-generated)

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

### Custom Build Settings (Advanced)

For more control, you can modify `amplify.yml`:

```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
        - npm run type-check
    build:
      commands:
        - echo "VITE_API_URL=$VITE_API_URL" >> .env.production
        - echo "VITE_APP_ENV=$VITE_APP_ENV" >> .env.production
        - npm run build
  artifacts:
    baseDirectory: dist
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
  customHeaders:
    - pattern: '**/*'
      headers:
        - key: 'Strict-Transport-Security'
          value: 'max-age=31536000; includeSubDomains'
        - key: 'X-Content-Type-Options'
          value: 'nosniff'
        - key: 'X-Frame-Options'
          value: 'DENY'
        - key: 'X-XSS-Protection'
          value: '1; mode=block'
```

---

## Branch-Based Deployments

### Configure Multiple Environments

| Branch | Environment | URL |
|--------|-------------|-----|
| `main` | Production | `app.spineguide.ai` |
| `develop` | Staging | `staging.spineguide.ai` |
| `feature/*` | Preview | Auto-generated URL |

### Enable Preview Deployments

1. Amplify Console → App settings → Previews
2. Enable **"Pull request previews"**
3. Each PR will get a unique preview URL

---

## Performance Optimization

### Enable Caching Headers

In Amplify Console → App settings → Rewrites and redirects:

```
Source: </assets/*>
Target: </assets/*>
Type: 200 (Rewrite)
Headers:
  - Cache-Control: public, max-age=31536000, immutable
```

### Enable Gzip/Brotli Compression

Amplify automatically enables compression for:
- JavaScript files
- CSS files
- HTML files

---

## Monitoring & Alerts

### Enable Access Logs

1. Amplify Console → App settings → Access logs
2. Enable logging
3. Logs stored in S3

### Set Up CloudWatch Alarms

```bash
aws cloudwatch put-metric-alarm \
  --alarm-name "SpineGuide-5xx-Errors" \
  --metric-name "5xxErrorRate" \
  --namespace "AWS/AmplifyHosting" \
  --statistic Average \
  --period 300 \
  --threshold 5 \
  --comparison-operator GreaterThanThreshold \
  --evaluation-periods 2 \
  --alarm-actions arn:aws:sns:ap-south-1:ACCOUNT_ID:alerts
```

---

## Troubleshooting

### Build Fails

**Check build logs:**
```bash
amplify console
# Navigate to Build logs
```

**Common issues:**
1. Node version mismatch - Add `.nvmrc` file
2. Missing dependencies - Check `package.json`
3. TypeScript errors - Run `npm run type-check` locally

### 404 on Page Refresh

Ensure `public/_redirects` exists:
```
/*    /index.html   200
```

Or add rewrite rule in Amplify Console:
- Source: `</^[^.]+$|\.(?!(css|gif|ico|jpg|js|png|txt|svg|woff|woff2|ttf|map|json)$)([^.]+$)/>`
- Target: `/index.html`
- Type: `200 (Rewrite)`

### Environment Variables Not Working

1. Ensure variables start with `VITE_`
2. Rebuild after adding new variables
3. Check they're set for the correct branch

---

## Cost Estimation

### AWS Amplify Pricing (as of 2026)

| Resource | Free Tier | Paid |
|----------|-----------|------|
| Build minutes | 1,000/month | $0.01/min |
| Data served | 15 GB/month | $0.15/GB |
| Requests | 500,000/month | $0.0085/1000 |

**Estimated Monthly Cost (Production):**
- ~10 builds/day: $3.00
- ~50 GB data: $5.25
- ~2M requests: $12.75
- **Total: ~$21/month**

---

## Security Checklist

- [ ] Enable HTTPS (automatic with Amplify)
- [ ] Configure security headers in `amplify.yml`
- [ ] Set up WAF rules (via AWS WAF integration)
- [ ] Enable access logging
- [ ] Configure environment-specific API URLs
- [ ] Enable branch protection on main
- [ ] Set up deployment notifications

---

## Quick Deploy Commands

```bash
# First time setup
git clone https://github.com/YOUR_ORG/spineguide-ai.git
cd spineguide-ai/spineguide-ui
npm install
amplify init
amplify add hosting
amplify publish

# Subsequent deployments (auto via Git push)
git add .
git commit -m "Update feature"
git push origin main
# Amplify auto-deploys on push
```

---

## Support

For deployment issues:
- AWS Amplify Documentation: https://docs.amplify.aws/
- AWS Support Console: https://console.aws.amazon.com/support/
