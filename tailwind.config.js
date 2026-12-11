/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#FDFBF7',
        surface: '#FFFFFF',
        ink: '#1A1A2E',
        muted: '#5A6378',
        primary: '#1B2663',
        accent: '#E88A00',
        success: '#1B7F4C',
        danger: '#B72D2D',
        info: '#1F8FD1',
        line: '#E5DFD3',
        highlight: '#FFF4DC'
      },
      fontFamily: {
        display: ['Lora', 'Georgia', 'serif'],
        body: [
          'Hind',
          'Noto Sans Devanagari',
          'Noto Sans Bengali',
          'Noto Sans Tamil',
          'Noto Sans Telugu',
          'Noto Sans Gujarati',
          'system-ui',
          'sans-serif'
        ]
      },
      borderRadius: { card: '14px', btn: '10px' },
      maxWidth: { content: '1100px' }
    }
  },
  plugins: []
}
