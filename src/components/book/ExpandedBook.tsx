import type { Book } from '@/api/books'
import { BookCover } from '@/components/book/BookCover'
import { BookPriceDetail } from '@/components/book/BookPrice'
import { DetailToggleButton } from '@/components/book/DetailToggleButton'
import { FavoriteButton } from '@/components/book/FavoriteButton'
import { PurchaseLink } from '@/components/book/PurchaseLink'
import type { BookViewProps } from '@/components/book/types'

/** 넓은 화면에서는 위 여백을 CollapsedBook의 버튼 위치에 맞춰, 전환할 때 상세보기 버튼이 움직이지 않게 한다. */
export function ExpandedBook({
  book,
  isFavorite,
  onToggleFavorite,
  toggleRef,
  onToggle,
}: BookViewProps) {
  return (
    <div className="flex flex-col gap-6 pt-6 pb-10 sm:flex-row sm:flex-wrap lg:flex-nowrap lg:gap-8 lg:pt-[26px] lg:pr-4 lg:pb-[38px] lg:pl-[54px]">
      <div className="relative h-70 w-[210px] shrink-0 self-center sm:self-start">
        <BookCover src={book.thumbnail} title={book.title} className="size-full" />
        <FavoriteButton
          title={book.title}
          isFavorite={isFavorite}
          size="lg"
          onClick={onToggleFavorite}
        />
      </div>
      <div className="min-w-0 sm:flex-1 lg:pt-5">
        <TitleAndAuthors book={book} />
        <div className="motion-safe:animate-fade-in">
          <h3 className="mt-[21px] text-body2-bold">책 소개</h3>
          <p className="mt-4.5 text-body2 leading-5 whitespace-pre-line lg:text-small lg:leading-4">
            {book.contents || '책 소개가 없습니다.'}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-col items-end lg:w-60 lg:shrink-0">
        <DetailToggleButton
          title={book.title}
          ref={toggleRef}
          isExpanded
          className="order-last mt-2 w-full lg:order-none lg:mt-0 lg:w-[115px]"
          onClick={onToggle}
        />
        <BookPriceDetail book={book} className="mt-auto motion-safe:animate-fade-in" />
        <PurchaseLink book={book} className="mt-6 w-full lg:mt-8" />
      </div>
    </div>
  )
}

/** 제목을 줄바꿈해 전부 보여준다. 저자는 제목의 첫 줄에 맞춘다. */
function TitleAndAuthors({ book }: { book: Book }) {
  return (
    <div className="min-w-0 lg:flex lg:items-start lg:gap-4">
      <h2 className="text-title3 leading-[26px] wrap-anywhere break-keep">{book.title}</h2>
      <p className="truncate py-1 text-body2 text-content-subtitle lg:max-w-40 lg:shrink-0 lg:py-0 lg:leading-[26px]">
        {book.authors.join(', ')}
      </p>
    </div>
  )
}
