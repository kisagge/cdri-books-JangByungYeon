import { useSearchParams } from 'react-router'
import { BookList } from '@/components/BookList'
import { EmptyState } from '@/components/EmptyState'
import { ErrorState } from '@/components/ErrorState'
import { Loading } from '@/components/Loading'
import { ResultCount } from '@/components/ResultCount'
import { SearchBar } from '@/components/SearchBar'
import { useBookSearch } from '@/hooks/useBookSearch'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'

export function SearchPage() {
  // 검색어를 주소에 두어 새로고침, 뒤로 가기, 링크 공유에도 결과가 유지되게 한다.
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query')?.trim() ?? ''

  return (
    <>
      <h1 className="mb-4 text-title2">도서 검색</h1>
      {/* 뒤로 가기로 검색어가 바뀌면 입력창도 새 검색어로 초기화한다. */}
      <SearchBar key={query} defaultValue={query} onSearch={(keyword) => setSearchParams({ query: keyword })} />
      <section className="mt-6" aria-label="검색 결과">
        <SearchResult query={query} />
      </section>
    </>
  )
}

const ERROR_MESSAGE = '검색 결과를 불러오지 못했습니다.'

function SearchResult({ query }: { query: string }) {
  const {
    data,
    isLoading,
    isError,
    isFetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useBookSearch(query)
  const endRef = useInfiniteScroll<HTMLDivElement>({
    enabled: hasNextPage && !isFetching && !isFetchNextPageError,
    onReachEnd: fetchNextPage,
  })

  if (isLoading) return <Loading />
  if (isError && !data) return <ErrorState message={ERROR_MESSAGE} onRetry={refetch} />

  const { books, totalCount } = data ?? { books: [], totalCount: 0 }

  return (
    <>
      <ResultCount label="도서 검색 결과" count={totalCount} />
      {books.length === 0 ? (
        <EmptyState message="검색된 결과가 없습니다." />
      ) : (
        <div className="mt-9">
          <BookList books={books} />
          <div ref={endRef} />
          {isFetchingNextPage && <Loading />}
          {isFetchNextPageError && <ErrorState message={ERROR_MESSAGE} onRetry={fetchNextPage} />}
        </div>
      )}
    </>
  )
}
