import type { Book } from '@/api/books'
import { ButtonLink } from '@/components/ui/Button'

interface PurchaseLinkProps {
  book: Book
  className?: string
}

export function PurchaseLink({ book, className }: PurchaseLinkProps) {
  return (
    <ButtonLink href={book.url} aria-label={`${book.title} 구매하기 (새 탭)`} className={className}>
      구매하기
    </ButtonLink>
  )
}
