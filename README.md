# CERTICOS BOOKS

## 프로젝트 개요

카카오 책 검색 API로 도서를 검색하고, 마음에 드는 책을 찜해 두는 웹 서비스입니다.

| 기능 | 내용 |
| --- | --- |
| 도서 검색 | 전체 검색, 무한 스크롤, 검색 기록, 상세보기 |
| 상세 검색 | 제목, 저자명, 출판사 조건으로 검색 |
| 내가 찜한 책 | 찜한 시점의 책 정보를 저장하고 최근에 찜한 순으로 표시 |

Figma 기획과 직접 정한 사항은 [docs/spec.md](docs/spec.md)에 정리했습니다.

## 실행 방법 및 환경 설정

Node.js 22.22 이상이 필요합니다. (24 LTS 권장)

```bash
npm install
cp .env.example .env
npm run dev
```

`.env`에 [카카오 디벨로퍼스](https://developers.kakao.com/docs/ko/app-setting/app#rest-api-key)에서 발급받은 REST API 키를 입력한 뒤 http://localhost:5173 에 접속합니다.

```
KAKAO_REST_API_KEY=발급받은_REST_API_키
```

| 명령어 | 설명 |
| --- | --- |
| `npm run dev` | 개발 서버 |
| `npm run build` | 타입 검사 후 빌드 |
| `npm run preview` | 빌드 결과 확인 |
| `npm run lint` | 린트 |
| `npm test` | 테스트 (API 키 없이 실행 가능) |

## 폴더 구조 및 주요 코드 설명

```
src
├── api          카카오 API 호출과 응답 타입
├── assets       Figma에서 내보낸 아이콘
├── components
│   ├── ui       도서나 API를 모르는 공용 컴포넌트 (Button, Select, InfiniteScroll 등)
│   ├── layout   헤더와 화면 틀
│   ├── book     도서 항목, 표지, 가격, 찜하기 버튼
│   └── search   검색창, 검색 기록, 상세 검색
├── hooks        검색 쿼리, 찜 목록, 펼침 애니메이션, 스크롤과 바깥 클릭 감지
├── pages        화면. 저장소와 API를 컴포넌트에 연결
├── stores       브라우저에 저장하는 상태
├── styles       디자인 토큰
├── test         테스트 공용 도구
└── utils        가격 계산과 표기
```

컴포넌트는 데이터를 props로만 받고, 저장소와 API 연결은 `pages`에서만 합니다. 그래서 검색 결과와 찜 목록이 `BookList`, `InfiniteScroll` 등 같은 컴포넌트를 그대로 함께 씁니다.

| 파일 | 설명 |
| --- | --- |
| [vite.config.ts](vite.config.ts) | `/api/books` 요청에 API 키를 붙여 카카오로 전달하는 프록시 |
| [SearchPage.tsx](src/pages/SearchPage.tsx) | 주소의 검색 조건을 기준으로 검색창, 상세 검색, 결과를 연결 |
| [useBookSearch.ts](src/hooks/useBookSearch.ts) | 10개 단위 조회, 마지막 페이지 판단, 중복 도서 제거 |
| [InfiniteScroll.tsx](src/components/ui/InfiniteScroll.tsx) | 추가 로딩과 실패 시 재시도를 담당하는 공용 컴포넌트 |
| [BookItem.tsx](src/components/book/BookItem.tsx) | 접힘과 펼침 상태를 가진 도서 항목 |
| [price.ts](src/utils/price.ts) | 할인 여부를 판단하는 규칙 |
| [useAccordion.ts](src/hooks/useAccordion.ts) | 펼치기 전후의 높이를 이어 주는 상세보기 애니메이션 |
| [searchHistory.ts](src/stores/searchHistory.ts), [favorites.ts](src/stores/favorites.ts) | 검색 기록과 찜 목록을 localStorage에 저장 |

## 라이브러리 선택 이유

| 라이브러리 | 이유 |
| --- | --- |
| React, TypeScript, React Query | 과제 필수 스택. 검색 결과의 캐싱, 로딩과 에러 상태, 페이지 단위 조회는 React Query에 맡김 |
| Vite | 화면이 2개이고 서버 렌더링이 필요 없어 단순한 구성을 선택. 개발 서버 프록시로 API 키도 숨길 수 있음 |
| Zustand | 브라우저에 남겨야 하는 상태를 `persist`로 간단히 저장. 서버 데이터는 React Query가 맡아 역할이 겹치지 않음 |
| React Router | 화면 이동과 주소 기반 검색 상태 관리 |
| Tailwind CSS | Figma의 색상과 글자 스타일을 토큰으로 등록해 같은 이름으로 사용 |
| Vitest, Testing Library | Vite 설정을 그대로 쓰고, 사용자가 보는 화면을 기준으로 검증 |
| MSW | 네트워크 단계에서 응답을 흉내 내 실제 요청 코드까지 함께 테스트 |

## 강조하고 싶은 기능

- **API 키 보호**: 키를 개발 서버 프록시에서만 사용해 브라우저 요청과 빌드 결과물에 포함되지 않습니다. 이 프록시는 로컬 실행(`dev`, `preview`)용이므로, 배포하려면 `/api/books`를 처리할 서버가 따로 필요합니다.
- **주소로 유지되는 검색 상태**: 검색 조건을 주소에 두어 새로고침, 뒤로 가기, 링크 공유에도 결과가 유지됩니다. 전체 검색과 상세 검색이 같은 주소 값을 쓰기 때문에, 한쪽을 실행하면 다른 쪽은 자연스럽게 초기화됩니다.
- **실패해도 이어지는 무한 스크롤**: 추가 로딩이 실패해도 기존 목록을 유지하고 그 자리에서 다시 시도할 수 있습니다. 목록이 늘어나거나 한 권을 찜할 때 나머지 항목은 `memo`로 다시 그리지 않습니다.
- **실제 응답으로 확인한 가격 규칙**: 할인이 없으면 판매가가 `-1`로 오는 등 API 문서에 없는 경우를 확인해 처리했습니다.
- **반응형**: 1024px 이상은 시안대로, 좁은 화면에서는 구성을 유지하며 세로로 재배치합니다.
