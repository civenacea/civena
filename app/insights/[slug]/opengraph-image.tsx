import { ImageResponse } from 'next/og'
import { getArticle } from '@/lib/content/articles'

export const alt = 'CIVENA ENERGY Insight'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function ArticleOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const article = getArticle(slug)

  const title = article?.title ?? 'CIVENA ENERGY Insights'
  const category = article?.category ?? 'Insights & Analysis'
  const titleSize = title.length > 88 ? 44 : title.length > 58 ? 52 : 62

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
            bottom: 0,
            width: 8,
            background: '#C6A46A',
          }}
        />

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: 34, fontWeight: 800, letterSpacing: -1, lineHeight: 1 }}>CIVENA</span>
            <span style={{ fontSize: 13, fontWeight: 600, letterSpacing: 8, color: '#C6A46A', marginTop: 7 }}>
              ENERGY
            </span>
          </div>
          <span
            style={{
              fontSize: 17,
              letterSpacing: 4,
              color: '#C6A46A',
              border: '1px solid rgba(198,164,106,0.5)',
              padding: '10px 18px',
            }}
          >
            {category.toUpperCase()}
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: 1030 }}>
          <span style={{ fontSize: 15, letterSpacing: 5, color: '#C6A46A', fontWeight: 600 }}>INSIGHTS & ANALYSIS</span>
          <span
            style={{
              fontSize: titleSize,
              fontWeight: 800,
              letterSpacing: -1.6,
              lineHeight: 1.12,
              marginTop: 18,
            }}
          >
            {title}
          </span>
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
          <span>www.civena.ir/insights</span>
          <span style={{ color: '#C6A46A' }}>Energy Beyond Boundaries.</span>
        </div>
      </div>
    ),
    size,
  )
}
