import { Metadata } from 'next'
import { blogPosts } from '@/lib/data/blog'
import BlogFilter from '@/components/ui/BlogFilter'

export const metadata: Metadata = {
  title: 'Blog — Platform Belajar UTBK, CPNS & Ujian Mandiri',
  description:
    'Panduan, rekomendasi platform, dan strategi belajar untuk UTBK/SNBT, SKD CPNS, dan Ujian Mandiri PTN. Ditulis oleh Ahmad Muzaki, founder STUBIA.ID.',
  keywords: [
    'blog UTBK',
    'panduan CPNS',
    'ujian mandiri PTN',
    'platform belajar SNBT',
    'tips SNBT 2026',
    'kalkulator SNBT',
    'STUBIA.ID',
    'Ahmad Muzaki blog',
  ],
  openGraph: {
    title: 'Blog & Panduan Belajar — Ahmad Muzaki',
    description:
      'Panduan belajar UTBK, CPNS, dan Ujian Mandiri PTN. Analisis fitur platform belajar dan strategi lolos ujian.',
    url: 'https://ahmdmzki.my.id/blog',
    type: 'website',
  },
  alternates: {
    canonical: 'https://ahmdmzki.my.id/blog',
  },
}

export default function BlogPage() {
  // Sort posts by date (newest first)
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  )

  const blogListJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Blog — Ahmad Muzaki',
    description:
      'Panduan, rekomendasi platform, dan strategi belajar untuk UTBK/SNBT, SKD CPNS, dan Ujian Mandiri PTN.',
    url: 'https://ahmdmzki.my.id/blog',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: sortedPosts.map((post, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `https://ahmdmzki.my.id/blog/${post.slug}`,
        name: post.title,
      })),
    },
  }

  return (
    <main className="min-h-screen bg-bg pt-24 pb-20">
      {/* JSON-LD Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogListJsonLd) }}
      />

      <div className="max-w-[1280px] mx-auto px-6 md:px-8 flex flex-col gap-10">
        {/* Header Section */}
        <div className="flex flex-col max-w-2xl">
          <span className="font-sans font-medium text-[10px] text-ink-3 uppercase tracking-[0.1em] mb-4">
            Blog
          </span>
          <h1 className="font-serif text-[36px] sm:text-[48px] md:text-[56px] leading-[1.05] text-ink font-normal tracking-[-0.02em]">
            Writing about <em className="italic text-accent-dark">what works.</em>
          </h1>
          <p className="font-sans font-light text-[14px] leading-[1.7] text-ink-2 mt-4">
            Panduan platform belajar, strategi ujian, dan catatan dari pengalaman membangun STUBIA.ID.
          </p>
        </div>

        {/* Filter & Listing (Client-side interactive) */}
        <BlogFilter posts={sortedPosts} />
      </div>
    </main>
  )
}

