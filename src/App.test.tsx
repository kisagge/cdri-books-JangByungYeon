import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import { expect, test } from 'vitest'
import { App } from '@/App'

test('헤더 메뉴로 도서 검색과 내가 찜한 책 화면을 오간다', async () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  )
  expect(screen.getByRole('heading', { name: '도서 검색' })).toBeInTheDocument()

  await userEvent.click(screen.getByRole('link', { name: '내가 찜한 책' }))

  expect(screen.getByRole('heading', { name: '내가 찜한 책' })).toBeInTheDocument()
  expect(screen.getByRole('link', { name: '내가 찜한 책' })).toHaveAttribute('aria-current', 'page')
})
