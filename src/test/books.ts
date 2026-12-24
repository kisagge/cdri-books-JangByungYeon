import type { Book } from '@/api/books'

export function createBook(overrides: Partial<Book> = {}): Book {
  return {
    title: '노르웨이의 숲',
    contents: '하루키 월드의 빛나는 다이아몬드',
    url: 'https://search.daum.net/search?w=bookpage&bookId=1',
    isbn: '8937434482 9788937434488',
    authors: ['무라카미 하루키'],
    publisher: '민음사',
    price: 16000,
    sale_price: 13500,
    thumbnail: 'https://search1.kakaocdn.net/thumb/1',
    ...overrides,
  }
}

export function createBooks(count: number): Book[] {
  return Array.from({ length: count }, (_, i) =>
    createBook({ title: `책 ${i + 1}`, isbn: `isbn-${i + 1}` }),
  )
}
