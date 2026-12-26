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
          dark: '#09090b',
          'dark-elevated': '#111113',
          'dark-subtle': '#18181b',
        },
        ink: {
          DEFAULT: '#0b1222',
          muted: 'rgba(11, 18, 34, 0.68)',
          subtle: 'rgba(11, 18, 34, 0.48)',
          dark: '#f5f5f4',
          'dark-muted': 'rgba(212, 212, 216, 0.72)',
        },
        border: {
          DEFAULT: 'rgba(11, 18, 34, 0.10)',
          strong: 'rgba(11, 18, 34, 0.22)',
          dark: 'rgba(255, 255, 255, 0.09)',
          'dark-strong': 'rgba(255, 255, 255, 0.19)',
        },
        accent: {
          DEFAULT: '#1d4ed8',
          hover: '#1e40af',
          dark: '#d4a97d',
          'dark-hover': '#e6c49f',
          secondary: '#2563eb',
          'secondary-dark': '#d4a97d',
        }
      }
    }
  },
  plugins: [
    require('flowbite/plugin')
  ],
}
