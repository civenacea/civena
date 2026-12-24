import { ImageResponse } from 'next/og'

export const alt = 'CIVENA ENERGY — Energy Beyond Boundaries'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#071827',
          color: '#F7F8F8',
          padding: '58px 72px 54px',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: 'linear-gradient(90deg, #071827, #C6A46A, #071827)',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 38, fontWeight: 800, letterSpacing: -1, lineHeight: 1 }}>CIVENA</span>
            <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: 9, color: '#C6A46A', marginTop: 8 }}>
              ENERGY
            </span>
          </div>
          <span style={{ fontSize: 16, letterSpacing: 4, color: 'rgba(247,248,248,0.55)' }}>WWW.CIVENA.IR</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ fontSize: 16, letterSpacing: 5, color: '#C6A46A', fontWeight: 600 }}>
            PERSIAN GULF PERSPECTIVE · GLOBAL ENERGY VISION
          </span>
          <div style={{ display: 'flex', flexDirection: 'column', marginTop: 18 }}>
            <span style={{ fontSize: 98, fontWeight: 800, letterSpacing: -3.5, lineHeight: 0.98 }}>ENERGY</span>
            <span style={{ fontSize: 98, fontWeight: 800, letterSpacing: -3.5, lineHeight: 0.98, color: '#C6A46A' }}>
              BEYOND
            </span>
            <span style={{ fontSize: 98, fontWeight: 800, letterSpacing: -3.5, lineHeight: 0.98 }}>BOUNDARIES.</span>
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderTop: '1px solid rgba(247,248,248,0.18)',
            paddingTop: 20,
            fontSize: 18,
            color: 'rgba(247,248,248,0.65)',
          }}
        >
          <span>Oil & Gas · Refining · Markets · Infrastructure · Intelligence</span>
          <span style={{ color: '#C6A46A' }}>Research-led. Independent.</span>
        </div>
      </div>
    ),
    size,
  )
}
