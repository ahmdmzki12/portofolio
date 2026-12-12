import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Ahmad Muzaki — Web Developer'
export const size = {
  width: 1200,
  height: 630,
}
export const contentType = 'image/png'

export default async function Image() {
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
        {/* Top: Status Pill */}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <span
            style={{
              padding: '8px 20px',
              borderRadius: '99px',
              border: '1.5px solid #1A1814',
              fontSize: '18px',
              fontWeight: '600',
              fontStyle: 'italic',
              fontFamily: 'Georgia, serif',
              color: '#8B5CF6',
            }}
          >
            Web Developer &middot; Founder STUBIA.ID
          </span>
        </div>

        {/* Middle: Headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <h1
            style={{
              fontSize: '64px',
              lineHeight: '1.1',
              fontWeight: 'normal',
              fontFamily: 'Georgia, serif',
              color: '#1A1814',
              margin: '0',
            }}
          >
            I build things that feel <span style={{ fontStyle: 'italic', color: '#10B981' }}>human.</span>
          </h1>
          <p
            style={{
              fontSize: '24px',
              color: '#6B6760',
              lineHeight: '1.5',
              margin: '0',
              maxWidth: '900px',
            }}
          >
            Ahmad Muzaki — Full-stack developer crafting modern digital experiences with React.js, Next.js, and clean code.
          </p>
        </div>

        {/* Bottom: Branding Footer */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid #E0DDD8',
            paddingTop: '30px',
          }}
        >
          <span style={{ fontSize: '20px', color: '#6B6760' }}>
            Portfolio &middot; Engineering &middot; Blog
          </span>
          <span
            style={{
              fontSize: '28px',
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
