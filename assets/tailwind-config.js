/*
 * Configuração única do Tailwind (CDN) para todas as páginas do Motionflix.
 * Carregue logo depois de https://cdn.tailwindcss.com:
 *   <script src="assets/tailwind-config.js"></script>      (páginas na raiz)
 *   <script src="../assets/tailwind-config.js"></script>   (insights/ e estilos/)
 * Cores e fontes espelham os tokens --mf-* de assets/site-theme.css.
 */
tailwind.config = {
  darkMode: 'class',
  theme: {
    screens: {
      xs: '420px',
      sm: '640px',
      md: '768px',
      lg: '1024px',
      xl: '1280px',
      '2xl': '1536px'
    },
    extend: {
      colors: {
        brand: {
          red: '#E50914',
          hoverRed: '#B20710',
          dark: '#0B0C10',
          card: '#14161F',
          cardHover: '#1B1E2B',
          border: '#272A38',
          accent: '#6366F1',
          neon: '#00F2FE'
        }
      },
      fontFamily: {
        sans: ['Geist', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Archivo', 'Geist', 'ui-sans-serif', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        mono: ['"Geist Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      }
    }
  }
};
