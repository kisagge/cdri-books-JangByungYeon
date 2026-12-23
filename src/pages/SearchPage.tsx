import { useSearchParams } from 'react-router'
import { BookList } from '@/components/book/BookList'
import { SearchBar } from '@/components/search/SearchBar'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { InfiniteScroll } from '@/components/ui/InfiniteScroll'
import { Loading } from '@/components/ui/Loading'
import { PageTitle } from '@/components/ui/PageTitle'
import { ResultCount } from '@/components/ui/ResultCount'
import { useBookSearch } from '@/hooks/useBookSearch'
import { useSearchHistoryStore } from '@/stores/searchHistory'

export function SearchPage() {
  // 검색어를 주소에 두어 새로고침, 뒤로 가기, 링크 공유에도 결과가 유지되게 한다.
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('query')?.trim() ?? ''
  const { keywords, addKeyword, removeKeyword } = useSearchHistoryStore()

  const handleSearch = (keyword: string) => {
    addKeyword(keyword)
    setSearchParams({ query: keyword })
  }

  return (
    <>
      <PageTitle>도서 검색</PageTitle>
      {/* 뒤로 가기로 검색어가 바뀌면 입력창도 새 검색어로 초기화한다. */}
      <SearchBar
        key={query}
        defaultValue={query}
        history={keywords}
        onSearch={handleSearch}
        onRemoveHistory={removeKeyword}
      />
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
    isRefetching,
    isFetchingNextPage,
    isFetchNextPageError,
    hasNextPage,
    fetchNextPage,
    refetch,
  } = useBookSearch(query)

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
          <InfiniteScroll
            hasMore={hasNextPage && !isRefetching}
            isLoading={isFetchingNextPage}
            errorMessage={isFetchNextPageError ? ERROR_MESSAGE : undefined}
            onLoadMore={fetchNextPage}
          >
            <BookList books={books} />
          </InfiniteScroll>
        </div>
      )}
    </>
  )
}
