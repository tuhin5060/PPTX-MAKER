const GEMINI_API_KEY = process.env.GEMINI_API_KEY || ''
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent'

interface GenerateSlidesParams {
  prompt: string
  slideCount: number
  presentationType: string
  colorScheme: string
}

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

const colorSchemeMap: { [key: string]: { primary: string; secondary: string; accent: string } } = {
  professional: { primary: '#1E3A8A', secondary: '#3B82F6', accent: '#93C5FD' },
  creative: { primary: '#7C3AED', secondary: '#A78BFA', accent: '#DDD6FE' },
  energetic: { primary: '#EA580C', secondary: '#FB923C', accent: '#FED7AA' },
  nature: { primary: '#059669', secondary: '#34D399', accent: '#A7F3D0' },
  minimal: { primary: '#374151', secondary: '#6B7280', accent: '#D1D5DB' },
}

export async function generateSlides(params: GenerateSlidesParams): Promise<Slide[]> {
  const { prompt, slideCount, presentationType, colorScheme } = params

  const colors = colorSchemeMap[colorScheme] || colorSchemeMap.professional

  const systemPrompt = `You are an expert presentation designer. Create a professional ${presentationType} presentation with exactly ${slideCount} slides.

IMPORTANT: Return ONLY valid JSON, no markdown formatting or code blocks.

For the topic: "${prompt}"

Generate a complete presentation structure following these guidelines:

1. SLIDE STRUCTURE:
   - First slide: Title slide with title and subtitle
   - Last slide: Thank you / Contact / Call to action
   - Middle slides: Mix of content types (bullet points, key messages, data points)

2. CONTENT RULES:
   - Keep titles concise (max 8 words)
   - Bullet points should be clear and actionable (3-5 per slide)
   - Each slide should have speaker notes with presentation guidance
   - Use professional language appropriate for ${presentationType}

3. LAYOUTS:
   - Use 'title' for the first slide
   - Use 'titleAndContent' for most content slides
   - Use 'sectionHeader' for section dividers
   - Use 'twoColumn' for comparisons
   - Use 'imageWithCaption' when visual emphasis is needed

4. Return the slides as a JSON array with this exact structure:
[
  {
    "id": 1,
    "type": "title",
    "title": "Main Title",
    "subtitle": "Subtitle or tagline",
    "content": "",
    "layout": "title",
    "notes": "Speaker notes for this slide"
  },
  {
    "id": 2,
    "type": "content",
    "title": "Slide Title",
    "content": ["Bullet point 1", "Bullet point 2", "Bullet point 3"],
    "layout": "titleAndContent",
    "notes": "Speaker notes"
  }
]

Generate exactly ${slideCount} slides now. Return ONLY the JSON array.`

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: systemPrompt
              }
            ]
          }
        ],
        generationConfig: {
          temperature: 0.7,
          topK: 40,
          topP: 0.95,
          maxOutputTokens: 8192,
        }
      })
    })

    if (!response.ok) {
      const errorData = await response.json()
      throw new Error(`API Error: ${errorData.error?.message || 'Failed to generate slides'}`)
    }

    const data = await response.json()
    const generatedText = data.candidates[0]?.content?.parts[0]?.text

    if (!generatedText) {
      throw new Error('No content generated from API')
    }

    // Clean the response - remove markdown code blocks if present
    let cleanedText = generatedText.trim()
    cleanedText = cleanedText.replace(/```json\n?/g, '')
    cleanedText = cleanedText.replace(/```\n?/g, '')
    cleanedText = cleanedText.trim()

    // Parse JSON
    let slides: Slide[]
    try {
      slides = JSON.parse(cleanedText)
    } catch (parseError) {
      console.error('JSON Parse Error:', parseError)
      console.error('Generated text:', cleanedText)
      throw new Error('Failed to parse generated content. Please try again.')
    }

    // Validate and enhance slides with theme
    if (!Array.isArray(slides) || slides.length === 0) {
      throw new Error('Invalid slide format generated')
    }

    // Add theme to each slide
    const themedSlides = slides.map((slide, index) => ({
      ...slide,
      id: index + 1,
      theme: {
        primaryColor: colors.primary,
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
        fontFamily: 'Inter, sans-serif'
      }
    }))

    return themedSlides

  } catch (error: any) {
    console.error('Gemini API Error:', error)
    
    // Return fallback slides if API fails
    if (error.message.includes('API') || error.message.includes('fetch')) {
      console.warn('API failed, returning fallback slides')
      return generateFallbackSlides(params)
    }
    
    throw error
  }
}

// Fallback slides in case API fails
function generateFallbackSlides(params: GenerateSlidesParams): Slide[] {
  const { slideCount, presentationType, colorScheme } = params
  const colors = colorSchemeMap[colorScheme] || colorSchemeMap.professional

  const fallbackSlides: Slide[] = [
    {
      id: 1,
      type: 'title',
      title: 'Your Presentation Title',
      subtitle: 'Created with AI',
      content: '',
      layout: 'title',
      notes: 'Welcome your audience and introduce the topic',
      theme: {
        primaryColor: colors.primary,
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
        fontFamily: 'Inter, sans-serif'
      }
    }
  ]

  // Generate middle slides
  for (let i = 2; i < slideCount; i++) {
    fallbackSlides.push({
      id: i,
      type: 'content',
      title: `Key Point ${i}`,
      content: [
        'Main idea or concept',
        'Supporting detail or evidence',
        'Additional insight or data',
        'Actionable takeaway'
      ],
      layout: 'titleAndContent',
      notes: `Discuss the key points on this slide and engage with your audience`,
      theme: {
        primaryColor: colors.primary,
        background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
        fontFamily: 'Inter, sans-serif'
      }
    })
  }

  // Add closing slide
  fallbackSlides.push({
    id: slideCount,
    type: 'closing',
    title: 'Thank You',
    subtitle: 'Questions?',
    content: '',
    layout: 'title',
    notes: 'Open for questions and discussion',
    theme: {
      primaryColor: colors.primary,
      background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
      fontFamily: 'Inter, sans-serif'
    }
  })

  return fallbackSlides
}
