'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme')
    if (savedTheme === 'light' || savedTheme === 'dark') {
      setTheme(savedTheme)
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      setTheme(prefersDark ? 'dark' : 'light')
    }
  }, [])

  const toggleTheme = (targetTheme: 'light' | 'dark') => {
    if (theme === targetTheme) return

    document.documentElement.classList.add('theme-transitioning')
    document.documentElement.setAttribute('data-theme', targetTheme)
    localStorage.setItem('theme', targetTheme)
    setTheme(targetTheme)

    setTimeout(() => {
      document.documentElement.classList.remove('theme-transitioning')
    }, 300)
  }

  if (!mounted) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.4,
        delay: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="fixed bottom-6 right-6 z-[999] bg-bg-2/90 dark:bg-bg-3/90 backdrop-blur-md border border-border/80 dark:border-border/40 p-1.5 rounded-full shadow-[0_10px_25px_rgba(0,0,0,0.12)] flex items-center gap-1 transition-colors duration-300"
    >
      {/* Light Option Button */}
      <button
        onClick={() => toggleTheme('light')}
        aria-label="Switch to light theme"
        className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none z-10 ${
          theme === 'light'
            ? 'text-bg bg-ink shadow-sm'
            : 'text-ink-3 hover:text-ink'
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.75}
          stroke="currentColor"
          className="w-4 h-4 relative z-20"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M12 3v2.25m0 13.5V21M4.22 4.22l1.58 1.58m12.4 12.4l1.58 1.58M3 12h2.25m13.5 0H21M5.8 18.2l-1.58 1.58m12.4-12.4l-1.58 1.58M12 7.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9z"
          />
        </svg>
      </button>

      {/* Dark Option Button */}
      <button
        onClick={() => toggleTheme('dark')}
        aria-label="Switch to dark theme"
        className={`relative w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 focus:outline-none z-10 ${
          theme === 'dark'
            ? 'text-bg bg-ink shadow-sm'
            : 'text-ink-3 hover:text-ink'
        }`}
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.75}
          stroke="currentColor"
          className="w-4 h-4 relative z-20"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21.752 15.002A9.718 9.718 0 0118 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 003 11.25C3 16.635 7.365 21 12.75 21a9.753 9.753 0 009.002-5.998z"
          />
        </svg>
      </button>
    </motion.div>
  )
}
