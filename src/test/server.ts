import { delay, http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import type { Book } from '@/api/books'

export const server = setupServer()

/** 실제 API처럼 page와 size에 맞춰 잘라 응답하고, 받은 요청을 기록해 돌려준다. */
export function mockBookSearch(books: Book[]) {
  const requests: URLSearchParams[] = []
  server.use(
    http.get('/api/books', ({ request }) => {
      const params = new URL(request.url).searchParams
      requests.push(params)
      const page = Number(params.get('page'))
      const size = Number(params.get('size'))
      return HttpResponse.json({
        meta: { total_count: books.length, is_end: page * size >= books.length },
        documents: books.slice((page - 1) * size, page * size),
      })
    }),
  )
  return requests
}

export function mockBookSearchError() {
  server.use(http.get('/api/books', () => new HttpResponse(null, { status: 500 })))
}

/** 응답이 오지 않는 로딩 상태를 재현한다. */
export function mockBookSearchPending() {
  server.use(
    http.get('/api/books', async () => {
      await delay('infinite')
      return new HttpResponse(null)
    }),
  )
}
