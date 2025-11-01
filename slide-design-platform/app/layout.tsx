import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Slide Design Platform - AI-Powered Presentation Creator',
  description: 'Create stunning presentations with AI assistance. Complete slide design ecosystem with automation, templates, and intelligent design suggestions.',
  keywords: 'presentations, slides, PowerPoint, AI, design, automation, templates',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  )
}
