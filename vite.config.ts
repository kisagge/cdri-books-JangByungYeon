import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { loadEnv } from 'vite'
import { defineConfig } from 'vitest/config'

export default defineConfig(({ mode }) => {
  // 접두사를 직접 지정해 읽는다. VITE_ 변수가 아니므로 클라이언트 번들에는 포함되지 않는다.
  const { KAKAO_REST_API_KEY } = loadEnv(mode, process.cwd(), 'KAKAO_')

  if (!KAKAO_REST_API_KEY && mode !== 'test') {
    console.warn('KAKAO_REST_API_KEY가 없습니다. .env.example을 참고해 .env를 만들어 주세요.')
  }

  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
    },
    server: {
      // 인증 헤더를 개발 서버에서 붙여 API 키가 브라우저에 노출되지 않게 한다.
      // `vite preview`도 이 설정을 그대로 사용한다.
      proxy: {
        '/api/books': {
          target: 'https://dapi.kakao.com',
          changeOrigin: true,
          rewrite: (path) => path.replace('/api/books', '/v3/search/book'),
          headers: { Authorization: `KakaoAK ${KAKAO_REST_API_KEY ?? ''}` },
        },
      },
    },
    test: {
      environment: 'jsdom',
      setupFiles: './src/test/setup.ts',
    },
  }
})
