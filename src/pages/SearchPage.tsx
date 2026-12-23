import { useLocation, useSearchParams } from 'react-router'
import { type BookSearchCondition, PAGE_SIZE, SEARCH_TARGETS } from '@/api/books'
import { BookList } from '@/components/book/BookList'
import { BookListSkeleton } from '@/components/book/BookListSkeleton'
import { AdvancedSearch } from '@/components/search/AdvancedSearch'
import { SearchBar } from '@/components/search/SearchBar'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { InfiniteScroll } from '@/components/ui/InfiniteScroll'
import { PageTitle } from '@/components/ui/PageTitle'
import { ResultCount } from '@/components/ui/ResultCount'
import { Skeleton } from '@/components/ui/Skeleton'
import { useBookSearch } from '@/hooks/useBookSearch'
import { useFavorites } from '@/hooks/useFavorites'
import { useSearchHistoryStore } from '@/stores/searchHistory'

// 검색 조건을 주소에 두어 새로고침, 뒤로 가기, 링크 공유에도 결과가 유지되게 한다.
// target이 있으면 상세 검색, 없으면 전체 검색이므로 두 검색은 동시에 적용되지 않는다.
function parseCondition(searchParams: URLSearchParams): BookSearchCondition {
  return {
    query: searchParams.get('query')?.trim() ?? '',
    target: SEARCH_TARGETS.find((target) => target === searchParams.get('target')),
  }
}

export function SearchPage() {
  const { key } = useLocation()
  const [searchParams, setSearchParams] = useSearchParams()
  const { query, target } = parseCondition(searchParams)
  const { keywords, addKeyword, removeKeyword } = useSearchHistoryStore()

  const handleSearch = (keyword: string) => {
    addKeyword(keyword)
    setSearchParams({ query: keyword })
  }

  return (
    <>
      <PageTitle>도서 검색</PageTitle>
      <div className="mt-4 flex items-center gap-4 lg:mt-7">
        {/* 검색하거나 뒤로 가면 key가 바뀌어 입력창이 현재 검색 조건으로 초기화된다. */}
        <SearchBar
          key={key}
          defaultValue={target ? '' : query}
          history={keywords}
          onSearch={handleSearch}
          onRemoveHistory={removeKeyword}
        />
        <AdvancedSearch
          defaultTarget={target}
          defaultQuery={target ? query : ''}
          onSearch={(query, target) => setSearchParams({ query, target })}
        />
      </div>
      <section className="mt-6 lg:mt-7.25" aria-label="검색 결과">
        <SearchResult query={query} target={target} />
      </section>
    </>
  )
}

const ERROR_MESSAGE = '검색 결과를 불러오지 못했습니다.'

function SearchResult({ query, target }: BookSearchCondition) {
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
  } = useBookSearch({ query, target })
  const { favoriteIsbns, toggleFavorite } = useFavorites()

  if (isLoading) {
    return (
      <>
        <div className="motion-safe:animate-fade-in-delayed">
          <Skeleton className="h-4 w-40" />
        </div>
        <div className="mt-10">
          <BookListSkeleton count={PAGE_SIZE} />
        </div>
      </>
    )
  }
  if (isError && !data) return <ErrorState message={ERROR_MESSAGE} onRetry={refetch} />

  const { books, totalCount } = data ?? { books: [], totalCount: 0 }

  return (
    <>
      <ResultCount label="도서 검색 결과" count={totalCount} />
      {books.length === 0 ? (
        <EmptyState message="검색된 결과가 없습니다." />
      ) : (
        <div className="mt-10">
          <InfiniteScroll
            hasMore={hasNextPage && !isRefetching}
            isLoading={isFetchingNextPage}
            loadingFallback={<BookListSkeleton count={3} />}
            errorMessage={isFetchNextPageError ? ERROR_MESSAGE : undefined}
            onLoadMore={fetchNextPage}
          >
            <BookList books={books} favoriteIsbns={favoriteIsbns} onToggleFavorite={toggleFavorite} />
          </InfiniteScroll>
        </div>
      )}
    </>
  )
}
