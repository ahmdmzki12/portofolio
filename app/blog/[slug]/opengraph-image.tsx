import { ImageResponse } from 'next/og'
import { blogPosts } from '@/lib/data/blog'

export const runtime = 'edge'
export const alt = 'Ahmad Muzaki — Blog'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image({ params }: { params: { slug: string } }) {
  const post = blogPosts.find((p) => p.slug === params.slug)

  if (!post) {
    return new Response('Not Found', { status: 404 })
  }

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#F7F5F2',
          padding: '80px',
          color: '#1A1814',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Top: Category Pill */}
        <div style={{ display: 'flex' }}>
          <span
            style={{
              padding: '6px 18px',
              borderRadius: '99px',
              border: '1.5px solid #1A1814',
              fontSize: '18px',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.08em',
              color: '#6B6760',
            }}
          >
            {post.category}
          </span>
        </div>

        {/* Middle: Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h1
            style={{
              fontSize: '56px',
              lineHeight: '1.15',
              fontWeight: 'normal',
              fontFamily: 'Georgia, serif',
              color: '#1A1814',
              margin: '0',
            }}
          >
            {post.title}
          </h1>
          <p
            style={{
              fontSize: '22px',
              color: '#6B6760',
              lineHeight: '1.5',
              margin: '0',
              maxWidth: '900px',
            }}
          >
            {post.description}
          </p>
        </div>

        {/* Bottom: Branding */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #E0DDD8',
            paddingTop: '30px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '18px', color: '#B0ADA8' }}>
              {post.publishedAt}
            </span>
            <span style={{ fontSize: '18px', color: '#B0ADA8' }}>&middot;</span>
            <span style={{ fontSize: '18px', color: '#B0ADA8' }}>
              {post.readingTime} min read
            </span>
          </div>
          <span
            style={{
              fontSize: '24px',
              fontWeight: 'bold',
              fontFamily: 'Georgia, serif',
              color: '#8B5CF6',
            }}
          >
            ahmdmzki.my.id
          </span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  )
}
