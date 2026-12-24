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
    // 무한 쿼리는 다시 불러올 때 지금까지의 모든 페이지를 차례로 요청한다.
    // 검색 결과는 자주 바뀌지 않으므로 캐시에 있는 동안에는 다시 요청하지 않는다.
    staleTime: Infinity,
  })
}
