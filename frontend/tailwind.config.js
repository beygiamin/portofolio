/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: 'var(--canvas)',
        surface: 'var(--surface)',
        raised: 'var(--raised)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        blue: '#3b82f6',
        yellow: '#facc15',
      },
      fontFamily: {
        display: ['"Press Start 2P"', 'monospace'],
        pixel: ['"Silkscreen"', 'monospace'],
        sans: ['"Space Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
        note: ['"Caveat"', 'cursive'],
      },
      boxShadow: {
        hard: '4px 4px 0 #000',
        'hard-blue': '4px 4px 0 #3b82f6',
      },
    },
  },
  plugins: [],
}
