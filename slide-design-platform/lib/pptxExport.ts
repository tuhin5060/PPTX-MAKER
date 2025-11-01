import PptxGenJS from 'pptxgenjs'

interface Slide {
  id: number
  type: string
  title: string
  subtitle?: string
  content: string | string[]
  layout: string
  notes?: string
  theme: {
    primaryColor: string
    background: string
    fontFamily: string
  }
}

export async function exportToPPTX(slides: Slide[]) {
  const pptx = new PptxGenJS()

  // Set presentation properties
  pptx.author = 'SlideAI Platform'
  pptx.company = 'SlideAI'
  pptx.subject = 'AI-Generated Presentation'
  pptx.title = slides[0]?.title || 'Presentation'

  // Define layout (16:9 widescreen)
  pptx.layout = 'LAYOUT_16x9'

  slides.forEach((slideData) => {
    const slide = pptx.addSlide()

    // Extract colors from gradient background
    const primaryColor = slideData.theme.primaryColor.replace('#', '')
    const backgroundColor = extractPrimaryColor(slideData.theme.background)

    // Set slide background
    slide.background = { color: backgroundColor }

    if (slideData.layout === 'title') {
      // Title Slide
      slide.addText(slideData.title, {
        x: 0.5,
        y: 2.5,
        w: 9,
        h: 1.5,
        fontSize: 44,
        bold: true,
        color: 'FFFFFF',
        align: 'center',
        valign: 'middle',
      })

      if (slideData.subtitle) {
        slide.addText(slideData.subtitle, {
          x: 0.5,
          y: 4.2,
          w: 9,
          h: 0.8,
          fontSize: 24,
          color: 'FFFFFF',
          align: 'center',
          valign: 'middle',
        })
      }
    } else {
      // Content Slide
      // Add title
      slide.addText(slideData.title, {
        x: 0.5,
        y: 0.5,
        w: 9,
        h: 0.8,
        fontSize: 32,
        bold: true,
        color: 'FFFFFF',
      })

      // Add content
      if (Array.isArray(slideData.content)) {
        // Bullet points
        const bulletPoints = slideData.content.map(item => ({
          text: item,
          options: { 
            bullet: true, 
            color: 'FFFFFF', 
            fontSize: 18,
            breakLine: true 
          }
        }))

        slide.addText(bulletPoints, {
          x: 0.5,
          y: 1.8,
          w: 9,
          h: 3.5,
          fontSize: 18,
          color: 'FFFFFF',
        })
      } else if (slideData.content) {
        // Paragraph text
        slide.addText(slideData.content, {
          x: 0.5,
          y: 1.8,
          w: 9,
          h: 3.5,
          fontSize: 18,
          color: 'FFFFFF',
          valign: 'top',
        })
      }
    }

    // Add speaker notes
    if (slideData.notes) {
      slide.addNotes(slideData.notes)
    }

    // Add slide number (footer)
    slide.addText(`${slideData.id}`, {
      x: 9.2,
      y: 5.3,
      w: 0.5,
      h: 0.3,
      fontSize: 12,
      color: 'FFFFFF',
      align: 'right',
    })
  })

  // Generate and download the file
  const fileName = `${slides[0]?.title || 'Presentation'}.pptx`
  await pptx.writeFile({ fileName })

  return fileName
}

function extractPrimaryColor(gradient: string): string {
  // Extract first color from gradient
  const match = gradient.match(/#([0-9A-Fa-f]{6})/)
  if (match && match[1]) {
    return match[1]
  }
  return '1E3A8A' // Default blue
}

// Additional export formats
export async function exportToPDF(slides: Slide[]) {
  // This would require additional library like jsPDF
  // For now, we'll just alert the user
  alert('PDF export coming soon! For now, please export to PowerPoint and save as PDF from there.')
}

export async function exportToHTML(slides: Slide[]) {
  let html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${slides[0]?.title || 'Presentation'}</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        body {
            font-family: 'Arial', sans-serif;
            overflow: hidden;
        }
        .slide {
            width: 100vw;
            height: 100vh;
            display: none;
            padding: 60px;
            color: white;
            flex-direction: column;
            justify-content: center;
        }
        .slide.active {
            display: flex;
        }
        .slide h1 {
            font-size: 3em;
            margin-bottom: 20px;
        }
        .slide h2 {
            font-size: 2em;
            margin-bottom: 30px;
        }
        .slide ul {
            list-style: none;
            font-size: 1.5em;
            line-height: 1.8;
        }
        .slide ul li:before {
            content: "• ";
            color: #F59E0B;
            font-weight: bold;
            margin-right: 10px;
        }
        .controls {
            position: fixed;
            bottom: 30px;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1000;
        }
        .controls button {
            background: rgba(255,255,255,0.2);
            border: none;
            color: white;
            padding: 10px 20px;
            margin: 0 10px;
            cursor: pointer;
            border-radius: 5px;
            font-size: 16px;
        }
        .controls button:hover {
            background: rgba(255,255,255,0.3);
        }
        .slide-number {
            position: fixed;
            bottom: 30px;
            right: 30px;
            color: white;
            font-size: 18px;
        }
    </style>
</head>
<body>
`

  slides.forEach((slide, index) => {
    const background = slide.theme.background.replace('linear-gradient', 'background: linear-gradient')
    
    html += `
    <div class="slide ${index === 0 ? 'active' : ''}" style="${background}">
`
    
    if (slide.layout === 'title') {
      html += `
        <h1 style="text-align: center;">${slide.title}</h1>
        ${slide.subtitle ? `<h2 style="text-align: center; opacity: 0.9;">${slide.subtitle}</h2>` : ''}
`
    } else {
      html += `<h2>${slide.title}</h2>`
      
      if (Array.isArray(slide.content)) {
        html += '<ul>'
        slide.content.forEach(item => {
          html += `<li>${item}</li>`
        })
        html += '</ul>'
      } else if (slide.content) {
        html += `<p style="font-size: 1.5em; line-height: 1.6;">${slide.content}</p>`
      }
    }
    
    html += `
    </div>
`
  })

  html += `
    <div class="controls">
        <button onclick="previousSlide()">← Previous</button>
        <button onclick="nextSlide()">Next →</button>
    </div>
    <div class="slide-number">
        <span id="current">1</span> / ${slides.length}
    </div>

    <script>
        let currentSlide = 0;
        const slides = document.querySelectorAll('.slide');
        const totalSlides = slides.length;

        function showSlide(n) {
            slides[currentSlide].classList.remove('active');
            currentSlide = (n + totalSlides) % totalSlides;
            slides[currentSlide].classList.add('active');
            document.getElementById('current').textContent = currentSlide + 1;
        }

        function nextSlide() {
            showSlide(currentSlide + 1);
        }

        function previousSlide() {
            showSlide(currentSlide - 1);
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' || e.key === ' ') {
                nextSlide();
            } else if (e.key === 'ArrowLeft') {
                previousSlide();
            }
        });
    </script>
</body>
</html>
`

  // Create and download HTML file
  const blob = new Blob([html], { type: 'text/html' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = `${slides[0]?.title || 'Presentation'}.html`
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
