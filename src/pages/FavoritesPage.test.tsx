import { screen, waitFor, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { useFavoritesStore } from '@/stores/favorites'
import { createBook, createBooks } from '@/test/books'
import { scrollToBottom } from '@/test/intersectionObserver'
import { renderApp } from '@/test/render'
import { mockBookSearch } from '@/test/server'

const setFavorites = (favorites: ReturnType<typeof createBooks>) =>
  useFavoritesStore.setState({ favorites })
const getFavoriteButton = (title: string) => screen.getByRole('button', { name: `${title} 찜하기` })

describe('찜하기 버튼', () => {
  test('검색 결과에서 하트를 눌러 찜하고 다시 눌러 해제한다', async () => {
    mockBookSearch(createBooks(2))
    const user = renderApp('/?query=하루키')
    await screen.findByText('책 1')
    expect(getFavoriteButton('책 1')).toHaveAttribute('aria-pressed', 'false')

    await user.click(getFavoriteButton('책 1'))
    expect(getFavoriteButton('책 1')).toHaveAttribute('aria-pressed', 'true')
    expect(getFavoriteButton('책 2')).toHaveAttribute('aria-pressed', 'false')

    await user.click(getFavoriteButton('책 1'))
    expect(getFavoriteButton('책 1')).toHaveAttribute('aria-pressed', 'false')
  })

  test('펼친 상태에서도 찜 여부를 보여주고 바꿀 수 있다', async () => {
    mockBookSearch([createBook({ title: '책 1' })])
    const user = renderApp('/?query=하루키')
    await screen.findByText('책 1')
    await user.click(getFavoriteButton('책 1'))

    await user.click(screen.getByRole('button', { name: /상세보기$/ }))
    expect(getFavoriteButton('책 1')).toHaveAttribute('aria-pressed', 'true')

    await user.click(getFavoriteButton('책 1'))
    expect(getFavoriteButton('책 1')).toHaveAttribute('aria-pressed', 'false')
    expect(screen.getByText('책 소개')).toBeInTheDocument()
  })
})

describe('내가 찜한 책', () => {
  test('찜한 책이 없으면 0건과 빈 화면을 보여준다', () => {
    renderApp('/favorites')

    expect(screen.getByRole('status')).toHaveTextContent('찜한 책총 0건')
    expect(screen.getByText('찜한 책이 없습니다.')).toBeInTheDocument()
  })

  test('검색 결과에서 찜한 책을 총 건수와 함께 보여준다', async () => {
    mockBookSearch(createBooks(3))
    const user = renderApp('/?query=하루키')
    await screen.findByText('책 1')
    await user.click(getFavoriteButton('책 1'))
    await user.click(getFavoriteButton('책 3'))

    await user.click(screen.getByRole('link', { name: '내가 찜한 책' }))

    expect(screen.getByRole('status')).toHaveTextContent('총 2건')
    const titles = screen
      .getAllByRole('heading', { level: 2 })
      .map((heading) => heading.textContent)
    expect(titles).toEqual(['책 3', '책 1'])
  })

  test('API 결과가 바뀌어도 찜한 시점의 정보를 보여준다', async () => {
    setFavorites([createBook({ title: '책 1', sale_price: 13500 })])
    mockBookSearch([createBook({ title: '책 1', sale_price: 9000 })])
    const user = renderApp('/?query=하루키')
    expect(await screen.findByText('9,000원')).toBeInTheDocument()
    expect(getFavoriteButton('책 1')).toHaveAttribute('aria-pressed', 'true')

    await user.click(screen.getByRole('link', { name: '내가 찜한 책' }))

    expect(screen.getByText('13,500원')).toBeInTheDocument()
  })

  test('해제하면 목록에서 바로 사라지고 건수가 줄어든다', async () => {
    setFavorites(createBooks(2))
    const user = renderApp('/favorites')

    await user.click(getFavoriteButton('책 1'))

    expect(screen.queryByText('책 1')).not.toBeInTheDocument()
    expect(screen.getByText('책 2')).toBeInTheDocument()
    expect(screen.getByRole('status')).toHaveTextContent('총 1건')
  })

  test('10개씩 보여주고 끝까지 스크롤하면 더 보여준다', async () => {
    setFavorites(createBooks(12))
    renderApp('/favorites')
    expect(screen.getByRole('status')).toHaveTextContent('총 12건')
    expect(screen.getAllByRole('listitem')).toHaveLength(10)

    scrollToBottom()

    await waitFor(() => expect(screen.getAllByRole('listitem')).toHaveLength(12))
  })

  test('검색 결과처럼 상세보기와 구매하기를 쓸 수 있다', async () => {
    const book = createBook()
    setFavorites([book])
    const user = renderApp('/favorites')
    const item = within(screen.getByRole('listitem'))
    expect(item.getByRole('link', { name: /구매하기/ })).toHaveAttribute('href', book.url)

    await user.click(item.getByRole('button', { name: /상세보기$/ }))

    expect(screen.getByText(book.contents)).toBeInTheDocument()
  })
})
