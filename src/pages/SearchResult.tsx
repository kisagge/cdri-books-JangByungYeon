import { type BookSearchCondition, PAGE_SIZE } from '@/api/books'
import { BookList } from '@/components/book/BookList'
import { BookListSkeleton } from '@/components/book/BookListSkeleton'
import { EmptyState } from '@/components/ui/EmptyState'
import { ErrorState } from '@/components/ui/ErrorState'
import { InfiniteScroll } from '@/components/ui/InfiniteScroll'
import { ResultCount } from '@/components/ui/ResultCount'
import { Skeleton } from '@/components/ui/Skeleton'
import { useBookSearch } from '@/hooks/useBookSearch'
import { useFavorites } from '@/hooks/useFavorites'

const ERROR_MESSAGE = '검색 결과를 불러오지 못했습니다.'

export function SearchResult({ query, target }: BookSearchCondition) {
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
            <BookList
              books={books}
              favoriteIsbns={favoriteIsbns}
              onToggleFavorite={toggleFavorite}
            />
          </InfiniteScroll>
        </div>
      )}
    </>
  )
}
