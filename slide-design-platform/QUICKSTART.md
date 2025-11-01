# ⚡ Quick Start Guide

Get your Slide Design Platform up and running in 5 minutes!

## 🚀 Fast Setup (5 Minutes)

### 1️⃣ Prerequisites
- **Node.js 18+** installed ([Download](https://nodejs.org))
- **Git** installed ([Download](https://git-scm.com))
- A **Google Gemini API key** ([Get Free Key](https://makersuite.google.com/app/apikey))

### 2️⃣ Installation

```bash
# Navigate to the project folder
cd slide-design-platform

# Install dependencies (takes 1-2 minutes)
npm install
```

### 3️⃣ Configure API Key

```bash
# Copy the environment file
cp .env.example .env.local

# Edit .env.local and add your Gemini API key
# Use nano, vim, or any text editor:
nano .env.local
```

Replace `your_gemini_api_key_here` with your actual API key:
```
GEMINI_API_KEY=AIzaSyBb_Yg-pdCK2u7wGy_uvlVmbYRa-OYulb4
```

### 4️⃣ Run Development Server

```bash
npm run dev
```

### 5️⃣ Open in Browser

Navigate to: **http://localhost:3000**

🎉 **You're ready!** Start creating presentations!

---

## 🎯 What You Can Do Now

### Create Your First Presentation

1. Click **"Get Started"** or **"Start Creating"**
2. Choose **"AI Generator"** tab
3. Enter a description like:
   ```
   Create a 10-slide business presentation about sustainable energy 
   solutions for small businesses. Include market overview, benefits, 
   implementation strategies, cost analysis, and ROI projections.
   ```
4. Select presentation type: **Business**
5. Choose slides: **10**
6. Pick color scheme: **Professional Blue**
7. Click **"Generate Presentation"**
8. Wait 10-30 seconds for AI to create your slides
9. Preview and download!

### Try Templates

1. Click **"Browse Templates"**
2. Select a template (e.g., "Startup Pitch Deck")
3. Customize content
4. Export to PowerPoint

---

## 🔧 Common Commands

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint
```

---

## 📦 Deploy in 2 Minutes

### Deploy to Vercel (Easiest)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Follow prompts and your site will be live! 🚀

**Or use the web interface:**
1. Push to GitHub
2. Import at [vercel.com](https://vercel.com)
3. Add `GEMINI_API_KEY` environment variable
4. Deploy!

---

## 💡 Tips for Success

### Writing Great Prompts

**❌ Bad Prompt:**
```
Make slides about marketing
```

**✅ Good Prompt:**
```
Create a 12-slide marketing presentation for a new eco-friendly 
water bottle targeting millennials. Include: market research data, 
competitor analysis, unique selling propositions, social media 
strategy, influencer partnerships, launch timeline, and budget breakdown.
```

### Key Elements:
- **Be specific** about topic and audience
- **Mention slide count** you want
- **List key sections** to include
- **Include data points** if relevant
- **Specify tone** (formal, casual, technical)

---

## 🐛 Troubleshooting

### Issue: "Cannot find module"
```bash
rm -rf node_modules .next package-lock.json
npm install
```

### Issue: "API Key Invalid"
- Check `.env.local` file exists
- Verify API key is correct (no extra spaces)
- Restart dev server: `npm run dev`

### Issue: Port 3000 Already in Use
```bash
# Use different port
npm run dev -- -p 3001
```

### Issue: Build Errors
```bash
# Clear cache
rm -rf .next
npm run dev
```

---

## 📚 Next Steps

1. ✅ **Customize Branding**
   - Edit colors in `tailwind.config.js`
   - Change logo/name in `app/page.tsx`

2. ✅ **Add More Templates**
   - Edit `components/TemplateSelector.tsx`
   - Add your own template designs

3. ✅ **Enhance AI Prompts**
   - Modify system prompt in `lib/gemini.ts`
   - Adjust AI parameters (temperature, etc.)

4. ✅ **Deploy to Production**
   - Follow [DEPLOYMENT.md](DEPLOYMENT.md) guide
   - Share your live URL!

---

## 🆘 Need Help?

- 📖 Read full [README.md](README.md)
- 🚀 Check [DEPLOYMENT.md](DEPLOYMENT.md)
- 🐛 [Report Issues](https://github.com/yourusername/slide-design-platform/issues)
- 💬 [Discussions](https://github.com/yourusername/slide-design-platform/discussions)

---

## ✨ Feature Checklist

Try these features:

- [ ] Generate AI presentation
- [ ] Select a template
- [ ] Preview slides with navigation
- [ ] Export to PowerPoint (.pptx)
- [ ] Try different color schemes
- [ ] Test different presentation types
- [ ] Change slide count
- [ ] Deploy to Vercel
- [ ] Share your creation!

---

## 🎊 You're All Set!

**Happy Presenting! 🎤✨**

Don't forget to:
- ⭐ Star the repo if you like it
- 🐛 Report bugs
- 💡 Suggest features
- 📢 Share with others

---

**Project Structure Quick Reference:**

```
slide-design-platform/
├── app/                    # Pages
│   ├── page.tsx           # Homepage
│   ├── create/page.tsx    # Create page
│   └── templates/page.tsx # Templates
├── components/            # Components
│   ├── SlideGenerator.tsx
│   ├── TemplateSelector.tsx
│   └── SlidePreview.tsx
├── lib/                   # Utilities
│   ├── gemini.ts         # AI integration
│   └── pptxExport.ts     # Export functions
└── .env.local            # Your API key (create this!)
```

**Questions?** Check the main README or open an issue!

🚀 **Now go create something amazing!**
