import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = 'Techno Vikings — Forge · Ship · Rank'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: '#0A0A0B',
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          fontFamily: 'sans-serif',
        }}
      >
        {/* Green glow */}
        <div
          style={{
            position: 'absolute',
            top: '-100px',
            right: '-100px',
            width: '500px',
            height: '500px',
            borderRadius: '50%',
            background: 'rgba(124,255,178,0.12)',
            filter: 'blur(80px)',
          }}
        />

        {/* Rune mark */}
        <div
          style={{
            fontSize: '48px',
            color: '#7CFFB2',
            marginBottom: '16px',
            textShadow: '0 0 40px rgba(124,255,178,0.6)',
          }}
        >
          ᛉ
        </div>

        {/* Wordmark */}
        <div
          style={{
            fontSize: '52px',
            fontWeight: '600',
            color: '#FFFFFF',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginBottom: '12px',
          }}
        >
          TECHNO VIKINGS
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: '18px',
            color: '#7CFFB2',
            letterSpacing: '0.22em',
            textTransform: 'uppercase',
            fontFamily: 'monospace',
          }}
        >
          FORGE · SHIP · RANK
        </div>
      </div>
    ),
    { ...size },
  )
}
