'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Download, Edit, Share2 } from 'lucide-react'
import { exportToPPTX } from '@/lib/pptxExport'

interface SlidePreviewProps {
  slides: any[]
}

export default function SlidePreview({ slides }: SlidePreviewProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isExporting, setIsExporting] = useState(false)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length)
  }

  const previousSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
  }

  const handleExport = async () => {
    setIsExporting(true)
    try {
      await exportToPPTX(slides)
    } catch (error) {
      console.error('Export error:', error)
      alert('Failed to export presentation. Please try again.')
    } finally {
      setIsExporting(false)
    }
  }

  if (!slides || slides.length === 0) {
    return (
      <div className="aspect-video bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
        No slides to preview
      </div>
    )
  }

  const slide = slides[currentSlide]

  return (
    <div className="space-y-4">
      {/* Main Preview */}
      <div className="relative aspect-video bg-gray-900 rounded-lg overflow-hidden shadow-xl">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
            style={{
              background: slide.theme?.background || 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)'
            }}
          >
            <div className="h-full flex flex-col items-center justify-center p-8 text-white">
              {slide.layout === 'title' ? (
                <div className="text-center">
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    {slide.title}
                  </h1>
                  {slide.subtitle && (
                    <p className="text-xl md:text-2xl opacity-90">
                      {slide.subtitle}
                    </p>
                  )}
                </div>
              ) : (
                <div className="w-full h-full flex flex-col">
                  <h2 className="text-3xl font-bold mb-6">{slide.title}</h2>
                  <div className="flex-1 overflow-y-auto">
                    {Array.isArray(slide.content) ? (
                      <ul className="space-y-3">
                        {slide.content.map((item: string, i: number) => (
                          <li key={i} className="flex items-start space-x-3">
                            <span className="text-accent">•</span>
                            <span className="text-lg">{item}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="text-lg leading-relaxed">{slide.content}</p>
                    )}
                  </div>
                </div>
              )}

              {/* Slide Number */}
              <div className="absolute bottom-4 right-4 text-sm opacity-60">
                {currentSlide + 1} / {slides.length}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        {slides.length > 1 && (
          <>
            <button
              onClick={previousSlide}
              className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </>
        )}
      </div>

      {/* Thumbnail Navigation */}
      {slides.length > 1 && (
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {slides.map((s, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`flex-shrink-0 w-32 aspect-video rounded border-2 transition-all ${
                currentSlide === index
                  ? 'border-primary shadow-lg'
                  : 'border-gray-300 opacity-60 hover:opacity-100'
              }`}
              style={{
                background: s.theme?.background || 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)'
              }}
            >
              <div className="text-white text-xs p-2 font-semibold truncate">
                {index + 1}. {s.title}
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex space-x-2">
        <button
          onClick={handleExport}
          disabled={isExporting}
          className="btn-primary flex-1 flex items-center justify-center space-x-2"
        >
          <Download className="w-5 h-5" />
          <span>{isExporting ? 'Exporting...' : 'Export PPTX'}</span>
        </button>
        <button className="btn-secondary px-4">
          <Edit className="w-5 h-5" />
        </button>
        <button className="btn-secondary px-4">
          <Share2 className="w-5 h-5" />
        </button>
      </div>

      {/* Slide Info */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="font-semibold">Slide {currentSlide + 1}</span>
          <span className="text-gray-500">Layout: {slide.layout}</span>
        </div>
        {slide.notes && (
          <div className="text-gray-600">
            <strong>Speaker Notes:</strong> {slide.notes}
          </div>
        )}
      </div>
    </div>
  )
}
