# Deployment Instructions

## Step 1: Create GitHub Repository

1. Go to https://github.com/new
2. Repository name: `tutor-landing-page`
3. Description: "Clean, mobile-responsive landing page for tutor offering programming and math lessons"
4. Choose **Public** (or Private if you prefer)
5. **DO NOT** initialize with README, .gitignore, or license (we already have these)
6. Click **Create repository**

## Step 2: Connect and Push to GitHub

After creating the repository, run these commands:

```bash
git remote add origin https://github.com/2DAy1/tutor-landing-page.git
git branch -M main
git push -u origin main
```

Or use the provided script:
```bash
.\setup_github.bat
```

## Step 3: Deploy to Vercel (Free)

### Option A: Via Vercel Website (Easiest)

1. Go to https://vercel.com
2. Sign up/Login with GitHub
3. Click **Add New Project**
4. Import your repository: `2DAy1/tutor-landing-page`
5. Vercel will auto-detect Vite settings
6. Click **Deploy**
7. Your site will be live in ~2 minutes!

### Option B: Via Vercel CLI

```bash
npm i -g vercel
vercel login
vercel
```

Follow the prompts. Your site will be deployed!

## Your Live Site

After deployment, Vercel will give you a URL like:
- `https://tutor-landing-page.vercel.app`
- Or a custom domain if you set one up

## Automatic Deployments

- Every push to `main` branch = automatic deployment
- Preview deployments for pull requests
- All free on Vercel!

