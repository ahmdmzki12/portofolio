'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { services } from '@/lib/data/services'
import { useAnimation } from '@/lib/animations'

export default function Services() {
  const shouldReduce = useReducedMotion()

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.12,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 32 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  }

  const nameVariants = {
    rest: { x: 0 },
    hover: {
      x: 8,
      transition: {
        duration: 0.2,
        ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
      },
    },
  }

  const animatedContainerVariants = shouldReduce ? { hidden: {}, visible: {} } : containerVariants
  const animatedItemVariants = shouldReduce ? { hidden: { opacity: 1, y: 0 }, visible: { opacity: 1, y: 0 } } : itemVariants
  const animatedNameVariants = shouldReduce ? { rest: { x: 0 }, hover: { x: 0 } } : nameVariants

  return (
    <section id="services" className="py-24 px-5 md:px-8 max-w-[840px] mx-auto bg-bg">
      {/* Section Header */}
      <div className="mb-12">
        <span className="font-sans font-medium text-[10px] text-ink-3 uppercase tracking-[0.1em] block">
          What I do
        </span>
      </div>

      {/* Services List Container */}
      <motion.div
        variants={animatedContainerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
        className="flex flex-col w-full"
      >
        {services.map((service, index) => {
          const isLast = index === services.length - 1
          return (
            <motion.div
              key={service.id}
              variants={animatedItemVariants}
              initial="rest"
              whileHover="hover"
              tabIndex={0}
              role="button"
              aria-label={`Service: ${service.name}`}
              className={`group relative py-8 flex flex-col items-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-dark focus-visible:ring-offset-2 rounded-[4px] ${
                isLast ? 'border-none' : 'border-b border-border'
              }`}
            >
              {/* Ghost Number Background */}
              <span
                className="font-serif text-[70px] md:text-[120px] text-ink/[0.02] dark:text-ink/[0.03] select-none pointer-events-none absolute top-1/2 -translate-y-1/2 right-2 md:right-4 leading-none z-0"
                aria-hidden="true"
              >
                {service.id}
              </span>

              {/* Service Details */}
              <div className="relative z-10 pl-6 md:pl-8 pr-16 md:pr-24">
                {/* Service Name */}
                <motion.h3
                  variants={animatedNameVariants}
                  className="font-serif text-[28px] text-ink leading-[1.2] relative inline-block after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-accent after:origin-left after:scale-x-0 group-hover:after:scale-x-100 after:transition-transform after:duration-[250ms] after:ease-expo-out pb-1 cursor-pointer"
                >
                  {service.name}
                </motion.h3>

                {/* Description */}
                <p className="font-sans font-normal text-[13px] leading-[1.6] text-ink-2 max-w-[520px] mt-2">
                  {service.description}
                </p>
              </div>
            </motion.div>
          )
        })}
      </motion.div>
    </section>
  )
}
