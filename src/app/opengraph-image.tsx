import { ImageResponse } from 'next/og'

export const alt = 'Spectrum Trading: Protect Your Paint. Keep the Gloss.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          background: '#0a0b0d',
          color: '#f4f6f8',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: 1 }}>SPECTRUM</span>
          <span style={{ fontSize: 20, fontWeight: 700, letterSpacing: 14, color: '#5ea8ff', marginTop: 6 }}>
            TRADING
          </span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, textTransform: 'uppercase' }}>
            Protect your paint.
          </span>
          <span style={{ fontSize: 88, fontWeight: 800, lineHeight: 0.95, textTransform: 'uppercase' }}>
            Keep the gloss.
          </span>
          <span style={{ marginTop: 32, fontSize: 30, color: '#a3acb8' }}>
            3M™ Gloss Collection paint protection film, supplied by an authorized dealer
          </span>
        </div>
        <div style={{ display: 'flex', height: 8, width: 160, background: '#0065d6' }} />
      </div>
    ),
    size,
  )
}
