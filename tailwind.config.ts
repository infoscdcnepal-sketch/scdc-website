import type { Config } from 'tailwindcss';

/**
 * SCDC design system.
 * One ink, one accent, three grounds, one radius family (4 / 6 / 8),
 * hairlines instead of shadows. Keep additions inside these tokens.
 */
const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: '#1B4F72',
          dark: '#143C57',
          deep: '#0E2A3E',
        },
        // The single accent. `teal` is kept as an alias so older class names
        // resolve to the same colour instead of a second green.
        accent: {
          DEFAULT: '#157E58',
          hover: '#0F6646',
        },
        teal: {
          DEFAULT: '#157E58',
          light: '#EEF3F1',
        },
        surface: '#F5F6F7',
        line: '#D9DEE3',
        ink: {
          DEFAULT: '#16212B',
          muted: '#51606E',
        },
      },
      fontFamily: {
        heading: ['var(--font-plex)', 'var(--font-plex-jp)', 'system-ui', 'sans-serif'],
        body: ['var(--font-plex)', 'var(--font-plex-jp)', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '7xl': '80rem',
      },
      borderRadius: {
        DEFAULT: '4px',
        md: '6px',
        lg: '8px',
      },
    },
  },
  plugins: [],
};

export default config;
