# CERTICOS BOOKS

카카오 책 검색 API로 도서를 검색하고 찜하는 웹 서비스입니다. 기획은 [docs/spec.md](docs/spec.md)에 정리했습니다.

## 실행 방법

```bash
npm install
cp .env.example .env   # KAKAO_REST_API_KEY에 카카오 REST API 키 입력
npm run dev
```

API 키는 Vite 개발 서버의 프록시가 요청에 붙이므로 브라우저에 노출되지 않습니다. 정적 호스팅에 배포하려면 `/api/books`를 처리할 서버가 따로 필요합니다.

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 타입 검사 후 빌드 |
| `npm run preview` | 빌드 결과 확인 |
| `npm run lint` | 린트 |
| `npm test` | 테스트 |
