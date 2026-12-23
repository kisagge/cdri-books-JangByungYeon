import type { Book } from '@/api/books'
import { BookItem } from '@/components/book/BookItem'

interface BookListProps {
  books: Book[]
  favoriteIsbns: ReadonlySet<string>
  onToggleFavorite: (book: Book) => void
}

export function BookList({ books, favoriteIsbns, onToggleFavorite }: BookListProps) {
  return (
    <ul>
      {books.map((book) => (
        <BookItem
          key={book.isbn}
          book={book}
          isFavorite={favoriteIsbns.has(book.isbn)}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </ul>
  )
}
