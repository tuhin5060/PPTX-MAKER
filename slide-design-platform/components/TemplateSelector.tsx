'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Search, Briefcase, GraduationCap, TrendingUp, FileText, Palette } from 'lucide-react'

interface TemplateSelectorProps {
  onSelect: (template: any) => void
}

export default function TemplateSelector({ onSelect }: TemplateSelectorProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')

  const categories = [
    { id: 'all', name: 'All Templates', icon: <Palette className="w-4 h-4" /> },
    { id: 'business', name: 'Business', icon: <Briefcase className="w-4 h-4" /> },
    { id: 'education', name: 'Education', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'marketing', name: 'Marketing', icon: <TrendingUp className="w-4 h-4" /> },
    { id: 'report', name: 'Reports', icon: <FileText className="w-4 h-4" /> },
  ]

  const templates = [
    {
      id: 1,
      name: 'Startup Pitch Deck',
      category: 'business',
      slides: 12,
      thumbnail: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=400&h=225&fit=crop',
      description: 'Perfect for investor presentations',
      color: '#1E3A8A'
    },
    {
      id: 2,
      name: 'Modern Portfolio',
      category: 'business',
      slides: 15,
      thumbnail: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=225&fit=crop',
      description: 'Showcase your work professionally',
      color: '#7C3AED'
    },
    {
      id: 3,
      name: 'Educational Lecture',
      category: 'education',
      slides: 20,
      thumbnail: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400&h=225&fit=crop',
      description: 'Clean design for teaching',
      color: '#059669'
    },
    {
      id: 4,
      name: 'Product Launch',
      category: 'marketing',
      slides: 10,
      thumbnail: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=225&fit=crop',
      description: 'Announce your new product',
      color: '#EA580C'
    },
    {
      id: 5,
      name: 'Quarterly Report',
      category: 'report',
      slides: 18,
      thumbnail: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=225&fit=crop',
      description: 'Data-driven business reports',
      color: '#374151'
    },
    {
      id: 6,
      name: 'Training Workshop',
      category: 'education',
      slides: 25,
      thumbnail: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=225&fit=crop',
      description: 'Interactive learning materials',
      color: '#0891B2'
    },
    {
      id: 7,
      name: 'Sales Proposal',
      category: 'business',
      slides: 14,
      thumbnail: 'https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=225&fit=crop',
      description: 'Win more deals',
      color: '#DC2626'
    },
    {
      id: 8,
      name: 'Brand Guidelines',
      category: 'marketing',
      slides: 16,
      thumbnail: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400&h=225&fit=crop',
      description: 'Consistent brand identity',
      color: '#DB2777'
    },
  ]

  const filteredTemplates = templates.filter(template => {
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const handleTemplateSelect = (template: any) => {
    // Generate mock slides for the selected template
    const mockSlides = Array.from({ length: template.slides }, (_, i) => ({
      id: i + 1,
      type: i === 0 ? 'title' : 'content',
      title: i === 0 ? template.name : `Slide ${i + 1}`,
      content: i === 0 ? 'Your presentation title' : 'Content placeholder',
      layout: i === 0 ? 'title' : 'titleAndContent',
      theme: {
        primaryColor: template.color,
        fontFamily: 'Inter'
      }
    }))

    onSelect({
      ...template,
      slides: mockSlides
    })
  }

  return (
    <div className="card space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Choose a Template</h2>
        <p className="text-gray-600">Start with a professionally designed template</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <input
          type="text"
          placeholder="Search templates..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="input-field pl-10"
        />
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
              selectedCategory === category.id
                ? 'bg-primary text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {category.icon}
            <span className="text-sm font-medium">{category.name}</span>
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[600px] overflow-y-auto pr-2">
        {filteredTemplates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            onClick={() => handleTemplateSelect(template)}
            className="group cursor-pointer"
          >
            <div className="bg-white rounded-lg border-2 border-gray-200 hover:border-primary transition-all overflow-hidden">
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={template.thumbnail}
                  alt={template.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm font-medium bg-black/30 px-2 py-1 rounded">
                      {template.slides} slides
                    </span>
                    <div
                      className="w-6 h-6 rounded-full border-2 border-white"
                      style={{ backgroundColor: template.color }}
                    />
                  </div>
                </div>
              </div>
              <div className="p-4">
                <h3 className="font-bold text-lg mb-1">{template.name}</h3>
                <p className="text-sm text-gray-600">{template.description}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <FileText className="w-12 h-12 mx-auto mb-4 opacity-50" />
          <p>No templates found matching your search</p>
        </div>
      )}

      {/* Template Stats */}
      <div className="bg-gray-50 rounded-lg p-4 text-sm text-gray-600">
        <div className="flex items-center justify-between">
          <span>Showing {filteredTemplates.length} templates</span>
          <span className="text-primary font-semibold">More coming soon!</span>
        </div>
      </div>
    </div>
  )
}
