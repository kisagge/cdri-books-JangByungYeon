import { memo, type RefObject } from 'react'
import type { Book } from '@/api/books'
import { BookCover } from '@/components/book/BookCover'
import { BookPrice, BookPriceDetail } from '@/components/book/BookPrice'
import { FavoriteButton } from '@/components/book/FavoriteButton'
import { Button, ButtonLink } from '@/components/ui/Button'
import { ChevronIcon } from '@/components/ui/icons'
import { useAccordion } from '@/hooks/useAccordion'

interface BookItemProps {
  book: Book
  isFavorite: boolean
  onToggleFavorite: (book: Book) => void
}

interface BookViewProps {
  book: Book
  isFavorite: boolean
  onToggleFavorite: () => void
  toggleRef: RefObject<HTMLButtonElement | null>
  onToggle: () => void
}

/** 무한 스크롤로 목록이 늘어날 때 기존 항목은 다시 그리지 않는다. */
export const BookItem = memo(function BookItem({ book, isFavorite, onToggleFavorite }: BookItemProps) {
  const { containerRef, triggerRef, isExpanded, toggle } = useAccordion<HTMLLIElement>()
  const View = isExpanded ? ExpandedView : CollapsedView

  return (
    <li ref={containerRef} className="border-b border-gray">
      <View
        book={book}
        isFavorite={isFavorite}
        onToggleFavorite={() => onToggleFavorite(book)}
        toggleRef={triggerRef}
        onToggle={toggle}
      />
    </li>
  )
})

function CollapsedView({ book, isFavorite, onToggleFavorite, toggleRef, onToggle }: BookViewProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap lg:h-[99px] lg:gap-0 lg:py-0 lg:pt-px lg:pr-4 lg:pl-12">
      <div className="relative h-17 w-12 shrink-0">
        <BookCover src={book.thumbnail} title={book.title} className="size-full" />
        <FavoriteButton title={book.title} isFavorite={isFavorite} size="sm" onClick={onToggleFavorite} />
      </div>
      <div className="min-w-0 flex-1 lg:ml-12 lg:flex lg:items-center">
        <TitleAndAuthors book={book} authorClassName="text-content-secondary" />
        <BookPrice book={book} className="mt-1 lg:mx-14 lg:mt-0 lg:shrink-0" />
      </div>
      <div className="flex w-full gap-2 sm:w-auto sm:shrink-0">
        <ButtonLink href={book.url} className="flex-1 sm:w-[115px] sm:flex-none">
          구매하기
        </ButtonLink>
        <ToggleButton
          ref={toggleRef}
          isExpanded={false}
          className="flex-1 sm:w-[115px] sm:flex-none"
          onClick={onToggle}
        />
      </div>
    </div>
  )
}

/** 넓은 화면에서는 위 여백을 CollapsedView의 버튼 위치에 맞춰, 전환할 때 상세보기 버튼이 움직이지 않게 한다. */
function ExpandedView({ book, isFavorite, onToggleFavorite, toggleRef, onToggle }: BookViewProps) {
  return (
    <div className="flex flex-col gap-6 pt-6 pb-10 sm:flex-row sm:flex-wrap lg:flex-nowrap lg:gap-8 lg:pt-[26px] lg:pr-4 lg:pb-[38px] lg:pl-[54px]">
      <div className="relative h-70 w-[210px] shrink-0 self-center sm:self-start">
        <BookCover src={book.thumbnail} title={book.title} className="size-full" />
        <FavoriteButton title={book.title} isFavorite={isFavorite} size="lg" onClick={onToggleFavorite} />
      </div>
      <div className="min-w-0 sm:flex-1 lg:pt-5">
        <TitleAndAuthors book={book} authorClassName="text-content-subtitle" />
        <div className="motion-safe:animate-fade-in">
          <h3 className="mt-[21px] text-body2-bold">책 소개</h3>
          <p className="mt-4.5 text-body2 leading-5 whitespace-pre-line lg:text-small lg:leading-4">
            {book.contents || '책 소개가 없습니다.'}
          </p>
        </div>
      </div>
      <div className="flex w-full flex-col items-end lg:w-60 lg:shrink-0">
        <ToggleButton
          ref={toggleRef}
          isExpanded
          className="order-last mt-2 w-full lg:order-none lg:mt-0 lg:w-[115px]"
          onClick={onToggle}
        />
        <BookPriceDetail book={book} className="mt-auto motion-safe:animate-fade-in" />
        <ButtonLink href={book.url} className="mt-6 w-full lg:mt-8">
          구매하기
        </ButtonLink>
      </div>
    </div>
  )
}

function TitleAndAuthors({ book, authorClassName }: { book: Book; authorClassName: string }) {
  return (
    <div className="min-w-0 lg:flex lg:flex-1 lg:items-center lg:gap-4">
      <h2 className="truncate py-1 text-title3" title={book.title}>
        {book.title}
      </h2>
      <p className={`truncate py-1 text-body2 lg:max-w-40 lg:shrink-0 ${authorClassName}`}>
        {book.authors.join(', ')}
      </p>
    </div>
  )
}

interface ToggleButtonProps {
  ref: RefObject<HTMLButtonElement | null>
  isExpanded: boolean
  className: string
  onClick: () => void
}

function ToggleButton({ ref, isExpanded, className, onClick }: ToggleButtonProps) {
  return (
    <Button ref={ref} variant="gray" className={className} aria-expanded={isExpanded} onClick={onClick}>
      상세보기
      <ChevronIcon className={`-mr-2 -ml-1 size-6 text-icon ${isExpanded ? 'rotate-180' : ''}`} />
    </Button>
  )
}
