import type { Book } from '@/api/books'
import { formatPrice, getBookPrice } from '@/utils/price'

const NO_PRICE = '가격 정보 없음'

interface BookPriceProps {
  book: Book
  className?: string
}

/** 할인가가 있으면 할인가, 없으면 원가 하나만 보여준다. */
export function BookPrice({ book, className = '' }: BookPriceProps) {
  const { original, discounted } = getBookPrice(book)
  const price = discounted ?? original

  return <p className={`text-title3 ${className}`}>{price === null ? NO_PRICE : formatPrice(price)}</p>
}

/** 원가와 할인가를 함께 보여준다. */
export function BookPriceDetail({ book, className = '' }: BookPriceProps) {
  const { original, discounted } = getBookPrice(book)

  if (original === null) {
    return <p className={`text-title3 ${className}`}>{NO_PRICE}</p>
  }
  return (
    <dl className={`grid grid-cols-[auto_auto] items-center justify-end gap-x-2 gap-y-4 ${className}`}>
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
