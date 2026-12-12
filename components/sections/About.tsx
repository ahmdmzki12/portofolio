'use client'

import { motion, useReducedMotion } from 'framer-motion'

const milestones = [
  { year: '2024', label: 'Started learning web development' },
  { year: '2025', label: 'First freelance project delivered' },
  { year: '2026', label: 'Founded STUBIA.ID' },
  { year: '2026', label: 'Launched STUBIA.ID' },
]

const headlineWords = [
  { text: 'I', italic: false },
  { text: 'build', italic: false },
  { text: 'products,', italic: false },
  { text: 'not', italic: true },
  { text: 'just', italic: true },
  { text: 'websites.', italic: true },
]

const wordVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
}

const ease = [0.16, 1, 0.3, 1] as [number, number, number, number]

export default function About() {
  const shouldReduce = useReducedMotion()

  return (
    <section id="about" className="bg-bg-2 py-20 md:py-28">
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 grid grid-cols-1 md:grid-cols-[42fr_58fr] gap-12 md:gap-0">

        {/* Left Column — Headline + Meta */}
        <div className="flex flex-col">
          {/* Section label */}
          <motion.span
            initial={shouldReduce ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }}
            viewport={{ once: true, margin: '-60px' }}
            className="font-sans font-medium text-[10px] text-ink-3 uppercase tracking-[0.1em] mb-6"
          >
            About
          </motion.span>

          {/* Main statement headline — word-by-word reveal */}
          <motion.h2
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            className="font-serif text-[32px] md:text-[40px] leading-[1.15] tracking-[-0.02em] text-ink font-normal"
          >
            {headlineWords.map((word, i) => (
              <span key={i} className="inline-block overflow-hidden mr-[0.22em] py-0.5">
                <motion.span
                  variants={shouldReduce ? {} : wordVariants}
                  custom={i}
                  className={`inline-block origin-bottom ${
                    word.italic ? 'italic text-accent-dark' : ''
                  }`}
                >
                  {word.text}
                </motion.span>
                {word.text === 'products,' && <br className="hidden md:block" />}
              </span>
            ))}
          </motion.h2>

          {/* Horizontal rule — line expand animation */}
          <motion.div
            initial={shouldReduce ? false : { width: 0 }}
            whileInView={{ width: '100%' }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
            viewport={{ once: true }}
            className="mt-6 h-0 overflow-hidden"
            style={{ borderTop: '0.5px solid var(--border)' }}
          />

          {/* Meta lines */}
          <motion.div
            initial={shouldReduce ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.9, ease }}
            viewport={{ once: true }}
            className="mt-3 flex flex-col gap-1"
          >
            <span className="font-sans font-light text-[11px] text-ink-3 uppercase tracking-[0.08em]">
              Ahmad Muzaki
            </span>
            <span className="font-sans font-light text-[11px] text-ink-3 uppercase tracking-[0.08em]">
              Full-Stack Developer · Founder, Stubia.id
            </span>
          </motion.div>
        </div>

        {/* Right Column — Bio + Timeline */}
        <div
          className="flex flex-col md:pl-12 md:border-l"
          style={{ borderColor: 'var(--border)' }}
        >
          {/* Bio paragraphs — stagger in */}
          <div className="space-y-5">
            {[
              {
                text: "I\u2019m a full-stack developer who builds and runs digital products \u2014 not just delivers them. STUBIA.ID is a platform I founded and built from the ground up: the content pipeline, the infrastructure, and the product itself.",
                weight: 'font-light',
                size: 'text-[14px]',
                color: 'text-ink-2',
                leading: 'leading-[1.8]',
              },
              {
                text: "Every project I take on is handled end-to-end \u2014 from interface design to backend architecture to deployment. Not because I have to, but because I believe developers who understand the full picture build fundamentally better things.",
                weight: 'font-light',
                size: 'text-[14px]',
                color: 'text-ink-2',
                leading: 'leading-[1.8]',
              },
              {
                text: 'Focused on craft. Driven by ownership.',
                weight: 'font-medium',
                size: 'text-[13px]',
                color: 'text-ink',
                leading: 'leading-[1.7]',
              },
            ].map((para, index) => (
              <motion.p
                key={index}
                initial={shouldReduce ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                  ease,
                }}
                viewport={{ once: true, margin: '-40px' }}
                className={`font-sans ${para.weight} ${para.size} ${para.leading} ${para.color}`}
              >
                {para.text}
              </motion.p>
            ))}
          </div>

          {/* Milestone Timeline */}
          <div className="relative mt-10 flex flex-col">
            {/* Vertical connecting line — grows top to bottom */}
            <motion.span
              initial={shouldReduce ? false : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              transition={{ duration: 0.8, delay: 0.6, ease }}
              viewport={{ once: true }}
              className="absolute pointer-events-none"
              style={{
                left: '39px',
                top: '8px',
                bottom: '8px',
                width: '0.5px',
                background: 'var(--border)',
                transformOrigin: 'top',
              }}
            />

            {milestones.map((item, index) => (
              <motion.div
                key={`${item.year}-${item.label}`}
                initial={shouldReduce ? false : { opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  delay: 0.8 + index * 0.1,
                  duration: 0.5,
                  ease,
                }}
                viewport={{ once: true, margin: '-40px' }}
                className="group relative flex items-start gap-4 pb-5 cursor-default"
              >
                {/* Year */}
                <span
                  className="font-sans font-medium text-[11px] text-ink-3 group-hover:text-accent-dark flex-shrink-0 text-right transition-colors duration-200"
                  style={{ width: '36px' }}
                >
                  {item.year}
                </span>

                {/* Dot */}
                <span
                  className="flex-shrink-0 group-hover:scale-[1.3] transition-transform duration-200"
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    marginTop: '3px',
                    ...(index === milestones.length - 1
                      ? { background: 'var(--accent-dark)' }
                      : {
                          background: 'transparent',
                          border: '1.5px solid var(--ink-3)',
                        }),
                  }}
                />

                {/* Label */}
                <span className="font-sans font-normal text-[12px] text-ink-2 group-hover:text-ink leading-[1.5] transition-colors duration-200">
                  {item.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
