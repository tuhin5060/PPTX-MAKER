'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowLeft, Search, Filter, Star } from 'lucide-react'
import TemplateSelector from '@/components/TemplateSelector'

export default function TemplatesPage() {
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
            <div className="text-xl font-bold text-primary">Template Gallery</div>
            <Link href="/create" className="btn-primary">
              Create New
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Professional Templates
          </h1>
          <p className="text-xl text-gray-600">
            Start with a professionally designed template and customize it to your needs
          </p>
        </motion.div>

        <TemplateSelector 
          onSelect={(template) => {
            console.log('Selected template:', template)
            // Navigate to editor or do something with the template
          }}
        />
      </div>
    </div>
  )
}
