import { memo, type RefObject } from 'react'
import type { Book } from '@/api/books'
import { BookCover } from '@/components/book/BookCover'
import { BookPrice, BookPriceDetail } from '@/components/book/BookPrice'
import { CollapsedLayout } from '@/components/book/CollapsedLayout'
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
    // content-visibility: 화면 밖 항목은 그리지 않아, 목록이 길어도 펼침 애니메이션이 끊기지 않는다.
    // 그려지기 전에는 contain-intrinsic-size의 높이로 자리를 잡는다. clip-margin은 포커스 테두리가 잘리지 않게 한다.
    <li
      ref={containerRef}
      className="border-b border-gray [contain-intrinsic-size:auto_167px] [content-visibility:auto] [overflow-clip-margin:4px] sm:[contain-intrinsic-size:auto_103px] lg:[contain-intrinsic-size:auto_100px]"
    >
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
    <CollapsedLayout
      cover={
        <>
          <BookCover src={book.thumbnail} title={book.title} className="size-full" />
          <FavoriteButton title={book.title} isFavorite={isFavorite} size="sm" onClick={onToggleFavorite} />
        </>
      }
      titleAndAuthors={<TitleAndAuthors book={book} />}
      price={<BookPrice book={book} />}
      actions={
        <>
          <ButtonLink href={book.url} className="flex-1 sm:w-[115px] sm:flex-none">
            구매하기
          </ButtonLink>
          <ToggleButton
            ref={toggleRef}
            isExpanded={false}
            className="flex-1 sm:w-[115px] sm:flex-none"
            onClick={onToggle}
          />
        </>
      }
    />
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
        <ExpandedTitleAndAuthors book={book} />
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

/** 제목을 줄바꿈해 전부 보여준다. 저자는 제목의 첫 줄에 맞춘다. */
function ExpandedTitleAndAuthors({ book }: { book: Book }) {
  return (
    <div className="min-w-0 lg:flex lg:items-start lg:gap-4">
      <h2 className="text-title3 leading-[26px] break-keep wrap-anywhere">{book.title}</h2>
      <p className="truncate py-1 text-body2 text-content-subtitle lg:max-w-40 lg:shrink-0 lg:py-0 lg:leading-[26px]">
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
