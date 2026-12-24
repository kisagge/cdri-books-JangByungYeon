import type { Book } from '@/api/books'
import { BookCover } from '@/components/book/BookCover'
import { BookPrice } from '@/components/book/BookPrice'
import { CollapsedLayout } from '@/components/book/CollapsedLayout'
import { DetailToggleButton } from '@/components/book/DetailToggleButton'
import { FavoriteButton } from '@/components/book/FavoriteButton'
import { PurchaseLink } from '@/components/book/PurchaseLink'
import type { BookViewProps } from '@/components/book/types'

export function CollapsedBook({
  book,
  isFavorite,
  onToggleFavorite,
  toggleRef,
  onToggle,
}: BookViewProps) {
  return (
    <CollapsedLayout
      cover={
        <>
          <BookCover src={book.thumbnail} title={book.title} className="size-full" />
          <FavoriteButton
            title={book.title}
            isFavorite={isFavorite}
            size="sm"
            onClick={onToggleFavorite}
          />
        </>
      }
      titleAndAuthors={<TitleAndAuthors book={book} />}
      price={<BookPrice book={book} />}
      actions={
        <>
          <PurchaseLink book={book} />
          <DetailToggleButton
            title={book.title}
            ref={toggleRef}
            isExpanded={false}
            onClick={onToggle}
          />
        </>
      }
    />
  )
}

/** 한 줄로 보여주고, 넘치는 제목은 말줄임한다. */
function TitleAndAuthors({ book }: { book: Book }) {
  return (
    <div className="min-w-0 lg:flex lg:flex-1 lg:items-center lg:gap-4">
      <h2 className="truncate py-1 text-title3" title={book.title}>
        {book.title}
      </h2>
      <p className="truncate py-1 text-body2 text-content-secondary lg:max-w-40 lg:shrink-0">
        {book.authors.join(', ')}
      </p>
    </div>
  )
}
