import { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts } from '@/lib/data/blog'
import ContentRenderer from '@/components/blog/ContentRenderer'

interface BlogPostPageProps {
  params: {
    slug: string
  }
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  const ogUrl = `https://ahmdmzki.my.id/blog/${post.slug}`

  return {
    title: `${post.title} | Ahmad Muzaki`,
    description: post.description,
    keywords: post.tags,
    authors: [{ name: 'Ahmad Muzaki', url: 'https://ahmdmzki.my.id' }],
    openGraph: {
      title: post.title,
      description: post.description,
      url: ogUrl,
      type: 'article',
      publishedTime: post.publishedAt,
      modifiedTime: post.publishedAt,
      section: post.category,
      tags: post.tags,
      authors: ['Ahmad Muzaki'],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.description,
      creator: '@ahmdmzki',
    },
    alternates: {
      canonical: ogUrl,
    },
  }
}

export default function BlogPostPage({ params }: BlogPostPageProps) {
  const post = blogPosts.find((p) => p.slug === params.slug)
  if (!post) notFound()

  // Find related posts (same category, excluding current post, limit to 2)
  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.slug !== post.slug)
    .slice(0, 2)

  // Find previous & next posts in chronological order
  const sortedPosts = [...blogPosts].sort(
    (a, b) => new Date(a.publishedAt).getTime() - new Date(b.publishedAt).getTime()
  )
  const currentIndex = sortedPosts.findIndex((p) => p.slug === post.slug)
  const prevPost = currentIndex > 0 ? sortedPosts[currentIndex - 1] : null
  const nextPost =
    currentIndex < sortedPosts.length - 1 ? sortedPosts[currentIndex + 1] : null

  const postUrl = `https://ahmdmzki.my.id/blog/${post.slug}`

  // Schema.org Structured Data: BlogPosting + BreadcrumbList
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${postUrl}#article`,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': postUrl,
        },
        headline: post.title,
        description: post.description,
        datePublished: post.publishedAt,
        dateModified: post.publishedAt,
        inLanguage: 'id-ID',
        articleSection: post.category,
        keywords: post.tags.join(', '),
        timeRequired: `PT${post.readingTime}M`,
        image: `https://ahmdmzki.my.id/blog/${post.slug}/opengraph-image`,
        author: {
          '@type': 'Person',
          name: 'Ahmad Muzaki',
          url: 'https://ahmdmzki.my.id',
        },
        publisher: {
          '@type': 'Person',
          name: 'Ahmad Muzaki',
          url: 'https://ahmdmzki.my.id',
        },
        url: postUrl,
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${postUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://ahmdmzki.my.id',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Blog',
            item: 'https://ahmdmzki.my.id/blog',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: post.title,
            item: postUrl,
          },
        ],
      },
    ],
  }

  return (
    <main className="min-h-screen bg-bg pt-28 pb-20">
      {/* JSON-LD Schemas */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="max-w-[680px] mx-auto px-6 md:px-4">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 font-sans font-medium text-[11px] uppercase tracking-[0.06em] text-ink-2 hover:text-ink transition-colors duration-200 no-underline mb-8"
        >
          &larr; Back to Blog
        </Link>

        {/* Header */}
        <header className="flex flex-col gap-4">
          <span className="inline-block px-3 py-1 rounded-full border border-border text-ink-2 font-sans font-medium text-[10px] uppercase tracking-[0.08em] w-fit">
            {post.category}
          </span>
          <h1 className="font-serif text-[32px] sm:text-[44px] leading-[1.1] text-ink font-normal tracking-[-0.02em]">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-sans font-light text-[11px] uppercase tracking-[0.06em] text-ink-3">
            <span>{post.publishedAt}</span>
            <span>&middot;</span>
            <span>{post.readingTime} min read</span>
          </div>
        </header>

        {/* Divider */}
        <div className="w-full h-[0.5px] bg-border my-6" />

        {/* Content Section */}
        <ContentRenderer content={post.content} />

        {/* Divider */}
        <div className="w-full h-[0.5px] bg-border my-10" />

        {/* Post Footer / Author Bio */}
        <footer className="flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 p-6 rounded-[12px] bg-bg-2/30 border border-border/60">
            <div className="flex flex-col gap-2">
              <span className="font-sans font-medium text-[11px] uppercase tracking-[0.06em] text-ink-2">
                Written by Ahmad Muzaki
              </span>
              <p className="font-sans font-light text-[13px] leading-[1.6] text-ink-2 max-w-sm">
                Full-stack developer and the founder of{' '}
                <a
                  href="https://stubia.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent-dark hover:underline"
                >
                  STUBIA.ID
                </a>
                . Crafting digital products from the ground up.
              </p>
            </div>
            <Link
              href="/#about"
              className="font-sans font-medium text-[11px] uppercase tracking-[0.08em] border border-ink text-ink hover:bg-ink hover:text-bg px-4 py-2 rounded-full transition-colors duration-300 text-center w-fit"
            >
              About Me
            </Link>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full border border-border text-ink-2 font-sans font-normal text-[11px] tracking-[0.02em]"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="flex flex-col gap-4 mt-6">
              <h3 className="font-serif text-[18px] font-normal text-ink">
                Related Articles
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((rel) => (
                  <Link
                    href={`/blog/${rel.slug}`}
                    key={rel.slug}
                    className="flex flex-col justify-between p-5 rounded-[8px] border border-border/80 hover:border-ink/20 hover:shadow-[0_4px_12px_rgba(0,0,0,0.01)] transition-all duration-300 group no-underline min-h-[140px]"
                  >
                    <div>
                      <span className="font-sans font-medium text-[9px] uppercase tracking-[0.06em] text-ink-3">
                        {rel.category}
                      </span>
                      <h4 className="font-serif text-[15px] leading-[1.3] text-ink font-normal mt-2 group-hover:text-accent-dark transition-colors duration-200">
                        {rel.title}
                      </h4>
                    </div>
                    <span className="font-sans font-light text-[10px] text-ink-3 mt-4">
                      {rel.publishedAt}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          {/* Prev/Next Navigation */}
          <div className="flex items-center justify-between gap-6 border-t border-border pt-8 mt-4">
            {prevPost ? (
              <Link
                href={`/blog/${prevPost.slug}`}
                className="flex flex-col gap-1 max-w-[45%] group no-underline text-left"
              >
                <span className="font-sans font-medium text-[9px] uppercase tracking-[0.08em] text-ink-3">
                  &larr; Previous
                </span>
                <span className="font-serif text-[13px] leading-[1.3] text-ink-2 group-hover:text-accent-dark transition-colors duration-200 line-clamp-2">
                  {prevPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}

            {nextPost ? (
              <Link
                href={`/blog/${nextPost.slug}`}
                className="flex flex-col gap-1 max-w-[45%] group no-underline text-right items-end"
              >
                <span className="font-sans font-medium text-[9px] uppercase tracking-[0.08em] text-ink-3">
                  Next &rarr;
                </span>
                <span className="font-serif text-[13px] leading-[1.3] text-ink-2 group-hover:text-accent-dark transition-colors duration-200 line-clamp-2">
                  {nextPost.title}
                </span>
              </Link>
            ) : (
              <div />
            )}
          </div>
        </footer>
      </div>
    </main>
  )
}
