import { screen, waitFor } from '@testing-library/react'
import { expect, test } from 'vitest'
import { createBook, createBooks } from '@/test/books'
import { renderApp } from '@/test/render'
import { mockBookSearch } from '@/test/server'

test('화면마다 브라우저 탭 제목이 다르다', async () => {
  const user = renderApp()
  expect(document.title).toBe('도서 검색 | CERTICOS BOOKS')

  await user.click(screen.getByRole('link', { name: '내가 찜한 책' }))

  expect(document.title).toBe('내가 찜한 책 | CERTICOS BOOKS')
})

test('구매하기와 상세보기의 이름에 책 제목이 들어 있다', async () => {
  mockBookSearch([createBook({ title: '노르웨이의 숲' })])
  renderApp('/?query=하루키')

  expect(
    await screen.findByRole('link', { name: '노르웨이의 숲 구매하기 (새 탭)' }),
  ).toBeInTheDocument()
  expect(screen.getByRole('button', { name: '노르웨이의 숲 상세보기' })).toBeInTheDocument()
})

test('결과 건수를 스크린 리더가 읽도록, 로딩 전후로 같은 알림 영역을 유지한다', async () => {
  mockBookSearch(createBooks(3))
  const user = renderApp()
  const status = screen.getByRole('status')

  await user.type(screen.getByRole('textbox', { name: '검색어' }), '하루키{Enter}')

  await waitFor(() => expect(status).toHaveTextContent('총 3건'))
  expect(status).toBeInTheDocument()
})

test('첫 번째 Tab으로 본문 바로가기 링크에 닿고, 누르면 본문으로 이동한다', async () => {
  const user = renderApp()

  await user.tab()
  const skipLink = screen.getByRole('link', { name: '본문 바로가기' })
  expect(skipLink).toHaveFocus()

  await user.click(skipLink)
  expect(screen.getByRole('main')).toHaveFocus()
})
