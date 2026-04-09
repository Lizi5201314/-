/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
    },
    extend: {
      fontFamily: {
        pixel: ['"Press Start 2P"', '"ZCOOL KuaiLe"', 'cursive'],
        vt323: ['"VT323"', '"ZCOOL KuaiLe"', 'monospace'],
        pixelCn: ['"ZCOOL KuaiLe"', 'cursive'],
      },
      colors: {
        pixel: {
          bg: '#000000',
          primary: '#00ff00', // Classic Matrix/Terminal Green
          secondary: '#ff00ff', // Retro Magenta
          accent: '#ffff00', // Retro Yellow
          border: '#333333',
        }
      },
      boxShadow: {
        'pixel': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
        'pixel-hover': '6px 6px 0px 0px rgba(0, 0, 0, 1)',
        'pixel-green': '4px 4px 0px 0px #00ff00',
      }
    },
  },
  plugins: [],
};
