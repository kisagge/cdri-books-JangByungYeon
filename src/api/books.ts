export interface Book {
  title: string
  contents: string
  url: string
  /** ISBN10과 ISBN13이 공백으로 구분되어 함께 올 수 있다. */
  isbn: string
  authors: string[]
  publisher: string
  /** 정가. 정보가 없으면 0이다. */
  price: number
  /** 판매가. 판매하지 않으면 -1이다. */
  sale_price: number
  thumbnail: string
}

export interface BookSearchResponse {
  meta: {
    total_count: number
    is_end: boolean
  }
  documents: Book[]
}

export const PAGE_SIZE = 10

/** 검색 대상 필드. person은 저자명이다. */
export const SEARCH_TARGETS = ['title', 'person', 'publisher'] as const
export type SearchTarget = (typeof SEARCH_TARGETS)[number]

export interface BookSearchCondition {
  query: string
  /** 없으면 전체 필드에서 검색한다. */
  target?: SearchTarget
}

interface FetchBooksParams extends BookSearchCondition {
  page: number
  signal?: AbortSignal
}

export async function fetchBooks({
  query,
  target,
  page,
  signal,
}: FetchBooksParams): Promise<BookSearchResponse> {
  const params = new URLSearchParams({ query, page: String(page), size: String(PAGE_SIZE) })
  if (target) params.set('target', target)
  const response = await fetch(`/api/books?${params}`, { signal })
  if (!response.ok) {
    throw new Error(`책 검색에 실패했습니다. (${response.status})`)
  }
  return response.json()
}
