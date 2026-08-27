/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 主色：深绿/墨绿
        brand: {
          50: '#f0f7f2',
          100: '#dcebdf',
          200: '#bbd6c2',
          300: '#8fb898',
          400: '#5d9168',
          500: '#3f7350',
          600: '#2f5b3d', // 主深绿
          700: '#274832',
          800: '#1f3a29',
          900: '#16291d',
        },
        // 背景：米白/浅灰绿
        sand: {
          50: '#fbfaf6',
          100: '#f6f4ec',
          200: '#ece8da',
        },
        // 状态色
        ok: '#2f8a4f',
        warn: '#d98c2a',
        risk: '#d23b3b',
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(16,40,24,0.04), 0 8px 24px -12px rgba(16,40,24,0.10)',
      },
    },
  },
  plugins: [],
}
