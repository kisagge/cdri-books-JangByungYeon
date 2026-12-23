import type { Book } from '@/api/books'
import { BookItem } from '@/components/book/BookItem'

export function BookList({ books }: { books: Book[] }) {
  return (
    <ul>
      {books.map((book) => (
        <BookItem key={book.isbn} book={book} />
      ))}
    </ul>
  )
}
