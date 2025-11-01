# 🚀 Deployment Guide

Complete guide to deploy your Slide Design Platform to Vercel, Netlify, or GitHub Pages.

## 📋 Pre-Deployment Checklist

- [ ] All features working locally
- [ ] Environment variables configured
- [ ] Code committed to Git
- [ ] Repository pushed to GitHub
- [ ] Gemini API key ready

## 🔷 Option 1: Deploy to Vercel (Recommended)

Vercel is the easiest and most recommended platform for Next.js applications.

### Step 1: Push to GitHub

```bash
# Initialize git (if not already done)
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit - Slide Design Platform"

# Create GitHub repository and push
git remote add origin https://github.com/YOUR_USERNAME/slide-design-platform.git
git branch -M main
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [vercel.com](https://vercel.com)
2. Click **"New Project"**
3. **Import your GitHub repository**
4. Vercel will auto-detect Next.js settings

### Step 3: Configure Environment Variables

In the Vercel dashboard:

1. Go to **"Settings"** → **"Environment Variables"**
2. Add the following:

| Name | Value |
|------|-------|
| `GEMINI_API_KEY` | Your Google Gemini API key |

3. Click **"Save"**

### Step 4: Deploy

1. Click **"Deploy"**
2. Wait 2-3 minutes for build to complete
3. Your site is live! 🎉

### Step 5: Custom Domain (Optional)

1. Go to **"Settings"** → **"Domains"**
2. Add your custom domain
3. Update DNS records as instructed
4. Wait for DNS propagation (5-60 minutes)

### Vercel CLI (Alternative)

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

## 🟢 Option 2: Deploy to Netlify

### Step 1: Push to GitHub
(Same as Vercel Step 1)

### Step 2: Import to Netlify

1. Go to [netlify.com](https://netlify.com)
2. Click **"Add new site"** → **"Import an existing project"**
3. Connect to GitHub and select your repository

### Step 3: Build Settings

Configure the following:

- **Build command**: `npm run build`
- **Publish directory**: `.next`
- **Base directory**: (leave empty)

### Step 4: Environment Variables

In Netlify dashboard:

1. Go to **"Site settings"** → **"Environment variables"**
2. Click **"Add a variable"**
3. Add: `GEMINI_API_KEY` = `your_key_here`

### Step 5: Deploy

1. Click **"Deploy site"**
2. Wait for build to complete
3. Your site is live!

### Netlify CLI (Alternative)

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Initialize
netlify init

# Deploy
netlify deploy --prod
```

---

## 🔶 Option 3: Deploy to GitHub Pages

**Note**: GitHub Pages requires static export. Some features may be limited.

### Step 1: Configure for Static Export

Edit `next.config.js`:

```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  output: 'export',  // Add this line
  images: {
    unoptimized: true,  // Add this line
  },
  env: {
    NEXT_PUBLIC_GEMINI_API_KEY: process.env.GEMINI_API_KEY || '',
  },
}

module.exports = nextConfig
```

### Step 2: Update Environment Variables

Since GitHub Pages can't use server-side env vars, update your code to use `NEXT_PUBLIC_GEMINI_API_KEY` instead of `GEMINI_API_KEY`.

In `lib/gemini.ts`:
```typescript
const GEMINI_API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY || ''
```

### Step 3: Build Static Site

```bash
npm run build
```

This creates an `out` folder with your static site.

### Step 4: Deploy to GitHub Pages

#### Method A: Using GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build
        run: npm run build
        env:
          GEMINI_API_KEY: ${{ secrets.GEMINI_API_KEY }}
          
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./out
```

Then:
1. Go to GitHub repository settings
2. **Settings** → **Secrets and variables** → **Actions**
3. Add secret: `GEMINI_API_KEY`
4. Push to main branch - automatic deployment!

#### Method B: Manual Deploy

```bash
# Install gh-pages
npm install -g gh-pages

# Deploy
gh-pages -d out
```

### Step 5: Enable GitHub Pages

1. Go to repository **Settings**
2. **Pages** section
3. Source: **Deploy from a branch**
4. Branch: **gh-pages** / root
5. Save

Your site will be available at: `https://YOUR_USERNAME.github.io/slide-design-platform/`

---

## 🔐 Environment Variables Setup

### Required Variables

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `GEMINI_API_KEY` | Google Gemini API key | [Google AI Studio](https://makersuite.google.com/app/apikey) |

### Platform-Specific Notes

**Vercel**: 
- Add in Project Settings → Environment Variables
- Restart deployment after adding

**Netlify**: 
- Add in Site Settings → Environment Variables
- Rebuild required

**GitHub Pages**: 
- Use `NEXT_PUBLIC_` prefix for client-side access
- Add to GitHub Secrets for GitHub Actions

---

## 🧪 Testing Your Deployment

After deployment, test these features:

- [ ] Homepage loads correctly
- [ ] Navigation works
- [ ] AI generation creates slides
- [ ] Templates load and can be selected
- [ ] Preview shows slides correctly
- [ ] Export to PPTX works
- [ ] Responsive on mobile
- [ ] All images load
- [ ] No console errors

---

## 🐛 Common Deployment Issues

### Issue: "API Key Invalid"

**Solution**: 
1. Verify API key is correct
2. Check environment variable name matches code
3. Restart/rebuild deployment

### Issue: "Build Failed - Module Not Found"

**Solution**:
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
npm run build
```

### Issue: Images Not Loading

**Solution**: 
- For Vercel/Netlify: Configure image domains in `next.config.js`
- For GitHub Pages: Use `unoptimized: true` for images

### Issue: 404 on Routes

**Solution** (Next.js App Router):
- Vercel/Netlify: Should work automatically
- GitHub Pages: May need to add `basePath` in config

---

## 📊 Performance Optimization

### Before Deploying

1. **Optimize Images**
```bash
# Use next/image component
import Image from 'next/image'
```

2. **Enable Compression**
Already configured in Next.js

3. **Code Splitting**
Automatic with Next.js dynamic imports

4. **Caching**
Configured in Vercel/Netlify automatically

---

## 🔄 Continuous Deployment

### Automatic Deployments

All three platforms support automatic deployment:

**Vercel**: Automatically deploys on push to main
**Netlify**: Automatically deploys on push to main
**GitHub Pages**: Use GitHub Actions workflow

### Branch Deployments

**Vercel**: Every branch gets a preview URL
**Netlify**: Every branch gets a deploy preview

---

## 📈 Monitoring

### Vercel Analytics

1. Go to Vercel dashboard
2. **Analytics** tab
3. View performance metrics

### Netlify Analytics

1. Go to Netlify dashboard
2. Enable Netlify Analytics (paid feature)

### Custom Analytics

Add Google Analytics or Plausible:

```typescript
// app/layout.tsx
import Script from 'next/script'

// Add in <head>
<Script
  src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
  strategy="afterInteractive"
/>
```

---

## ✅ Post-Deployment Checklist

- [ ] Site is accessible via URL
- [ ] All pages load correctly
- [ ] AI generation works
- [ ] Export functions work
- [ ] Mobile responsive
- [ ] Fast loading times (<3s)
- [ ] No console errors
- [ ] SSL certificate active (https)
- [ ] Custom domain configured (if applicable)
- [ ] Analytics tracking setup

---

## 🆘 Getting Help

If you encounter issues:

1. Check [Next.js Deployment Docs](https://nextjs.org/docs/deployment)
2. Check [Vercel Docs](https://vercel.com/docs)
3. Check [Netlify Docs](https://docs.netlify.com)
4. Open an issue on GitHub
5. Check deployment logs for errors

---

## 🎉 Success!

Your Slide Design Platform is now live!

Share your deployment:
- Tweet about it with #SlideDesignPlatform
- Add the URL to your GitHub README
- Share with colleagues and friends

**Example URLs**:
- Vercel: `https://your-project.vercel.app`
- Netlify: `https://your-project.netlify.app`
- GitHub Pages: `https://username.github.io/project-name`

---

**Need help?** Open an issue or check the main [README.md](README.md)
