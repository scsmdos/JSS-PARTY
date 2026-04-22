import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

// Assets
import d1 from '../assets/desktop-banner1.png'
import d2 from '../assets/desktop-banner2.png'
import d3 from '../assets/desktop-banner3.png'
import m1 from '../assets/mobail-banner1.png'
import m2 from '../assets/mobail-baaner2.png'
import m3 from '../assets/mobail-banner3.png'

const slides = [
  { desktop: d1, mobile: m1, alt: 'Banner 1' },
  { desktop: d2, mobile: m2, alt: 'Banner 2' },
  { desktop: d3, mobile: m3, alt: 'Banner 3' },
]

export default function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  useEffect(() => {
    const timer = setInterval(() => {
      setDirection(1)
      setCurrent((prev) => (prev + 1) % slides.length)
    }, 5000) // Slide every 5 seconds
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative w-full h-screen overflow-hidden bg-white">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={current}
          custom={direction}
          initial={{ x: direction > 0 ? '100%' : '-100%', opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: direction > 0 ? '-100%' : '100%', opacity: 0 }}
          transition={{
            duration: 1.2,
            ease: [0.16, 1, 0.3, 1],
            opacity: { duration: 0.8 }
          }}
          className="absolute inset-0 w-full h-full will-change-transform"
        >
            <picture className="relative w-full h-screen flex items-center justify-center bg-gray-100">
              <source media="(max-width: 768px)" srcSet={slides[current].mobile} />
              <img
                src={slides[current].desktop}
                alt={slides[current].alt}
                loading={current === 0 ? "eager" : "lazy"}
                fetchpriority={current === 0 ? "high" : "low"}
                decoding="async"
                className="w-full h-full object-contain select-none pointer-events-none transition-opacity duration-700"
              />
              <div className="absolute inset-0 bg-black/5 pointer-events-none" />
            </picture>
        </motion.div>
      </AnimatePresence>

      {/* Indicators */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 flex gap-3 z-30">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => {
              setDirection(i > current ? 1 : -1)
              setCurrent(i)
            }}
            className={`h-1 rounded-full transition-all duration-500 ${current === i
              ? 'bg-maroon-700 w-10 shadow-lg'
              : 'bg-black/20 w-4 hover:bg-black/40'
              }`}
          />
        ))}
      </div>

      {/* ─── Integrated Marquee Strip ─── */}
      <div className="absolute bottom-0 w-full bg-gold py-2 overflow-hidden z-40 border-t border-white/20">
        <div className="flex animate-marquee whitespace-nowrap">
          {Array(4).fill([
            '👤 Holistic Development',
            '🌱 Nature Conservation',
            '👩‍🦰 Women & Youth Empowerment',
            '🗳️ Political Awareness',
            '🎓 Leadership Training',
            '⚖️ Rights Awareness',
            '📢 Raising Voice for Public Interest',
          ]).flat().map((text, i) => (
            <span key={i} className="font-heading font-bold text-maroon-800 mx-8 text-xs tracking-wide">
              {text}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
