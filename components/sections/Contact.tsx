'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { sectionReveal, wordReveal, useAnimation } from '@/lib/animations'

export default function Contact() {
  const words = ['Let\u2019s', 'build', 'something', 'together.']
  const shouldReduce = useReducedMotion()
  const animatedSectionReveal = useAnimation(sectionReveal)
  const animatedWordReveal = useAnimation(wordReveal)

  const headlineContainerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.08,
      },
    },
  }

  const animatedHeadlineVariants = shouldReduce ? { hidden: {}, visible: {} } : headlineContainerVariants

  return (
    <motion.section
      variants={animatedSectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className="w-full py-[120px] px-5 md:px-8 bg-bg flex flex-col items-center text-center max-w-[700px] mx-auto gap-5"
    >
      {/* 1. Eyebrow Pill */}
      <span className="bg-accent-bg text-accent-dark font-sans font-medium text-[10px] px-3.5 py-1 rounded-full tracking-[0.06em] uppercase">
        Get in touch
      </span>

      {/* 2. Headline with stagger word animation */}
      <motion.h2
        variants={animatedHeadlineVariants}
        className="font-serif text-[40px] md:text-[64px] leading-[1.05] tracking-[-0.02em] text-ink font-normal"
      >
        {words.map((word, i) => {
          const isTogether = word === 'together.'
          return (
            <span key={i} className="inline-block overflow-hidden mr-[0.22em] py-1">
              <motion.span
                variants={animatedWordReveal}
                className={`inline-block origin-bottom ${isTogether ? 'italic' : ''}`}
              >
                {word}
              </motion.span>
            </span>
          )
        })}
      </motion.h2>

      {/* 3. Subtext */}
      <p className="font-sans font-light text-[15px] leading-[1.7] text-ink-2 max-w-[400px] mt-2">
        Have a project in mind or just want to say hello? I&apos;d love to hear from you.
      </p>

      {/* 4. CTA Row */}
      <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 w-full sm:w-auto">
        {/* Primary Pill - WhatsApp */}
        <a
          href="https://wa.me/6285780171571"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full sm:w-auto text-center bg-ink text-bg px-7 py-3 rounded-full font-sans font-medium text-[13px] tracking-[0.02em] hover:bg-accent-dark transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-dark focus-visible:ring-offset-2 no-underline"
        >
          Say hello &rarr;
        </a>

        {/* Ghost Pill - Email */}
        <a
          href="mailto:ahmadmuzaki.id@gmail.com"
          className="w-full sm:w-auto text-center border-[1.5px] border-ink bg-transparent text-ink px-7 py-3 rounded-full font-sans font-medium text-[13px] tracking-[0.02em] hover:bg-ink hover:text-bg transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-dark focus-visible:ring-offset-2 no-underline"
        >
          ahmadmuzaki.id@gmail.com
        </a>
      </div>

      {/* 5. Social Links Row */}
      <div className="flex items-center gap-6 mt-6">
        <a
          href="https://instagram.com/ahmdmzki12"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className="text-ink-3 hover:text-accent-dark transition-colors duration-300"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
          </svg>
        </a>
        <a
          href="https://github.com/ahmdmzkiid-lgtm"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
          className="text-ink-3 hover:text-accent-dark transition-colors duration-300"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
          </svg>
        </a>
        <a
          href="https://www.linkedin.com/in/ahmad-muzaki-3863813ba?utm_source=share_via&utm_content=profile&utm_medium=member_android"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-ink-3 hover:text-accent-dark transition-colors duration-300"
        >
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
          </svg>
        </a>
      </div>

      {/* 6. Timezone Note */}
      <p className="font-sans font-normal text-[11px] text-ink-3 mt-4">
        Based in Indonesia &middot; WIB (UTC+7)
      </p>
    </motion.section>
  )
}
