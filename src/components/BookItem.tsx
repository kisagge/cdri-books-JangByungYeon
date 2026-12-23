import { memo, useState } from 'react'
import type { Book } from '@/api/books'
import { BookCover } from '@/components/BookCover'
import { Button, ButtonLink } from '@/components/Button'
import { ChevronIcon } from '@/components/icons'
import { formatPrice, getBookPrice } from '@/utils/price'

interface BookItemProps {
  book: Book
}

interface BookViewProps extends BookItemProps {
  onToggle: () => void
}

/** 무한 스크롤로 목록이 늘어날 때 기존 항목은 다시 그리지 않는다. */
export const BookItem = memo(function BookItem({ book }: BookItemProps) {
  const [isExpanded, setIsExpanded] = useState(false)
  const View = isExpanded ? ExpandedView : CollapsedView

  return (
    <li className="border-b border-gray">
      <View book={book} onToggle={() => setIsExpanded((prev) => !prev)} />
    </li>
  )
})

function CollapsedView({ book, onToggle }: BookViewProps) {
  const { original, discounted } = getBookPrice(book)
  const price = discounted ?? original

  return (
    <div className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap lg:h-25 lg:gap-0 lg:py-0 lg:pr-4 lg:pl-12">
      <BookCover src={book.thumbnail} title={book.title} className="h-17 w-12 shrink-0" />
      <div className="min-w-0 flex-1 lg:ml-12 lg:flex lg:items-center">
        <TitleAndAuthors book={book} />
        <p className="mt-1 text-title3 lg:mx-14 lg:mt-0 lg:shrink-0">
          {price === null ? '가격 정보 없음' : formatPrice(price)}
        </p>
      </div>
      <div className="flex w-full gap-2 sm:w-auto sm:shrink-0">
        <ButtonLink href={book.url} className="flex-1 sm:w-[115px] sm:flex-none">
          구매하기
        </ButtonLink>
        <ToggleButton isExpanded={false} className="flex-1 sm:w-[115px] sm:flex-none" onClick={onToggle} />
      </div>
    </div>
  )
}

function ExpandedView({ book, onToggle }: BookViewProps) {
  return (
    <div className="flex flex-col gap-6 pt-6 pb-10 sm:flex-row sm:flex-wrap lg:flex-nowrap lg:gap-8 lg:pr-4 lg:pl-[54px]">
      <BookCover src={book.thumbnail} title={book.title} className="h-70 w-[210px] shrink-0 self-center sm:self-start" />
      <div className="min-w-0 sm:flex-1 lg:pt-5">
        <TitleAndAuthors book={book} />
        <h3 className="mt-6 text-body2-bold">책 소개</h3>
        <p className="mt-4 text-body2 leading-5 whitespace-pre-line lg:text-small lg:leading-4">
          {book.contents || '책 소개가 없습니다.'}
        </p>
      </div>
      <div className="flex w-full flex-col items-end lg:w-60 lg:shrink-0">
        <ToggleButton isExpanded className="order-last mt-2 w-full lg:order-none lg:mt-0 lg:w-[115px]" onClick={onToggle} />
        <PriceDetail book={book} />
        <ButtonLink href={book.url} className="mt-6 w-full lg:mt-7">
          구매하기
        </ButtonLink>
      </div>
    </div>
  )
}

function TitleAndAuthors({ book }: BookItemProps) {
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

function PriceDetail({ book }: BookItemProps) {
  const { original, discounted } = getBookPrice(book)

  if (original === null) {
    return <p className="mt-auto text-title3">가격 정보 없음</p>
  }
  return (
    <dl className="mt-auto grid grid-cols-[auto_auto] items-center justify-end gap-x-2 gap-y-4">
      <PriceLabel>원가</PriceLabel>
      <dd className="text-right text-title3">
        {discounted === null ? (
          formatPrice(original)
        ) : (
          <del className="font-light">{formatPrice(original)}</del>
        )}
      </dd>
      {discounted !== null && (
        <>
          <PriceLabel>할인가</PriceLabel>
          <dd className="text-right text-title3">{formatPrice(discounted)}</dd>
        </>
      )}
    </dl>
  )
}

function PriceLabel({ children }: { children: string }) {
  return <dt className="text-right text-small text-content-subtitle">{children}</dt>
}

interface ToggleButtonProps {
  isExpanded: boolean
  className: string
  onClick: () => void
}

function ToggleButton({ isExpanded, className, onClick }: ToggleButtonProps) {
  return (
    <Button variant="gray" className={className} aria-expanded={isExpanded} onClick={onClick}>
      상세보기
      <ChevronIcon className={`size-4 text-content-subtitle ${isExpanded ? 'rotate-180' : ''}`} />
    </Button>
  )
}
