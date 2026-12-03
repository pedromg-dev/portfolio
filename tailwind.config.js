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
        'serif': ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        'sans': ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        'mono': ['"SFMono-Regular"', '"SF Mono"', '"IBM Plex Mono"', 'ui-monospace', 'Menlo', 'monospace'],
        'poppins': ['"Inter"', 'system-ui', 'sans-serif'],
        'kode-mono': ['"SFMono-Regular"', '"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        surface: {
          DEFAULT: '#ffffff',
          elevated: '#f7f7f7',
          subtle: '#efefef',
          dark: '#000000',
          'dark-elevated': '#141414',
          'dark-subtle': '#1f1f1f',
        },
        ink: {
          DEFAULT: '#000000',
          muted: 'rgba(0, 0, 0, 0.6)',
          subtle: 'rgba(0, 0, 0, 0.4)',
          dark: '#ffffff',
          'dark-muted': 'rgba(255, 255, 255, 0.6)',
        },
        border: {
          DEFAULT: 'rgba(0, 0, 0, 0.08)',
          strong: 'rgba(0, 0, 0, 0.2)',
          dark: 'rgba(255, 255, 255, 0.14)',
          'dark-strong': 'rgba(255, 255, 255, 0.26)',
        },
        accent: {
          DEFAULT: '#001feb',
          hover: '#0017b8',
          dark: '#009dff',
          'dark-hover': '#33b1ff',
          secondary: '#001feb',
          'secondary-dark': '#009dff',
        }
      }
    }
  },
  plugins: [
    require('flowbite/plugin')
  ],
}
