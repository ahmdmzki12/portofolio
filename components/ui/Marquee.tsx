'use client'

import React from 'react'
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

const items = [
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

export default function Marquee() {
  const renderList = () => (
    <div className="flex items-center gap-10 shrink-0 pr-10">
      {items.map((item, index) => {
        const IconComponent = item.icon
        return (
          <span key={index} className="flex items-center gap-2 shrink-0">
            <IconComponent
              size={14}
              color={item.color || 'currentColor'}
              className={!item.color ? 'text-ink-3' : ''}
            />
            <span className="font-sans font-normal text-[11px] text-ink-3 whitespace-nowrap">
              {item.name}
            </span>
          </span>
        )
      })}
    </div>
  )

  return (
    <div className="w-full h-10 border-y border-border bg-bg overflow-hidden flex items-center">
      <div className="w-[200%] flex flex-row animate-marquee-loop">
        {renderList()}
        {renderList()}
      </div>
    </div>
  )
}
