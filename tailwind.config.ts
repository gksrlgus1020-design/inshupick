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
