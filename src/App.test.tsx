import { screen } from '@testing-library/react'
import { expect, test } from 'vitest'
import { renderApp } from '@/test/render'

test('헤더 메뉴로 도서 검색과 내가 찜한 책 화면을 오간다', async () => {
  const user = renderApp()
  expect(screen.getByRole('heading', { name: '도서 검색' })).toBeInTheDocument()

  await user.click(screen.getByRole('link', { name: '내가 찜한 책' }))

  expect(screen.getByRole('heading', { name: '내가 찜한 책' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '내가 찜한 책' })).toHaveAttribute('aria-current', 'page')
})
