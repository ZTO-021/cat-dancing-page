import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// GitHub Pages는 https://<user>.github.io/<repo>/ 하위 경로에서 서빙되므로
// base를 저장소 이름으로 지정해야 asset 경로가 깨지지 않는다.
export default defineConfig({
  base: '/cat-dancing-page/',
  plugins: [react()],
})
