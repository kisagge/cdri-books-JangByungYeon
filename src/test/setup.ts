import '@testing-library/jest-dom/vitest'
import { cleanup } from '@testing-library/react'
import { afterAll, afterEach, beforeAll, vi } from 'vitest'
import { useSearchHistoryStore } from '@/stores/searchHistory'
import { MockIntersectionObserver } from '@/test/intersectionObserver'
import { server } from '@/test/server'

vi.stubGlobal('IntersectionObserver', MockIntersectionObserver)

beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))

afterEach(() => {
  cleanup()
  server.resetHandlers()
  useSearchHistoryStore.setState(useSearchHistoryStore.getInitialState(), true)
  localStorage.clear()
})

afterAll(() => server.close())
