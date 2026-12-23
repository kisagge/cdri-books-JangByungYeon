import { beforeEach, expect, test } from 'vitest'
import { useSearchHistoryStore } from '@/stores/searchHistory'

const { addKeyword, removeKeyword } = useSearchHistoryStore.getState()
const getKeywords = () => useSearchHistoryStore.getState().keywords

beforeEach(() => {
  useSearchHistoryStore.setState({ keywords: [] })
})

test('최근에 검색한 순서로 쌓는다', () => {
  addKeyword('노르웨이 숲')
  addKeyword('무라카미 하루키')

  expect(getKeywords()).toEqual(['무라카미 하루키', '노르웨이 숲'])
})

test('8개를 넘으면 가장 오래된 검색어를 지운다', () => {
  for (let i = 1; i <= 9; i++) addKeyword(`검색어${i}`)

  expect(getKeywords()).toHaveLength(8)
  expect(getKeywords()[0]).toBe('검색어9')
  expect(getKeywords()).not.toContain('검색어1')
})

test('이미 있는 검색어는 맨 위로 옮긴다', () => {
  addKeyword('A')
  addKeyword('B')
  addKeyword('A')

  expect(getKeywords()).toEqual(['A', 'B'])
})

test('선택한 검색어만 지운다', () => {
  addKeyword('A')
  addKeyword('B')
  removeKeyword('A')

  expect(getKeywords()).toEqual(['B'])
})

test('브라우저를 다시 열어도 저장된 기록을 불러온다', async () => {
  addKeyword('노르웨이 숲')
  const saved = { ...localStorage }

  useSearchHistoryStore.setState({ keywords: [] })
  Object.entries(saved).forEach(([key, value]) => localStorage.setItem(key, value))
  await useSearchHistoryStore.persist.rehydrate()

  expect(getKeywords()).toEqual(['노르웨이 숲'])
})
