'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  FileText, 
  Presentation,
  Download,
  Loader2,
  ArrowLeft,
  Settings,
  Palette,
  Layout,
  Image as ImageIcon
} from 'lucide-react'
import Link from 'next/link'
import SlideGenerator from '@/components/SlideGenerator'
import TemplateSelector from '@/components/TemplateSelector'
import SlidePreview from '@/components/SlidePreview'

export default function CreatePage() {
  const [activeTab, setActiveTab] = useState<'ai' | 'template'>('ai')
  const [slides, setSlides] = useState<any[]>([])
  const [isGenerating, setIsGenerating] = useState(false)

  const tabs = [
    {
      id: 'ai',
      name: 'AI Generator',
      icon: <Sparkles className="w-5 h-5" />,
      description: 'Generate from text prompt'
    },
    {
      id: 'template',
      name: 'Templates',
      icon: <Layout className="w-5 h-5" />,
      description: 'Start from a template'
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2 text-gray-700 hover:text-primary transition">
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </Link>
            <div className="flex items-center space-x-2">
              <Presentation className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-primary">SlideAI</span>
            </div>
            <div className="flex items-center space-x-4">
              <button className="btn-secondary">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Create Your Presentation
          </h1>
          <p className="text-xl text-gray-600">
            Choose how you'd like to start
          </p>
        </motion.div>

        {/* Tab Selector */}
        <div className="mb-8">
          <div className="flex justify-center space-x-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'ai' | 'template')}
                className={`flex items-center space-x-3 px-6 py-4 rounded-xl transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-50'
                }`}
              >
                {tab.icon}
                <div className="text-left">
                  <div className="font-semibold">{tab.name}</div>
                  <div className={`text-sm ${activeTab === tab.id ? 'text-white/80' : 'text-gray-500'}`}>
                    {tab.description}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Content Area */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Input/Options */}
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {activeTab === 'ai' ? (
              <SlideGenerator 
                onGenerate={(generatedSlides) => {
                  setSlides(generatedSlides)
                  setIsGenerating(false)
                }}
                onGenerateStart={() => setIsGenerating(true)}
              />
            ) : (
              <TemplateSelector 
                onSelect={(template) => {
                  setSlides(template.slides)
                }}
              />
            )}
          </motion.div>

          {/* Right: Preview */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:sticky lg:top-24 h-fit"
          >
            <div className="card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-bold">Preview</h3>
                {slides.length > 0 && (
                  <span className="text-sm text-gray-500">
                    {slides.length} slides
                  </span>
                )}
              </div>

              {isGenerating ? (
                <div className="aspect-video bg-gray-100 rounded-lg flex flex-col items-center justify-center">
                  <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
                  <p className="text-gray-600">Generating your presentation...</p>
                </div>
              ) : slides.length > 0 ? (
                <SlidePreview slides={slides} />
              ) : (
                <div className="aspect-video bg-gray-100 rounded-lg flex flex-col items-center justify-center text-gray-400">
                  <Presentation className="w-16 h-16 mb-4" />
                  <p>Your slides will appear here</p>
                </div>
              )}

              {slides.length > 0 && !isGenerating && (
                <div className="mt-6 space-y-3">
                  <button className="btn-primary w-full flex items-center justify-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Export to PowerPoint</span>
                  </button>
                  <button className="btn-secondary w-full">
                    Edit Slides
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Features Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-12 grid md:grid-cols-3 gap-6"
        >
          {[
            {
              icon: <Sparkles className="w-6 h-6 text-purple-500" />,
              title: "AI-Powered",
              description: "Advanced AI understands your content and suggests perfect layouts"
            },
            {
              icon: <Palette className="w-6 h-6 text-blue-500" />,
              title: "Smart Design",
              description: "Professional color schemes and typography automatically applied"
            },
            {
              icon: <ImageIcon className="w-6 h-6 text-green-500" />,
              title: "Visual Assets",
              description: "Access to thousands of images, icons, and design elements"
            }
          ].map((feature, index) => (
            <div key={index} className="flex items-start space-x-4 p-4 bg-white rounded-lg">
              <div className="flex-shrink-0">{feature.icon}</div>
              <div>
                <h4 className="font-semibold mb-1">{feature.title}</h4>
                <p className="text-sm text-gray-600">{feature.description}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
