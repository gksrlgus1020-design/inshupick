import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const alt = '인슈픽 | 연금·상속 보험 무료 상담'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          background: '#130D09',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          justifyContent: 'center',
          padding: '80px 100px',
        }}
      >
        {/* 로고 */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 40 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: '#C2410C',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
            }}
          >
            🐾
          </div>
          <span style={{ fontSize: 36, fontWeight: 900, color: '#ffffff', letterSpacing: '-1px' }}>
            인슈픽
          </span>
        </div>

        {/* 메인 카피 */}
        <div
          style={{
            fontSize: 68,
            fontWeight: 900,
            color: '#ffffff',
            lineHeight: 1.2,
            letterSpacing: '-2px',
            marginBottom: 28,
          }}
        >
          연금 · 상속<br />
          <span style={{ color: '#C2410C' }}>무료</span>로 알아보세요
        </div>

        {/* 서브 카피 */}
        <div
          style={{
            fontSize: 30,
            color: 'rgba(255,255,255,0.55)',
            letterSpacing: '-0.5px',
          }}
        >
          특정 보험사 소속 아님 · 가입 강요 없음 · 무료 상담
        </div>

        {/* URL 뱃지 */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            right: 100,
            background: 'rgba(255,255,255,0.08)',
            border: '1px solid rgba(255,255,255,0.15)',
            borderRadius: 100,
            padding: '10px 24px',
            fontSize: 22,
            color: 'rgba(255,255,255,0.45)',
            letterSpacing: 0,
          }}
        >
          www.inshupick.kr
        </div>
      </div>
    ),
    { ...size }
  )
}
