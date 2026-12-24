import { screen } from '@testing-library/react'
import { afterEach, describe, expect, test, vi } from 'vitest'
import { createBook, createBooks } from '@/test/books'
import { renderApp } from '@/test/render'
import { mockBookSearch } from '@/test/server'

describe('도서 항목', () => {
  test('접힌 상태에서는 할인가를 보여주고 구매 링크를 새 탭으로 연다', async () => {
    const book = createBook()
    mockBookSearch([book])
    renderApp('/?query=하루키')

    expect(await screen.findByText('13,500원')).toBeInTheDocument()
    expect(screen.queryByText('16,000원')).not.toBeInTheDocument()
    expect(screen.queryByText('책 소개')).not.toBeInTheDocument()
    const link = screen.getByRole('link', { name: /구매하기/ })
    expect(link).toHaveAttribute('href', book.url)
    expect(link).toHaveAttribute('target', '_blank')
  })

  test('상세보기를 누르면 책 소개와 원가, 할인가를 펼치고 다시 누르면 접는다', async () => {
    mockBookSearch([createBook()])
    const user = renderApp('/?query=하루키')
    const toggle = await screen.findByRole('button', { name: /상세보기$/ })

    await user.click(toggle)

    expect(screen.getByText('하루키 월드의 빛나는 다이아몬드')).toBeInTheDocument()
    expect(screen.getByText('16,000원').tagName).toBe('DEL')
    expect(screen.getByText('13,500원')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /상세보기$/ })).toHaveAttribute(
      'aria-expanded',
      'true',
    )

    await user.click(screen.getByRole('button', { name: /상세보기$/ }))
    expect(screen.queryByText('책 소개')).not.toBeInTheDocument()
  })

  test('할인가가 없으면 원가만 취소선 없이 보여준다', async () => {
    mockBookSearch([createBook({ sale_price: -1 })])
    const user = renderApp('/?query=하루키')
    await user.click(await screen.findByRole('button', { name: /상세보기$/ }))

    expect(screen.getByText('16,000원').tagName).not.toBe('DEL')
    expect(screen.queryByText('할인가')).not.toBeInTheDocument()
  })

  test('여러 책을 동시에 펼칠 수 있다', async () => {
    mockBookSearch(createBooks(2))
    const user = renderApp('/?query=하루키')
    for (const toggle of await screen.findAllByRole('button', { name: /상세보기$/ })) {
      await user.click(toggle)
    }

    expect(screen.getAllByText('책 소개')).toHaveLength(2)
  })

  test('표지와 가격, 책 소개가 없어도 대체 내용을 보여준다', async () => {
    mockBookSearch([createBook({ thumbnail: '', price: 0, sale_price: -1, contents: '' })])
    const user = renderApp('/?query=하루키')

    expect(await screen.findByRole('img', { name: '표지 없음' })).toBeInTheDocument()
    expect(screen.getByText('가격 정보 없음')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /상세보기$/ }))
    expect(screen.getByText('책 소개가 없습니다.')).toBeInTheDocument()
  })
})

describe('상세보기 애니메이션', () => {
  const HEIGHT = { collapsed: 100, expanded: 345 }

  // jsdom은 레이아웃을 계산하지 않아, 펼침 여부에 따른 높이를 직접 돌려준다.
  const mockHeight = () =>
    vi.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function (
      this: HTMLElement,
    ) {
      return this.textContent?.includes('책 소개') ? HEIGHT.expanded : HEIGHT.collapsed
    })
  afterEach(() => {
    vi.restoreAllMocks()
  })

  test('펼치고 접을 때 바뀌기 전 높이에서 바뀐 높이로 움직인다', async () => {
    mockHeight()
    const animate = vi.spyOn(Element.prototype, 'animate')
    mockBookSearch([createBook()])
    const user = renderApp('/?query=하루키')
    const toggle = await screen.findByRole('button', { name: /상세보기$/ })
    expect(animate).not.toHaveBeenCalled()

    await user.click(toggle)
    await user.click(screen.getByRole('button', { name: /상세보기$/ }))

    // 버튼과 제목까지 깜빡이지 않도록 투명도는 건드리지 않고 높이만 움직인다.
    const keyframes = animate.mock.calls.map(([keyframes]) => keyframes)
    expect(keyframes).toEqual([
      [
        { height: '100px', overflow: 'hidden' },
        { height: '345px', overflow: 'hidden' },
      ],
      [
        { height: '345px', overflow: 'hidden' },
        { height: '100px', overflow: 'hidden' },
      ],
    ])
  })

  test('동작 줄이기를 켠 사용자에게는 움직임 없이 전환한다', async () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: true } as MediaQueryList)
    const animate = vi.spyOn(Element.prototype, 'animate')
    mockBookSearch([createBook()])
    const user = renderApp('/?query=하루키')

    await user.click(await screen.findByRole('button', { name: /상세보기$/ }))

    expect(screen.getByText('책 소개')).toBeInTheDocument()
    expect(animate).not.toHaveBeenCalled()
  })

  test('펼치고 접어도 상세보기 버튼의 포커스를 유지한다', async () => {
    mockBookSearch([createBook()])
    const user = renderApp('/?query=하루키')

    await user.click(await screen.findByRole('button', { name: /상세보기$/ }))
    expect(screen.getByRole('button', { name: /상세보기$/ })).toHaveFocus()

    await user.keyboard('{Enter}')
    expect(screen.queryByText('책 소개')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: /상세보기$/ })).toHaveFocus()
  })
})
