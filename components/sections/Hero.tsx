'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { wordReveal, useAnimation } from '@/lib/animations'

const cyclingWords = ['right', 'fast', 'human', 'clean', 'alive'] as const
type CyclingWord = (typeof cyclingWords)[number]

const wordColors: Record<CyclingWord, string> = {
  right: '#8B5CF6',
  fast: '#0EA5E9',
  human: '#10B981',
  clean: '#8B5CF6',
  alive: '#F59E0B',
}

export default function Hero() {
  const staticWords = ['I', 'build', 'things', 'that', 'feel']
  const shouldReduce = useReducedMotion()
  const animatedWordReveal = useAnimation(wordReveal)

  const [wordIndex, setWordIndex] = useState(0)

  useEffect(() => {
    if (shouldReduce) return
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % cyclingWords.length)
    }, 2200)
    return () => clearInterval(interval)
  }, [shouldReduce])

  const activeWord = cyclingWords[wordIndex]
  const activeColor = wordColors[activeWord]

  return (
    <section className="grid grid-cols-1 md:grid-cols-[60fr_40fr] min-h-[calc(100vh-64px)] mt-16 border-b border-border">
      {/* Left Panel */}
      <div className="flex flex-col justify-between p-6 md:p-12 md:border-r border-border min-h-[500px] md:min-h-0 bg-bg">
        {/* Top Block: Eyebrow status pill */}
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-border/80 bg-bg-2/50 backdrop-blur-xs w-fit">
          <em className="font-serif italic text-[14px] sm:text-[15px] text-accent-dark leading-none tracking-[-0.01em]">
            Web Developer
          </em>

          <span className="text-[10px] text-ink-3 leading-none select-none">
            ·
          </span>

          <span className="relative inline-flex items-center gap-1.5">
            {/* Glowing pulse dot */}
            <span className="relative flex items-center justify-center w-2 h-2">
              <span className="absolute w-[12px] h-[12px] rounded-full bg-green/30 status-pulse-dot" />
              <span className="relative w-[6px] h-[6px] rounded-full bg-green" />
            </span>
            <span className="font-sans font-normal text-[11px] sm:text-[12px] text-ink-2 leading-none">
              Available for work
            </span>
          </span>
        </div>

        {/* Middle Block: Staggered Headline */}
        <div className="flex-1 flex items-center py-12 md:py-0">
          <motion.h1
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } },
            }}
            initial="hidden"
            animate="visible"
            aria-label={`I build things that feel ${activeWord}.`}
            className="font-serif text-[36px] sm:text-[48px] md:text-[56px] leading-[1.05] text-ink font-normal tracking-[-0.02em] max-w-xl"
          >
            {/* Static words: I build things that feel */}
            {staticWords.map((word, i) => (
              <span
                key={i}
                className="inline-flex items-baseline overflow-hidden mr-[0.22em] pt-1 pb-2"
              >
                <motion.span
                  variants={animatedWordReveal}
                  className="inline-block origin-bottom"
                >
                  {word}
                </motion.span>
              </span>
            ))}

            {/* Animated cycling word */}
            <span className="inline-flex items-baseline overflow-hidden pt-1 pb-2">
              <motion.span
                variants={animatedWordReveal}
                className="inline-block origin-bottom"
              >
                <span className="relative inline-flex items-baseline pr-1">
                  {/* Inner overflow-hidden wrapper — clips the word slide animation */}
                  <span
                    aria-live="polite"
                    className="overflow-hidden inline-flex items-baseline"
                  >
                    {shouldReduce ? (
                      /* Reduced motion: static word */
                      <em style={{ color: wordColors.right }} className="italic font-serif">
                        right
                      </em>
                    ) : (
                      /* Full motion: animated cycling */
                      <AnimatePresence mode="wait">
                        <motion.em
                          key={activeWord}
                          initial={{ y: '100%', opacity: 0 }}
                          animate={{ y: '0%', opacity: 1, color: activeColor }}
                          exit={{ y: '-100%', opacity: 0 }}
                          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                          className="inline-block italic font-serif"
                        >
                          {activeWord}
                        </motion.em>
                      </AnimatePresence>
                    )}
                  </span>
                  {/* Period stays fixed outside the animated word */}
                  <span className="italic font-serif">.</span>

                  {/* SVG squiggle underline — OUTSIDE overflow:hidden so it's not clipped */}
                  <span className="absolute left-0 -bottom-1 w-full h-[10px] pointer-events-none">
                    <svg width="100%" height="10" viewBox="0 0 120 10" preserveAspectRatio="none">
                      {shouldReduce ? (
                        <path
                          d="M0,7 Q30,2 60,6 Q90,10 120,5"
                          stroke={wordColors.right}
                          strokeWidth="3"
                          fill="none"
                          strokeLinecap="round"
                        />
                      ) : (
                        <motion.path
                          key={activeWord}
                          d="M0,7 Q30,2 60,6 Q90,10 120,5"
                          stroke={activeColor}
                          strokeWidth="3"
                          fill="none"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{
                            delay: 0.2,
                            duration: 0.5,
                            ease: [0.16, 1, 0.3, 1],
                          }}
                        />
                      )}
                    </svg>
                  </span>
                </span>
              </motion.span>
            </span>
          </motion.h1>
        </div>

        {/* Bottom Block: Subtext & CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
          <p className="font-sans font-light text-[13px] leading-[1.7] text-ink-2 max-w-[280px]">
            Hi, I&apos;m <span className="font-medium text-ink">Ahmad Muzaki</span> — a full-stack web developer crafting modern digital experiences with clean code.
          </p>
          <a
            href="#work"
            className="border-[1.5px] border-ink rounded-full px-[22px] py-[10px] font-sans font-medium text-[12px] tracking-[0.04em] bg-transparent text-ink hover:bg-ink hover:text-bg transition-colors duration-300 w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-dark focus-visible:ring-offset-2"
          >
            View my work &rarr;
          </a>
        </div>
      </div>

      {/* Right Panel - Printed Polaroid */}
      <div className="flex flex-col items-center justify-center p-8 md:p-12 bg-bg-2 overflow-hidden relative border-t md:border-t-0 border-border">
        <motion.div
          initial={{ opacity: 0, y: 40, rotate: 0, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
          whileHover={{
            rotate: 0,
            scale: 1.04,
            y: -10,
            boxShadow: "0 30px 60px rgba(0,0,0,0.18), 0 12px 24px rgba(0,0,0,0.08)",
          }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 14,
            mass: 1,
            delay: 0.15
          }}
          className="bg-[#FCFAF5] p-5 pb-9 shadow-[0_15px_35px_rgba(0,0,0,0.08),0_5px_15px_rgba(0,0,0,0.04)] border border-[#EBE8E0] rounded-sm w-[280px] sm:w-[310px] cursor-pointer group select-none transition-shadow duration-300"
        >
          {/* Polaroid Picture Frame */}
          <div className="aspect-square w-full bg-[#EFECE6] overflow-hidden border border-[#E5E2D9] relative">
            <img 
              src="/ahmadmuzaki.png" 
              alt="Ahmad Muzaki"
              className="w-full h-full object-cover grayscale contrast-[1.05] brightness-[1.02] group-hover:grayscale-0 transition-all duration-700 ease-in-out"
            />
            {/* Glossy / paper texture effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/5 to-white/20 pointer-events-none mix-blend-overlay" />
          </div>

          {/* Polaroid Caption Info */}
          <div className="mt-6 text-center">
            <h3 className="font-serif italic text-[22px] text-[#1E1B18] tracking-tight leading-none mb-1">
              Ahmad Muzaki
            </h3>
            <span className="font-sans font-medium text-[8px] sm:text-[9px] text-[#807D75] tracking-[0.12em] sm:tracking-[0.18em] uppercase">
              Web Developer | Founder Stubia.id
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
