'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useScroll, useMotionValueEvent, AnimatePresence } from 'framer-motion'
import MobileMenu from './MobileMenu'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

export default function Navbar() {
  const { scrollY } = useScroll()
  const [scrolled, setScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const lenis = useSmoothScroll()
  const pathname = usePathname()

  const navLinks = ['Work', 'Tech', 'Services', 'About']

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 40)
  })

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (pathname === '/') {
      e.preventDefault()
      lenis?.scrollTo(targetId, { offset: -64 })
    }
  }

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full h-16 z-50 flex items-center justify-between px-5 md:px-8 border-b transition-all duration-300 ease-in-out ${
          scrolled
            ? 'bg-bg/80 backdrop-blur-sm border-border'
            : 'bg-transparent border-transparent'
        }`}
      >
        {/* Left Side: Logo */}
        <Link href="/" className="font-serif text-[18px] font-bold tracking-tight text-ink flex items-baseline">
          muzaki<span className="italic text-accent-dark">.</span>
        </Link>

        {/* Right Side: Links & CTA */}
        <div className="flex items-center gap-7">
          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-[28px]">
            {navLinks.map((link) => (
              <a
                key={link}
                href={pathname === '/' ? `#${link.toLowerCase()}` : `/#${link.toLowerCase()}`}
                onClick={(e) => handleScrollTo(e, `#${link.toLowerCase()}`)}
                className="relative py-1 font-sans font-medium text-[12px] tracking-[0.04em] text-ink-2 hover:text-ink transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-ink after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-expo-out"
              >
                {link}
              </a>
            ))}
            {/* Blog Link */}
            <Link
              href="/blog"
              className="relative py-1 font-sans font-medium text-[12px] tracking-[0.04em] text-ink-2 hover:text-ink transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1px] after:bg-ink after:origin-left after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300 after:ease-expo-out"
            >
              Blog
            </Link>
          </div>


          {/* Let's Talk Pill Button (Desktop only) */}
          <a
            href={pathname === '/' ? '#about' : '/#about'}
            onClick={(e) => handleScrollTo(e, '#about')}
            className="hidden md:block bg-ink text-bg px-[18px] py-[8px] rounded-full font-sans font-medium text-[12px] tracking-[0.04em] hover:bg-accent-dark transition-colors duration-300 no-underline"
          >
            Contact me
          </a>

          {/* Hamburger Icon Button (Mobile only) */}
          <button
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className="md:hidden w-10 h-10 flex items-center justify-center text-ink hover:text-accent-dark transition-colors duration-300 focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-5 h-5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <MobileMenu
            isOpen={isMenuOpen}
            onClose={() => setIsMenuOpen(false)}
            links={navLinks}
          />
        )}
      </AnimatePresence>
    </>
  )
}
