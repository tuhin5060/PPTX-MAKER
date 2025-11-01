'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Sparkles, 
  Presentation, 
  Zap, 
  Palette, 
  BarChart3, 
  Image as ImageIcon,
  Download,
  ArrowRight,
  CheckCircle2,
  Layers,
  Wand2
} from 'lucide-react'
import Link from 'next/link'

export default function HomePage() {
  const [hoverCard, setHoverCard] = useState<number | null>(null)

  const features = [
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "AI-Powered Generation",
      description: "Create presentations from text prompts using advanced AI",
      color: "from-purple-500 to-pink-500"
    },
    {
      icon: <Palette className="w-8 h-8" />,
      title: "Smart Design",
      description: "Automatic layout suggestions and professional templates",
      color: "from-blue-500 to-cyan-500"
    },
    {
      icon: <BarChart3 className="w-8 h-8" />,
      title: "Data Visualization",
      description: "Beautiful charts and graphs with live data integration",
      color: "from-green-500 to-emerald-500"
    },
    {
      icon: <ImageIcon className="w-8 h-8" />,
      title: "Visual Assets",
      description: "Access to stock images, icons, and AI-generated visuals",
      color: "from-orange-500 to-red-500"
    }
  ]

  const useCases = [
    {
      title: "Business Presentations",
      items: ["Investor Pitch Decks", "Quarterly Reviews", "Sales Proposals"]
    },
    {
      title: "Educational Content",
      items: ["Lecture Slides", "Training Materials", "Workshop Presentations"]
    },
    {
      title: "Marketing Materials",
      items: ["Product Launches", "Campaign Decks", "Brand Guidelines"]
    }
  ]

  const stats = [
    { value: "10x", label: "Faster Creation" },
    { value: "50+", label: "Templates" },
    { value: "AI", label: "Powered" },
    { value: "Free", label: "To Start" }
  ]

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/80 backdrop-blur-md z-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Presentation className="w-8 h-8 text-primary" />
              <span className="text-xl font-bold text-primary">SlideAI</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-700 hover:text-primary transition">Features</a>
              <a href="#templates" className="text-gray-700 hover:text-primary transition">Templates</a>
              <a href="#pricing" className="text-gray-700 hover:text-primary transition">Pricing</a>
              <Link href="/create" className="btn-primary">
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 gradient-mesh">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6">
              <Wand2 className="w-4 h-4" />
              <span className="text-sm font-semibold">AI-Powered Presentation Platform</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
              Create Stunning
              <span className="block gradient-primary bg-clip-text text-transparent">
                Presentations in Minutes
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 mb-12 max-w-3xl mx-auto">
              Transform your ideas into professional presentations with AI assistance. 
              No design skills required.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/create" className="btn-primary text-lg px-8 py-4 flex items-center space-x-2">
                <span>Start Creating</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/templates" className="btn-secondary text-lg px-8 py-4">
                Browse Templates
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-20 max-w-4xl mx-auto">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="text-center"
                >
                  <div className="text-4xl font-bold text-primary mb-2">{stat.value}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Powerful Features</h2>
            <p className="text-xl text-gray-600">Everything you need to create amazing presentations</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                onHoverStart={() => setHoverCard(index)}
                onHoverEnd={() => setHoverCard(null)}
                className="card card-hover relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 transition-opacity duration-300 ${hoverCard === index ? 'opacity-10' : ''}`} />
                <div className="relative z-10">
                  <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} text-white mb-4`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Perfect For Every Need</h2>
            <p className="text-xl text-gray-600">From business to education, we've got you covered</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {useCases.map((useCase, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card"
              >
                <h3 className="text-2xl font-bold mb-6 text-primary">{useCase.title}</h3>
                <ul className="space-y-3">
                  {useCase.items.map((item, i) => (
                    <li key={i} className="flex items-center space-x-3">
                      <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-600">Three simple steps to amazing presentations</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: "Describe Your Vision",
                description: "Tell us what you want to create - topic, audience, and key points",
                icon: <Sparkles className="w-12 h-12" />
              },
              {
                step: "02",
                title: "AI Generates Design",
                description: "Our AI creates a professional presentation with layouts and visuals",
                icon: <Zap className="w-12 h-12" />
              },
              {
                step: "03",
                title: "Customize & Export",
                description: "Fine-tune the design and export to PowerPoint, PDF, or HTML",
                icon: <Download className="w-12 h-12" />
              }
            ].map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full gradient-primary text-white mb-6">
                  {step.icon}
                </div>
                <div className="text-sm font-bold text-accent mb-2">STEP {step.step}</div>
                <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 gradient-primary">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Create Amazing Presentations?
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Join thousands of users creating professional presentations with AI
            </p>
            <Link href="/create" className="inline-flex items-center space-x-2 bg-white text-primary font-bold px-8 py-4 rounded-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105">
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Presentation className="w-6 h-6" />
                <span className="text-lg font-bold">SlideAI</span>
              </div>
              <p className="text-gray-400">AI-powered presentation creation platform</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Product</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Templates</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Resources</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">Documentation</a></li>
                <li><a href="#" className="hover:text-white transition">API</a></li>
                <li><a href="#" className="hover:text-white transition">Support</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2024 SlideAI. All rights reserved. Powered by Gemini AI.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
