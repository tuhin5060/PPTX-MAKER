# 🎨 Slide Design Platform - AI-Powered Presentation Creator

A modern, full-featured web application for creating stunning presentations with AI assistance. Built with Next.js 14, React, TypeScript, and powered by Google's Gemini AI.

![Slide Design Platform](https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=1200&h=400&fit=crop)

## ✨ Features

### 🤖 AI-Powered Generation
- **Gemini AI Integration**: Generate complete presentations from text prompts
- **Smart Content Creation**: AI understands context and creates relevant slides
- **Multiple Presentation Types**: Business, Education, Marketing, Reports, and more
- **Customizable Themes**: 5+ professional color schemes

### 🎨 Design Tools
- **Professional Templates**: 8+ pre-designed templates across categories
- **Smart Layouts**: Automatic layout selection based on content type
- **Color Schemes**: Beautiful, professionally-designed color palettes
- **Typography**: Clean, readable fonts optimized for presentations

### 📊 Export Options
- **PowerPoint Export**: Generate native .pptx files using PptxGenJS
- **HTML Export**: Interactive web-based presentations
- **PDF Export**: (Coming soon)

### 🚀 Modern Tech Stack
- **Next.js 14**: Latest App Router with server components
- **React 18**: Modern React with hooks and context
- **TypeScript**: Full type safety
- **Tailwind CSS**: Utility-first styling
- **Framer Motion**: Smooth animations
- **PptxGenJS**: PowerPoint generation

## 🛠️ Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Google Gemini API Key

### Quick Start

1. **Clone the repository**
```bash
cd slide-design-platform
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

3. **Set up environment variables**
```bash
# Copy the example env file
cp .env.example .env.local

# Edit .env.local and add your Gemini API key
GEMINI_API_KEY=your_gemini_api_key_here
```

4. **Run the development server**
```bash
npm run dev
# or
yarn dev
```

5. **Open your browser**
Navigate to [http://localhost:3000](http://localhost:3000)

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push your code to GitHub**
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin your-github-repo-url
git push -u origin main
```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Add environment variables:
     - `GEMINI_API_KEY`: Your Google Gemini API key
   - Click "Deploy"

3. **Access your live site**
   - Vercel will provide a live URL
   - Your app is now live! 🎉

### Deploy to Other Platforms

#### Netlify
```bash
npm run build
# Upload the .next folder to Netlify
```

#### GitHub Pages (Static Export)
```bash
# Add to next.config.js:
# output: 'export'
npm run build
# Deploy the 'out' folder to GitHub Pages
```

## 🔑 Getting a Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the key and add it to your `.env.local` file

**Note**: The API key in the example is for demonstration purposes. Get your own free key from Google.

## 📖 Usage Guide

### Creating a Presentation

#### Method 1: AI Generator
1. Click "Create New" or "Get Started"
2. Select "AI Generator" tab
3. Enter your presentation description (be specific!)
4. Choose presentation type (Business, Education, etc.)
5. Select number of slides (3-30)
6. Pick a color scheme
7. Click "Generate Presentation"
8. Wait for AI to create your slides
9. Preview and export

#### Method 2: Templates
1. Click "Templates" in navigation
2. Browse available templates
3. Click on a template to select it
4. Customize content as needed
5. Export to PowerPoint or HTML

### Best Practices for AI Generation

**Good Prompt Example:**
```
Create a 10-slide investor pitch deck for a SaaS startup called "CloudSync" 
that provides cloud storage solutions for small businesses. Include: problem 
statement, solution overview, market size ($50B TAM), unique features 
(end-to-end encryption, AI-powered file organization), pricing model 
(freemium + $10/user/month), current traction (5,000 users, $50K MRR), 
team backgrounds, and funding ask ($2M seed round).
```

**Tips:**
- Be specific about your topic and audience
- Mention key points you want covered
- Include any data or statistics
- Specify the tone (formal, casual, technical)
- Mention special requirements

## 🏗️ Project Structure

```
slide-design-platform/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── create/              # Create page
│   │   └── page.tsx
│   └── templates/           # Templates page
│       └── page.tsx
├── components/              # React components
│   ├── SlideGenerator.tsx   # AI generation form
│   ├── TemplateSelector.tsx # Template gallery
│   └── SlidePreview.tsx     # Slide preview component
├── lib/                     # Utility libraries
│   ├── gemini.ts           # Gemini AI integration
│   └── pptxExport.ts       # PowerPoint export
├── public/                  # Static assets
├── .env.local              # Environment variables (create this)
├── .env.example            # Example env file
├── next.config.js          # Next.js configuration
├── tailwind.config.js      # Tailwind CSS config
├── tsconfig.json           # TypeScript config
├── package.json            # Dependencies
└── README.md               # This file
```

## 🎨 Customization

### Adding New Templates

Edit `components/TemplateSelector.tsx`:

```typescript
const templates = [
  {
    id: 9,
    name: 'Your Template Name',
    category: 'business', // or 'education', 'marketing', 'report'
    slides: 15,
    thumbnail: 'your-image-url',
    description: 'Template description',
    color: '#1E3A8A'
  },
  // ... more templates
]
```

### Adding Color Schemes

Edit `components/SlideGenerator.tsx`:

```typescript
const colorSchemes = [
  { 
    value: 'custom', 
    label: 'Custom Name', 
    colors: ['#PRIMARY', '#SECONDARY', '#ACCENT'] 
  },
  // ... more schemes
]
```

Also update `lib/gemini.ts`:

```typescript
const colorSchemeMap = {
  custom: { 
    primary: '#PRIMARY', 
    secondary: '#SECONDARY', 
    accent: '#ACCENT' 
  },
  // ... more schemes
}
```

### Styling

All styles use Tailwind CSS. Customize in:
- `tailwind.config.js` - Theme colors, fonts, animations
- `app/globals.css` - Global styles and custom classes

## 🔧 Advanced Configuration

### Gemini AI Parameters

Edit `lib/gemini.ts` to adjust AI behavior:

```typescript
generationConfig: {
  temperature: 0.7,    // Creativity (0-1)
  topK: 40,           // Sampling parameter
  topP: 0.95,         // Nucleus sampling
  maxOutputTokens: 8192, // Max response length
}
```

### Export Settings

Edit `lib/pptxExport.ts` for PowerPoint customization:

```typescript
// Slide dimensions
pptx.layout = 'LAYOUT_16x9'  // or 'LAYOUT_4x3'

// Font sizes
fontSize: 44,  // Title slides
fontSize: 32,  // Content titles
fontSize: 18,  // Body text
```

## 🐛 Troubleshooting

### API Key Issues
```
Error: API Error: Invalid API key
```
**Solution**: Check that `GEMINI_API_KEY` is correctly set in `.env.local`

### Build Errors
```
Error: Cannot find module
```
**Solution**: Delete `node_modules` and `.next`, then reinstall:
```bash
rm -rf node_modules .next
npm install
npm run dev
```

### Deployment Issues on Vercel
**Solution**: Make sure to add `GEMINI_API_KEY` in Vercel's environment variables settings

## 📚 Technologies Used

- **[Next.js 14](https://nextjs.org/)** - React framework
- **[React 18](https://react.dev/)** - UI library
- **[TypeScript](https://www.typescriptlang.org/)** - Type safety
- **[Tailwind CSS](https://tailwindcss.com/)** - Styling
- **[Framer Motion](https://www.framer.com/motion/)** - Animations
- **[Gemini AI](https://deepmind.google/technologies/gemini/)** - AI generation
- **[PptxGenJS](https://gitbrent.github.io/PptxGenJS/)** - PowerPoint export
- **[Lucide React](https://lucide.dev/)** - Icons

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Google Gemini AI for powerful content generation
- Unsplash for beautiful template images
- The Next.js team for an amazing framework
- All contributors and users of this platform

## 📧 Support

Having issues? Need help?

- 📖 Check the [documentation](README.md)
- 🐛 Report bugs via [GitHub Issues](issues)
- 💬 Join discussions in [GitHub Discussions](discussions)

## 🗺️ Roadmap

- [ ] PDF Export functionality
- [ ] Real-time collaboration
- [ ] More template categories
- [ ] Chart and graph generation
- [ ] Image AI generation integration
- [ ] Video embed support
- [ ] Presentation analytics
- [ ] Mobile app

---

**Made with ❤️ using Gemini AI**

🌟 **Star this repo if you find it helpful!**
