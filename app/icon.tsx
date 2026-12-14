import { ImageResponse } from 'next/og'

export const runtime = 'edge'
export const size = { width: 32, height: 32 }
export const contentType = 'image/png'

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: 8,
          background: '#130D09',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width="22" height="22" viewBox="0 0 100 100" fill="#D97234">
          {/* 발바닥 메인 */}
          <ellipse cx="50" cy="68" rx="22" ry="18" />
          {/* 발가락 4개 */}
          <ellipse cx="25" cy="45" rx="10" ry="13" />
          <ellipse cx="40" cy="36" rx="10" ry="13" />
          <ellipse cx="60" cy="36" rx="10" ry="13" />
          <ellipse cx="75" cy="45" rx="10" ry="13" />
        </svg>
      </div>
    ),
    { ...size }
  )
}
