import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './content/**/*.{md,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#130D09',
          900: '#1A1A1A',
          700: '#404040',
          500: '#737373',
          400: '#A8A29E',
        },
        surface: {
          DEFAULT: '#FAF6F2',
          alt: '#F2EAE0',
          tint: '#FFF0E8',
        },
        border: '#E5D8CC',
        primary: {
          DEFAULT: '#C2410C',
          hover: '#9A3412',
          tint: '#FFF0E8',
          /**
           * 어두운 배경 위에서 쓰는 밝은 주황.
           * #C2410C 는 히어로의 짙은 갈색 배경에서 대비가 3.3:1 밖에 안 나와
           * 글자가 배경에 묻힙니다. 이 색은 7.5:1 입니다.
           * 흰 배경에서는 쓰지 마세요 (거기서는 대비가 모자랍니다).
           */
          light: '#FB923C',
        },
      },
      fontFamily: {
        sans: [
          'Pretendard Variable',
          'Apple SD Gothic Neo',
          '맑은 고딕',
          'Noto Sans KR',
          'sans-serif',
        ],
      },
      boxShadow: {
        card: '0 1px 3px rgba(0,0,0,0.05)',
        'mobile-bar': '0 -1px 3px rgba(0,0,0,0.06)',
      },
      maxWidth: {
        container: '1120px',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
}

export default config
