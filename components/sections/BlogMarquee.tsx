'use client'

import React from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { blogPosts } from '@/lib/data/blog'

const categoryColors = {
  UTBK: 'border-[#EDE0FA] text-[#8B5CF6] bg-[#EDE0FA]/10',
  CPNS: 'border-[#DAEEDE] text-[#10B981] bg-[#DAEEDE]/10',
  'Ujian Mandiri': 'border-[#FAE8D8] text-[#F59E0B] bg-[#FAE8D8]/10',
  Dev: 'border-[#E0E8F4] text-[#8B5CF6] bg-[#E0E8F4]/10',
}

export default function BlogMarquee() {
  // Sort posts by date, grab the latest 6 for display
  const latestPosts = [...blogPosts]
    .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
    .slice(0, 6)

  const renderCardList = () => (
    <div className="flex items-center gap-6 shrink-0 pr-6">
      {latestPosts.map((post) => (
        <Link
          key={post.slug}
          href={`/blog/${post.slug}`}
          className="w-[280px] sm:w-[320px] h-[180px] shrink-0 p-5 rounded-[12px] border border-border/80 bg-bg-2/30 hover:border-ink/20 hover:bg-bg-2/50 transition-all duration-300 flex flex-col justify-between group no-underline text-left cursor-pointer"
        >
          <div>
            {/* Category Pill */}
            <span
              className={`inline-block px-2.5 py-0.5 rounded-full border text-[9px] font-sans font-medium uppercase tracking-[0.06em] ${
                categoryColors[post.category] || categoryColors.Dev
              }`}
            >
              {post.category}
            </span>

            {/* Title */}
            <h4 className="font-serif text-[15px] sm:text-[16px] leading-[1.35] text-ink font-normal mt-3 group-hover:text-accent-dark transition-colors duration-200 line-clamp-3">
              {post.title}
            </h4>
          </div>

          {/* Card footer */}
          <div className="flex items-center justify-between border-t border-border/40 pt-3 text-[10px] font-sans font-light text-ink-3 uppercase tracking-[0.04em]">
            <span>{post.publishedAt}</span>
            <span>{post.readingTime} min read</span>
          </div>
        </Link>
      ))}
    </div>
  )

  return (
    <section className="bg-bg py-20 border-b border-border flex flex-col gap-10 overflow-hidden">
      {/* Title block */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 w-full">
        <span className="font-sans font-medium text-[10px] text-ink-3 uppercase tracking-[0.1em] mb-4 block">
          Latest Insights
        </span>
        <h2 className="font-serif text-[32px] md:text-[40px] leading-[1.15] tracking-[-0.02em] text-ink font-normal">
          Artikel & Panduan <em className="italic text-accent-dark">Belajar Terbaru.</em>
        </h2>
      </div>

      {/* Marquee container */}
      <div className="relative w-full overflow-hidden flex items-center select-none py-2">
        {/* Soft shadow gradients on edges for premium feel */}
        <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-bg to-bg/0 z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-bg to-bg/0 z-10 pointer-events-none" />

        {/* Scrolling track */}
        <div
          className="flex flex-row"
          style={{
            animation: 'marquee 35s linear infinite',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.animationPlayState = 'paused'
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.animationPlayState = 'running'
          }}
        >
          {renderCardList()}
          {renderCardList()}
        </div>
      </div>

      {/* CTA Button */}
      <div className="max-w-[1280px] mx-auto px-6 md:px-8 w-full flex justify-start">
        <Link
          href="/blog"
          className="border-[1.5px] border-ink rounded-full px-[22px] py-[10px] font-sans font-medium text-[12px] tracking-[0.04em] bg-transparent text-ink hover:bg-ink hover:text-bg transition-colors duration-300 w-fit no-underline"
        >
          Read all articles &rarr;
        </Link>
      </div>
    </section>
  )
}
