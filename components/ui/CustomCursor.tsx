'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

export default function CustomCursor() {
  const [mounted, setMounted] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)
  const [cursorState, setCursorState] = useState<'default' | 'hover' | 'card'>('default')

  const shouldReduceMotion = useReducedMotion()

  const dotX = useMotionValue(0)
  const dotY = useMotionValue(0)

  const ringTargetX = useMotionValue(0)
  const ringTargetY = useMotionValue(0)

  const ringX = useSpring(ringTargetX, { stiffness: 150, damping: 15, mass: 0.1 })
  const ringY = useSpring(ringTargetY, { stiffness: 150, damping: 15, mass: 0.1 })

  useEffect(() => {
    setMounted(true)
    const checkDesktop = () => {
      setIsDesktop(window.innerWidth >= 1024)
    }
    checkDesktop()
    window.addEventListener('resize', checkDesktop)

    return () => {
      window.removeEventListener('resize', checkDesktop)
    }
  }, [])

  useEffect(() => {
    if (!mounted || !isDesktop || shouldReduceMotion) return

    document.documentElement.style.cursor = 'none'

    const handleMouseMove = (e: MouseEvent) => {
      dotX.set(e.clientX - 3)
      dotY.set(e.clientY - 3)

      ringTargetX.set(e.clientX - 14)
      ringTargetY.set(e.clientY - 14)

      const target = e.target as HTMLElement | null
      if (target) {
        const cursorAttr = target.closest('[data-cursor]')?.getAttribute('data-cursor')
        const isInteractive = target.closest('a') || target.closest('button') || target.closest('[role="button"]')

        if (cursorAttr === 'card') {
          setCursorState('card')
        } else if (cursorAttr === 'hover' || isInteractive) {
          setCursorState('hover')
        } else {
          setCursorState('default')
        }
      }
    }

    window.addEventListener('mousemove', handleMouseMove)

    return () => {
      document.documentElement.style.cursor = 'auto'
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [mounted, isDesktop, shouldReduceMotion])

  if (!mounted || !isDesktop || shouldReduceMotion) return null

  const getRingScale = () => {
    if (cursorState === 'hover') return 1.714
    if (cursorState === 'card') return 2.285
    return 1
  }

  return (
    <>
      {/* 1. Cursor Dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          scale: cursorState !== 'default' ? 0 : 1,
          opacity: cursorState !== 'default' ? 0 : 1,
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-1.5 h-1.5 bg-ink rounded-full pointer-events-none z-[9999]"
      />

      {/* 2. Cursor Ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: getRingScale(),
        }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 left-0 w-7 h-7 rounded-full border-[1.5px] border-ink pointer-events-none z-[9998] flex items-center justify-center origin-center"
      >
        <motion.span
          animate={{
            opacity: cursorState === 'card' ? 1 : 0,
            scale: cursorState === 'card' ? 1 / 2.285 : 0.5,
          }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="font-sans font-medium text-[9px] tracking-[0.08em] uppercase text-ink select-none whitespace-nowrap"
        >
          View
        </motion.span>
      </motion.div>
    </>
  )
}
