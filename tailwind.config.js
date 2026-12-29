/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Warm white & soft grey editorial palette — The AI Product Studio
        studio: {
          canvas: '#FAF9F7',
          surface: '#FFFFFF',
          muted: '#F2F1EC',
          subtle: '#ECEAE4',
          line: '#E2E0D8',
          lineStrong: '#CFCBC2',
        },
        ink: {
          950: '#111318',
          900: '#181B22',
          800: '#272B36',
          600: '#4E5566',
          500: '#646B7D',
          400: '#7D8496',
          300: '#A6ACBA',
        },
        // Primary signature accent: Electric Blue
        electric: {
          50: '#EFF4FF',
          100: '#DCE7FE',
          200: '#BFDBFE',
          400: '#60A5FA',
          500: '#3B82F6',
          600: '#2563EB',
          700: '#1D4ED8',
        },
        // Secondary subtle highlight: Lavender
        lavender: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      boxShadow: {
        studio: '0 1px 2px rgba(17, 19, 24, 0.04), 0 12px 32px -16px rgba(17, 19, 24, 0.08)',
        'studio-hover': '0 2px 6px rgba(17, 19, 24, 0.04), 0 24px 52px -20px rgba(37, 99, 235, 0.14)',
        'studio-card': '0 1px 3px rgba(17, 19, 24, 0.05), 0 20px 44px -24px rgba(17, 19, 24, 0.12)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        dashFlow: {
          '0%': { strokeDashoffset: '24' },
          '100%': { strokeDashoffset: '0' },
        },
      },
      animation: {
        marquee: 'marquee 34s linear infinite',
        'dash-flow': 'dashFlow 2.2s linear infinite',
      },
    },
  },
  plugins: [],
};
