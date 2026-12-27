import {defineConfig} from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import P from './src/personalisation.js'
export default defineConfig({plugins:[react(),tailwind(),{name:'n',transformIndexHtml:h=>h.replaceAll('%NAME%',P.name).replaceAll('%AGE%',P.age)}]})
