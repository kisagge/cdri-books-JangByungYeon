import { create } from 'zustand'
import { persist } from 'zustand/middleware'

const MAX_KEYWORDS = 8

interface SearchHistoryState {
  keywords: string[]
  addKeyword: (keyword: string) => void
  removeKeyword: (keyword: string) => void
}

export const useSearchHistoryStore = create<SearchHistoryState>()(
  persist(
    (set) => ({
      keywords: [],
      addKeyword: (keyword) =>
        set(({ keywords }) => ({
          keywords: [keyword, ...keywords.filter((item) => item !== keyword)].slice(
            0,
            MAX_KEYWORDS,
          ),
        })),
      removeKeyword: (keyword) =>
        set(({ keywords }) => ({ keywords: keywords.filter((item) => item !== keyword) })),
    }),
    { name: 'cdri-books:search-history' },
  ),
)
