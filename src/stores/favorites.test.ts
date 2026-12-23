import { expect, test } from 'vitest'
import { useFavoritesStore } from '@/stores/favorites'
import { createBook } from '@/test/books'

const { toggleFavorite } = useFavoritesStore.getState()
const getFavorites = () => useFavoritesStore.getState().favorites

const bookA = createBook({ isbn: 'A' })
const bookB = createBook({ isbn: 'B' })

test('최근에 찜한 순서로 쌓는다', () => {
  toggleFavorite(bookA)
  toggleFavorite(bookB)

  expect(getFavorites()).toEqual([bookB, bookA])
})

test('이미 찜한 책이면 해제한다', () => {
  toggleFavorite(bookA)
  toggleFavorite(bookB)
  // 가격 등 다른 정보가 바뀌었어도 isbn이 같으면 같은 책이다.
  toggleFavorite({ ...bookA, sale_price: 1000 })

  expect(getFavorites()).toEqual([bookB])
})

test('브라우저를 다시 열어도 저장된 목록을 불러온다', async () => {
  toggleFavorite(bookA)
  const saved = { ...localStorage }

  useFavoritesStore.setState({ favorites: [] })
  Object.entries(saved).forEach(([key, value]) => localStorage.setItem(key, value))
  await useFavoritesStore.persist.rehydrate()

  expect(getFavorites()).toEqual([bookA])
})
