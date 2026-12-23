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
    <div className="flex h-25 items-center pr-4 pl-12">
      <BookCover src={book.thumbnail} title={book.title} className="h-17 w-12 shrink-0" />
      <div className="ml-12 flex min-w-0 flex-1 items-center gap-4">
        <TitleAndAuthors book={book} />
      </div>
      <p className="mx-14 shrink-0 text-title3">
        {price === null ? '가격 정보 없음' : formatPrice(price)}
      </p>
      <div className="flex shrink-0 gap-2">
        <ButtonLink href={book.url} className="w-[115px]">
          구매하기
        </ButtonLink>
        <ToggleButton isExpanded={false} onClick={onToggle} />
      </div>
    </div>
  )
}

function ExpandedView({ book, onToggle }: BookViewProps) {
  return (
    <div className="flex gap-8 pt-6 pr-4 pb-10 pl-[54px]">
      <BookCover src={book.thumbnail} title={book.title} className="h-70 w-[210px] shrink-0" />
      <div className="min-w-0 flex-1 pt-5">
        <div className="flex items-center gap-4">
          <TitleAndAuthors book={book} />
        </div>
        <h3 className="mt-6 text-body2-bold">책 소개</h3>
        <p className="mt-4 text-small leading-4 whitespace-pre-line">
          {book.contents || '책 소개가 없습니다.'}
        </p>
      </div>
      <div className="flex w-60 shrink-0 flex-col items-end">
        <ToggleButton isExpanded onClick={onToggle} />
        <PriceDetail book={book} />
        <ButtonLink href={book.url} className="mt-7 w-full">
          구매하기
        </ButtonLink>
      </div>
    </div>
  )
}

function TitleAndAuthors({ book }: BookItemProps) {
  return (
    <>
      <h2 className="truncate py-1 text-title3" title={book.title}>
        {book.title}
      </h2>
      <p className="max-w-40 shrink-0 truncate py-1 text-body2 text-content-secondary">
        {book.authors.join(', ')}
      </p>
    </>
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
  onClick: () => void
}

function ToggleButton({ isExpanded, onClick }: ToggleButtonProps) {
  return (
    <Button variant="gray" className="w-[115px]" aria-expanded={isExpanded} onClick={onClick}>
      상세보기
      <ChevronIcon className={`size-4 text-content-subtitle ${isExpanded ? 'rotate-180' : ''}`} />
    </Button>
  )
}
