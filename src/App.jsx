import { useEffect } from 'react'
import { motion } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import Hero from './components/Hero'
import AppleReveal from './components/AppleReveal'
import EnglishSection from './components/EnglishSection'
import AcademicSection from './components/AcademicSection'
import iOS26Card from './components/iOS26Card'
import MessageWall from './components/MessageWall'
import Finale from './components/Finale'

// Divider nhẹ nhàng giữa các section
function SectionDivider({ label }) {
  return (
    <div className="flex items-center gap-4 px-6 max-w-6xl mx-auto my-2">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent to-mint-100" />
      <span className="font-nunito text-[11px] text-ink-200 uppercase tracking-widest font-bold flex-shrink-0">
        {label}
      </span>
      <div className="flex-1 h-px bg-gradient-to-l from-transparent to-mint-100" />
    </div>
  )
}

// Badge cố định góc trên
function CornerBadge() {
  return (
    <motion.div
      className="fixed top-4 right-4 z-40 tag hidden md:flex shadow-card"
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 6 }}
    >
      <span className="live-dot" />
      HPBD Chỉnh · 08.05.2026
    </motion.div>
  )
}

export default function App() {
  // Scroll progress bar
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop  = window.scrollY
      const docHeight  = document.documentElement.scrollHeight - window.innerHeight
      const progress   = docHeight > 0 ? scrollTop / docHeight : 0
      const bar = document.getElementById('scroll-bar')
      if (bar) bar.style.transform = `scaleX(${progress})`
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="min-h-screen bg-cream-50 text-ink-900 overflow-x-hidden">
      {/* Scroll progress line */}
      <div id="scroll-bar" />

      {/* Custom cursor */}
      <CustomCursor />

      {/* Corner badge */}
      <CornerBadge />

      {/* ===== SECTIONS ===== */}
      <Hero />

      <SectionDivider label="01 · Tech Specs" />
      <AppleReveal />

      <SectionDivider label="02 · English Mastery" />
      <EnglishSection />

      <SectionDivider label="03 · Academic Record" />
      <AcademicSection />

      <SectionDivider label="04 · iOS 26 Edition" />
      <iOS26Card />

      <SectionDivider label="05 · Birthday Wall" />
      <MessageWall />

      <SectionDivider label="Fin · The Finale" />
      <Finale />
    </div>
  )
}
