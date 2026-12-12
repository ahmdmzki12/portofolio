'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useSmoothScroll } from '@/providers/SmoothScrollProvider'

interface MobileMenuProps {
  isOpen: boolean
  onClose: () => void
  links: string[]
}

export default function MobileMenu({ onClose, links }: MobileMenuProps) {
  const lenis = useSmoothScroll()

  const menuVariants = {
    hidden: { x: '100%' },
    visible: {
      x: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
    exit: {
      x: '100%',
      transition: {
        duration: 0.4,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  }

  const listVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  }

  const pathname = usePathname()

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    if (pathname === '/') {
      e.preventDefault()
      onClose()
      setTimeout(() => {
        lenis?.scrollTo(targetId, { offset: -64 })
      }, 250)
    } else {
      onClose()
    }
  }

  return (
    <motion.div
      variants={menuVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="fixed inset-0 z-[100] bg-ink flex flex-col justify-between p-6"
    >
      {/* Header Inside Mobile Menu */}
      <div className="flex justify-between items-center w-full">
        {/* White Logo */}
        <Link href="/" onClick={onClose} className="font-serif text-[18px] font-bold tracking-tight text-bg">
          muzaki<span className="italic text-accent-dark">.</span>
        </Link>

        {/* Close Button (X icon) */}
        <button
          onClick={onClose}
          aria-label="Close menu"
          className="w-10 h-10 flex items-center justify-center text-bg hover:text-accent-dark transition-colors duration-300 focus:outline-none"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Navigation Links centered vertically */}
      <motion.nav
        variants={listVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-col justify-center items-start space-y-8 my-auto"
      >
        {links.map((link) => {
          const sectionId = pathname === '/' ? `#${link.toLowerCase()}` : `/#${link.toLowerCase()}`
          const targetId = `#${link.toLowerCase()}`
          return (
            <motion.div key={link} variants={itemVariants}>
              <a
                href={sectionId}
                onClick={(e) => handleScrollTo(e, targetId)}
                className="font-serif text-[40px] text-bg hover:text-accent font-normal tracking-tight transition-colors duration-300"
              >
                {link}
              </a>
            </motion.div>
          )
        })}
        {/* Blog link */}
        <motion.div variants={itemVariants}>
          <Link
            href="/blog"
            onClick={onClose}
            className="font-serif text-[40px] text-bg hover:text-accent font-normal tracking-tight transition-colors duration-300"
          >
            Blog
          </Link>
        </motion.div>
      </motion.nav>

      {/* Bottom info */}
      <div className="text-bg-3/50 font-sans text-xs">
        © 2025 Ahmad Muzaki
      </div>
    </motion.div>
  )
}
