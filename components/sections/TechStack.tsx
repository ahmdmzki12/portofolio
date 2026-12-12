'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { sectionReveal, useAnimation } from '@/lib/animations'
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiPhp,
  SiLaravel,
  SiMysql,
  SiPostgresql,
} from '@icons-pack/react-simple-icons'

const techStack = [
  { name: 'React.js', icon: SiReact, color: '#61DAFB' },
  { name: 'Next.js', icon: SiNextdotjs, color: undefined },
  { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
  { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
  { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
  { name: 'PHP', icon: SiPhp, color: '#777BB4' },
  { name: 'Laravel', icon: SiLaravel, color: '#FF2D20' },
  { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
  { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
]

export default function TechStack() {
  const shouldReduce = useReducedMotion()
  const animatedSectionReveal = useAnimation(sectionReveal)

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.06,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  }

  const animatedContainerVariants = shouldReduce ? { hidden: {}, visible: {} } : containerVariants
  const animatedItemVariants = shouldReduce ? { hidden: {}, visible: {} } : itemVariants

  return (
    <section id="tech" className="py-24 px-5 md:px-8 max-w-[1280px] mx-auto bg-bg border-t border-border">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-12 md:gap-16 items-start">
        {/* Left Column — Header */}
        <motion.div
          variants={animatedSectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="flex flex-col md:sticky md:top-24"
        >
          <span className="font-sans font-medium text-[10px] text-ink-3 uppercase tracking-[0.1em] block">
            Tech stack
          </span>
          <h2 className="font-serif text-[32px] md:text-[40px] leading-[1.15] tracking-[-0.02em] text-ink font-normal mt-4">
            Tools I work with <em style={{ fontStyle: 'italic' }}>daily.</em>
          </h2>
          <p className="font-sans font-light text-[13px] leading-[1.7] text-ink-2 mt-4 max-w-[320px]">
            From frontend frameworks to databases — these are the technologies I use to bring ideas to life.
          </p>
        </motion.div>

        {/* Right Column — 3x3 Grid */}
        <motion.div
          variants={animatedContainerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-3 gap-3"
        >
          {techStack.map((tech) => {
            const IconComponent = tech.icon
            return (
              <motion.div
                key={tech.name}
                variants={animatedItemVariants}
                whileHover={shouldReduce ? {} : { y: -4, transition: { duration: 0.25 } }}
                className="rounded-[12px] py-6 px-4 flex flex-col items-center justify-center text-center gap-3 border border-border bg-bg-2 cursor-default group"
              >
                <IconComponent
                  size={28}
                  color={tech.color || 'currentColor'}
                  className={!tech.color ? 'text-ink' : ''}
                />
                <span className="font-sans font-medium text-[12px] text-ink tracking-[-0.01em]">
                  {tech.name}
                </span>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
