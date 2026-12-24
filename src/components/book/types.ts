import type { RefObject } from 'react'
import type { Book } from '@/api/books'

/** 접힌 상태와 펼친 상태가 함께 받는 props */
export interface BookViewProps {
  book: Book
  isFavorite: boolean
  onToggleFavorite: () => void
  toggleRef: RefObject<HTMLButtonElement | null>
  onToggle: () => void
}
