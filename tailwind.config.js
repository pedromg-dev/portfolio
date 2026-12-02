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
        'serif': ['"Instrument Serif"', 'Georgia', 'Times New Roman', 'serif'],
        'sans': ['"Manrope"', 'Helvetica Neue', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'mono': ['"IBM Plex Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
        'poppins': ['"Manrope"', 'Helvetica Neue', 'sans-serif'],
        'kode-mono': ['"IBM Plex Mono"', 'monospace'],
      },
      colors: {
        surface: {
          DEFAULT: 'oklch(0.962 0.010 82 / <alpha-value>)',
          elevated: 'oklch(0.942 0.012 80 / <alpha-value>)',
          subtle: 'oklch(0.915 0.014 78 / <alpha-value>)',
          dark: 'oklch(0.145 0.008 65 / <alpha-value>)',
          'dark-elevated': 'oklch(0.185 0.009 65 / <alpha-value>)',
          'dark-subtle': 'oklch(0.24 0.011 65 / <alpha-value>)',
        },
        ink: {
          DEFAULT: 'oklch(0.165 0.010 70 / <alpha-value>)',
          muted: 'oklch(0.42 0.012 70 / <alpha-value>)',
          subtle: 'oklch(0.52 0.012 70 / <alpha-value>)',
          dark: 'oklch(0.955 0.009 80 / <alpha-value>)',
          'dark-muted': 'oklch(0.68 0.012 78 / <alpha-value>)',
        },
        border: {
          DEFAULT: 'oklch(0.84 0.012 78 / <alpha-value>)',
          strong: 'oklch(0.70 0.014 76 / <alpha-value>)',
          dark: 'oklch(0.27 0.010 68 / <alpha-value>)',
          'dark-strong': 'oklch(0.38 0.012 68 / <alpha-value>)',
        },
        accent: {
          DEFAULT: 'oklch(0.54 0.19 29 / <alpha-value>)',
          hover: 'oklch(0.46 0.19 29 / <alpha-value>)',
          dark: 'oklch(0.68 0.18 32 / <alpha-value>)',
          'dark-hover': 'oklch(0.75 0.18 32 / <alpha-value>)',
          secondary: 'oklch(0.46 0.10 230 / <alpha-value>)',
          'secondary-dark': 'oklch(0.72 0.11 230 / <alpha-value>)',
        }
      }
    }
  },
  plugins: [
    require('flowbite/plugin')
  ],
}
