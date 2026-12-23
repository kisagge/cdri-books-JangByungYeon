import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, vi } from 'vitest'
import { useFavoritesStore } from '@/stores/favorites'
import { useSearchHistoryStore } from '@/stores/searchHistory'
import { MockIntersectionObserver } from '@/test/intersectionObserver'
import { server } from '@/test/server'

vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)
// jsdom에는 애니메이션과 미디어 쿼리가 없다.
vi.stubGlobal('matchMedia', () => ({ matches: false }))
Element.prototype.animate = () => ({ cancel: () => {} }) as Animation

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))

afterEach(() => {
  cleanup()
  server.resetHandlers()
  useFavoritesStore.setState(useFavoritesStore.getInitialState(), true)
  useSearchHistoryStore.setState(useSearchHistoryStore.getInitialState(), true)
  localStorage.clear()
})

afterAll(() => server.close())
