import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Book } from '@/api/books'

interface FavoritesState {
  /** 찜한 시점의 책 정보. 최근에 찜한 순서로 쌓인다. */
  favorites: Book[]
  toggleFavorite: (book: Book) => void
}

export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set) => ({
      favorites: [],
      toggleFavorite: (book) =>
        set(({ favorites }) => {
          const others = favorites.filter(({ isbn }) => isbn !== book.isbn)
          const isFavorite = others.length < favorites.length
          return { favorites: isFavorite ? others : [book, ...favorites] }
        }),
    }),
    { name: 'cdri-books:favorites' },
  ),
)
