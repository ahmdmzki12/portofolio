'use client'

import { projects } from '@/lib/data/projects'
import WorkCard from '@/components/ui/WorkCard'

export default function Work() {
  const p1 = projects.find((p) => p.id === 1)
  const p2 = projects.find((p) => p.id === 2)
  const p3 = projects.find((p) => p.id === 3)
  const p4 = projects.find((p) => p.id === 4)

  return (
    <section id="work" className="py-24 px-5 md:px-8 max-w-[1280px] mx-auto bg-bg">
      {/* Section Header */}
      <div className="mb-12">
        <span className="font-sans font-medium text-[10px] text-ink-3 uppercase tracking-[0.1em] block">
          Selected projects
        </span>
      </div>

      {/* Card Layout Pattern */}
      <div className="flex flex-col gap-4">
        {/* Row 1: Stubia - Full Width */}
        {p1 && (
          <WorkCard
            project={p1}
            height="h-[320px] md:h-[480px]"
            data-cursor="card"
          />
        )}

        {/* Row 2: Vizo AI & WebSentinel ID - Side by Side (Stacked on Mobile) */}
        <div className="flex flex-col md:flex-row gap-4 w-full">
          <div className="md:flex-[58] w-full">
            {p2 && (
              <WorkCard
                project={p2}
                height="h-[320px] md:h-[360px]"
                data-cursor="card"
              />
            )}
          </div>
          <div className="md:flex-[42] w-full">
            {p3 && (
              <WorkCard
                project={p3}
                height="h-[320px] md:h-[360px]"
                data-cursor="card"
              />
            )}
          </div>
        </div>

        {/* Row 3: Coolspace - Full Width */}
        {p4 && (
          <WorkCard
            project={p4}
            height="h-[320px] md:h-[480px]"
            data-cursor="card"
          />
        )}
      </div>
    </section>
  )
}
