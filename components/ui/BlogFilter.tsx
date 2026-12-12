'use client'

import { useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { BlogPost } from '@/lib/data/blog'

interface BlogFilterProps {
  posts: BlogPost[]
}

const categories = ['All', 'UTBK', 'CPNS', 'Ujian Mandiri'] as const
type CategoryFilter = (typeof categories)[number]

const categoryGradients: Record<'UTBK' | 'CPNS' | 'Ujian Mandiri' | 'Dev', string> = {
  UTBK: 'linear-gradient(135deg, #EDE0FA, #D4B8F0)',
  CPNS: 'linear-gradient(135deg, #DAEEDE, #B8E0BE)',
  'Ujian Mandiri': 'linear-gradient(135deg, #FAE8D8, #F0C4A0)',
  Dev: 'linear-gradient(135deg, #E0E8F4, #C4D0E8)',
}

export default function BlogFilter({ posts }: BlogFilterProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All')

  const filteredFeatured = posts.filter(
    (post) =>
      post.featured &&
      (activeCategory === 'All' || post.category === activeCategory)
  )

  const filteredList = posts.filter(
    (post) => activeCategory === 'All' || post.category === activeCategory
  )

  return (
    <div className="flex flex-col gap-12">
      {/* Category Filter Tabs */}
      <div className="flex flex-wrap gap-2 items-center">
        {categories.map((cat) => {
          const isActive = activeCategory === cat
          return (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 font-sans font-medium text-[12px] tracking-[0.04em] rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-ink text-bg border border-transparent'
                  : 'bg-transparent text-ink-2 border border-border hover:text-ink'
              }`}
            >
              {cat}
            </button>
          )
        })}
      </div>

      {/* Featured Posts Section */}
      {filteredFeatured.length > 0 && (
        <div className="flex flex-col gap-6">
          <h3 className="font-serif text-[20px] font-normal text-ink">
            Featured Articles
          </h3>
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredFeatured.map((post) => (
                <motion.div
                  layout
                  layoutId={`featured-${post.slug}`}
                  key={post.slug}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  whileHover={{ y: -6, scale: 1.02 }}
                  className="rounded-[12px] p-6 flex flex-col justify-between border border-border/20 shadow-[0_4px_20px_rgba(0,0,0,0.02)] cursor-pointer group min-h-[250px]"
                  style={{
                    background: categoryGradients[post.category],
                  }}
                >
                  <Link href={`/blog/${post.slug}`} className="flex flex-col justify-between h-full w-full no-underline">
                    <div>
                      {/* Category Pill */}
                      <span className="inline-block px-2.5 py-0.5 rounded-full border border-ink/40 text-ink font-sans font-medium text-[10px] uppercase tracking-[0.06em]">
                        {post.category}
                      </span>
                      {/* Title */}
                      <h4 className="font-serif text-[20px] leading-[1.25] text-ink font-normal mt-4 group-hover:text-accent-dark transition-colors duration-300">
                        {post.title}
                      </h4>
                      {/* Description */}
                      <p className="font-sans font-light text-[12px] leading-[1.6] text-ink-2 mt-2 line-clamp-2">
                        {post.description}
                      </p>
                    </div>
                    {/* Bottom Metadata */}
                    <div className="mt-6 flex items-center justify-between border-t border-ink/10 pt-4 text-ink-2 font-sans font-light text-[10px] tracking-[0.04em] uppercase">
                      <span>{post.publishedAt}</span>
                      <span>{post.readingTime} min read</span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      )}

      {/* All Posts List */}
      <div className="flex flex-col gap-6">
        <h3 className="font-serif text-[20px] font-normal text-ink">
          {activeCategory === 'All' ? 'All Articles' : `${activeCategory} Articles`}
        </h3>
        <motion.div layout className="flex flex-col">
          <AnimatePresence mode="popLayout">
            {filteredList.map((post) => (
              <motion.div
                layout
                layoutId={`row-${post.slug}`}
                key={post.slug}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="group border-bottom py-5 flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border hover:border-ink/20 transition-colors duration-300 cursor-pointer"
              >
                <Link href={`/blog/${post.slug}`} className="flex flex-col md:flex-row md:items-center justify-between w-full no-underline">
                  {/* Left content: Category + Title + Date */}
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-6">
                    <span className="inline-block px-2.5 py-0.5 rounded-full border border-border text-ink-2 font-sans font-medium text-[10px] uppercase tracking-[0.06em] text-center w-28 md:w-32 flex-shrink-0">
                      {post.category}
                    </span>
                    <div className="flex flex-col gap-1">
                      <h4 className="font-serif text-[18px] leading-[1.3] text-ink font-normal group-hover:text-accent-dark transition-colors duration-300">
                        {post.title}
                      </h4>
                      <span className="font-sans font-light text-[10px] text-ink-3 uppercase tracking-[0.04em]">
                        {post.publishedAt}
                      </span>
                    </div>
                  </div>

                  {/* Right content: Reading time + Arrow */}
                  <div className="flex items-center gap-4 self-end md:self-center font-sans font-light text-[12px] text-ink-2">
                    <span className="px-2.5 py-1 bg-bg rounded-full border border-border text-[10px] tracking-[0.04em] uppercase">
                      {post.readingTime} min read
                    </span>
                    <span className="text-[16px] transform group-hover:translate-x-1.5 transition-transform duration-300">
                      &rarr;
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  )
}
