/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: [
    "./src/**/*.{html,ts}",
    "./node_modules/flowbite/**/*.js"
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        'serif': ['"Space Grotesk"', 'system-ui', '-apple-system', 'sans-serif'],
        'sans': ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        'mono': ['ui-monospace', '"SFMono-Regular"', 'Menlo', 'monospace'],
        'poppins': ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        'kode-mono': ['ui-monospace', '"SFMono-Regular"', 'Menlo', 'monospace'],
      },
      colors: {
        surface: {
          DEFAULT: '#f5f7fb',
          elevated: '#ffffff',
          subtle: '#eaf0f8',
          dark: '#070a12',
          'dark-elevated': '#0e1526',
          'dark-subtle': '#162038',
        },
        ink: {
          DEFAULT: '#0b1222',
          muted: 'rgba(11, 18, 34, 0.68)',
          subtle: 'rgba(11, 18, 34, 0.48)',
          dark: '#f4f7fc',
          'dark-muted': 'rgba(244, 247, 252, 0.70)',
        },
        border: {
          DEFAULT: 'rgba(11, 18, 34, 0.10)',
          strong: 'rgba(11, 18, 34, 0.22)',
          dark: 'rgba(244, 247, 252, 0.12)',
          'dark-strong': 'rgba(244, 247, 252, 0.24)',
        },
        accent: {
          DEFAULT: '#1d4ed8',
          hover: '#1e40af',
          dark: '#38bdf8',
          'dark-hover': '#7dd3fc',
          secondary: '#2563eb',
          'secondary-dark': '#38bdf8',
        }
      }
    }
  },
  plugins: [
    require('flowbite/plugin')
  ],
}
