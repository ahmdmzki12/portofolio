'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { Project } from '@/lib/data/projects'
import { sectionReveal, useAnimation } from '@/lib/animations'

interface WorkCardProps {
  project: Project
  height: string
  'data-cursor'?: string
}

export default function WorkCard({ project, height, 'data-cursor': dataCursor }: WorkCardProps) {
  const shouldReduce = useReducedMotion()
  const animatedSectionReveal = useAnimation(sectionReveal)
  const [isHovered, setIsHovered] = useState(false)

  const formattedNum = String(project.id).padStart(2, '0')

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      variants={animatedSectionReveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      data-cursor={dataCursor}
      tabIndex={0}
      aria-label={`Project: ${project.title}`}
      className={`relative rounded-[12px] overflow-hidden cursor-pointer w-full group border border-border/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-dark focus-visible:ring-offset-2 block no-underline ${height}`}
      style={{
        background: `var(--card-${project.id}-grad)`,
      }}
      whileHover={
        shouldReduce
          ? {}
          : {
              scale: 1.01,
              transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] },
            }
      }
    >
      {/* Background Image (jika tersedia) */}
      {project.image && (
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
          <motion.img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
            animate={{
              scale: isHovered ? 1.05 : 1,
            }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
          {/* Subtle overlay agar teks lebih mudah dibaca jika gambar terlalu terang */}
          <div className="absolute inset-0 bg-black/10 dark:bg-black/20" />
        </div>
      )}

      {/* Category Pill (top-left) */}
      <span className="absolute top-4 left-4 z-10 bg-white/70 dark:bg-black/60 backdrop-blur-sm border border-ink-3/30 text-ink font-sans font-medium text-[10px] px-2.5 py-1 rounded-full tracking-wide">
        {project.category}
      </span>

      {/* Project Number (top-right) */}
      <span className="absolute top-4 right-4 z-10 font-sans font-normal text-[10px] text-ink-3/70 z-10 bg-white/70 dark:bg-black/60 backdrop-blur-sm px-2 py-0.5 rounded-full">
        {formattedNum}
      </span>

      {/* Hover Overlay */}
      <motion.div
        animate={isHovered ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center pointer-events-none z-20"
      >
        <motion.p
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[28px] text-white font-normal text-center px-6 leading-tight"
        >
          {project.title}
        </motion.p>
        <motion.span
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.05 }}
          className="font-sans font-normal text-[13px] text-white/70 mt-2 max-w-[360px] text-center px-6"
        >
          {project.description}
        </motion.span>
        <motion.div
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
          className="flex items-center gap-2 mt-4 flex-wrap justify-center"
        >
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className="bg-white/20 text-white/90 font-sans text-[10px] font-medium px-2.5 py-1 rounded-full tracking-wide"
            >
              {tech}
            </span>
          ))}
        </motion.div>
        <motion.span
          animate={isHovered ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
          className="font-sans font-medium text-[12px] text-white/70 mt-4 tracking-[0.04em]"
        >
          Visit site &rarr;
        </motion.span>
      </motion.div>
    </motion.a>
  )
}
