import { type InfiniteData, useInfiniteQuery } from '@tanstack/react-query'
import { type BookSearchCondition, type BookSearchResponse, fetchBooks } from '@/api/books'

/** 카카오 API가 허용하는 마지막 페이지 */
const MAX_PAGE = 50

function selectBooks({ pages }: InfiniteData<BookSearchResponse>) {
  // 페이지를 넘기는 사이 순서가 바뀌면 같은 책이 다시 올 수 있어 중복을 제거한다.
  const books = new Map(pages.flatMap((page) => page.documents).map((book) => [book.isbn, book]))
  return { books: [...books.values()], totalCount: pages[0].meta.total_count }
}

export function useBookSearch({ query, target }: BookSearchCondition) {
  return useInfiniteQuery({
    queryKey: ['books', { query, target }],
    queryFn: ({ pageParam, signal }) => fetchBooks({ query, target, page: pageParam, signal }),
    initialPageParam: 1,
    getNextPageParam: (lastPage, _pages, page) =>
      lastPage.meta.is_end || page >= MAX_PAGE ? undefined : page + 1,
    select: selectBooks,
    enabled: query !== '',
  })
}
