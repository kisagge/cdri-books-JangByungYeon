import { useState } from 'react'
import { PAGE_SIZE } from '@/api/books'
import { BookList } from '@/components/book/BookList'
import { EmptyState } from '@/components/ui/EmptyState'
import { InfiniteScroll } from '@/components/ui/InfiniteScroll'
import { PageTitle } from '@/components/ui/PageTitle'
import { ResultCount } from '@/components/ui/ResultCount'
import { useFavorites } from '@/hooks/useFavorites'

export function FavoritesPage() {
  const { favorites, favoriteIsbns, toggleFavorite } = useFavorites()
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)

  return (
    <>
      <PageTitle>내가 찜한 책</PageTitle>
      <div className="mt-5">
        <ResultCount label="찜한 책" count={favorites.length} />
      </div>
      {favorites.length === 0 ? (
        <EmptyState message="찜한 책이 없습니다." />
      ) : (
        <div className="mt-10">
          <InfiniteScroll
            hasMore={visibleCount < favorites.length}
            onLoadMore={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
          >
            <BookList
              books={favorites.slice(0, visibleCount)}
              favoriteIsbns={favoriteIsbns}
              onToggleFavorite={toggleFavorite}
            />
          </InfiniteScroll>
        </div>
      )}
    </>
  )
}
