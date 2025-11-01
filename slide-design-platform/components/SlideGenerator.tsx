'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Sparkles, Loader2, ChevronDown } from 'lucide-react'
import { generateSlides } from '@/lib/gemini'

interface SlideGeneratorProps {
  onGenerate: (slides: any[]) => void
  onGenerateStart: () => void
}

export default function SlideGenerator({ onGenerate, onGenerateStart }: SlideGeneratorProps) {
  const [prompt, setPrompt] = useState('')
  const [slideCount, setSlideCount] = useState(10)
  const [presentationType, setPresentationType] = useState('business')
  const [colorScheme, setColorScheme] = useState('professional')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const presentationTypes = [
    { value: 'business', label: 'Business Presentation', description: 'Corporate, professional style' },
    { value: 'pitch', label: 'Investor Pitch', description: 'Startup pitch deck format' },
    { value: 'education', label: 'Educational', description: 'Teaching and training materials' },
    { value: 'marketing', label: 'Marketing', description: 'Product launches, campaigns' },
    { value: 'report', label: 'Report', description: 'Data analysis and insights' },
  ]

  const colorSchemes = [
    { value: 'professional', label: 'Professional Blue', colors: ['#1E3A8A', '#3B82F6', '#93C5FD'] },
    { value: 'creative', label: 'Creative Purple', colors: ['#7C3AED', '#A78BFA', '#DDD6FE'] },
    { value: 'energetic', label: 'Energetic Orange', colors: ['#EA580C', '#FB923C', '#FED7AA'] },
    { value: 'nature', label: 'Nature Green', colors: ['#059669', '#34D399', '#A7F3D0'] },
    { value: 'minimal', label: 'Minimal Gray', colors: ['#374151', '#6B7280', '#D1D5DB'] },
  ]

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError('Please enter a description for your presentation')
      return
    }

    setError('')
    setIsLoading(true)
    onGenerateStart()

    try {
      const slides = await generateSlides({
        prompt,
        slideCount,
        presentationType,
        colorScheme
      })
      
      onGenerate(slides)
    } catch (err: any) {
      setError(err.message || 'Failed to generate slides. Please try again.')
      console.error('Generation error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="card space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">AI Slide Generator</h2>
        <p className="text-gray-600">Describe what you want to create, and AI will generate a complete presentation</p>
      </div>

      {/* Prompt Input */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          What's your presentation about? <span className="text-red-500">*</span>
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Example: Create a 10-slide investor pitch deck for an AI-powered healthcare startup. Include problem statement, solution, market opportunity, business model, traction, team, and funding ask."
          className="input-field min-h-[120px] resize-y"
          disabled={isLoading}
        />
        <p className="text-sm text-gray-500 mt-2">
          Be specific! Include your topic, audience, key points, and any special requirements.
        </p>
      </div>

      {/* Presentation Type */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Presentation Type
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {presentationTypes.map((type) => (
            <button
              key={type.value}
              onClick={() => setPresentationType(type.value)}
              disabled={isLoading}
              className={`p-4 rounded-lg border-2 text-left transition-all ${
                presentationType === type.value
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="font-semibold text-sm">{type.label}</div>
              <div className="text-xs text-gray-500 mt-1">{type.description}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Slide Count */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Number of Slides: {slideCount}
        </label>
        <input
          type="range"
          min="3"
          max="30"
          value={slideCount}
          onChange={(e) => setSlideCount(parseInt(e.target.value))}
          disabled={isLoading}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>3</span>
          <span>15</span>
          <span>30</span>
        </div>
      </div>

      {/* Color Scheme */}
      <div>
        <label className="block text-sm font-semibold mb-2">
          Color Scheme
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {colorSchemes.map((scheme) => (
            <button
              key={scheme.value}
              onClick={() => setColorScheme(scheme.value)}
              disabled={isLoading}
              className={`p-3 rounded-lg border-2 transition-all ${
                colorScheme === scheme.value
                  ? 'border-primary bg-primary/5'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex space-x-1 mb-2">
                {scheme.colors.map((color, i) => (
                  <div
                    key={i}
                    className="w-full h-8 rounded"
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
              <div className="text-xs font-medium">{scheme.label}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm"
        >
          {error}
        </motion.div>
      )}

      {/* Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={isLoading || !prompt.trim()}
        className="btn-primary w-full flex items-center justify-center space-x-2 text-lg py-4 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Generating...</span>
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5" />
            <span>Generate Presentation</span>
          </>
        )}
      </button>

      {/* Tips */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
        <h4 className="font-semibold text-sm text-blue-900 mb-2">💡 Tips for better results:</h4>
        <ul className="text-sm text-blue-800 space-y-1">
          <li>• Be specific about your topic and target audience</li>
          <li>• Mention key points you want to cover</li>
          <li>• Include any data or statistics you want visualized</li>
          <li>• Specify the tone (formal, casual, technical, etc.)</li>
        </ul>
      </div>
    </div>
  )
}
