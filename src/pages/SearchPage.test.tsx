import { screen, waitFor, within } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { useSearchHistoryStore } from '@/stores/searchHistory'
import { createBooks } from '@/test/books'
import { scrollToBottom } from '@/test/intersectionObserver'
import { renderApp } from '@/test/render'
import { mockBookSearch, mockBookSearchError, mockBookSearchPending } from '@/test/server'

const getInput = () => screen.getByPlaceholderText('검색어를 입력하세요')
const setHistory = (keywords: string[]) => useSearchHistoryStore.setState({ keywords })

describe('전체 검색', () => {
  test('검색 전에는 0건과 빈 화면을 보여준다', () => {
    renderApp()

    expect(screen.getByRole('status')).toHaveTextContent('도서 검색 결과총 0건')
    expect(screen.getByText('검색된 결과가 없습니다.')).toBeInTheDocument()
  })

  test('Enter를 누르면 검색 결과와 총 건수를 보여준다', async () => {
    const requests = mockBookSearch(createBooks(3))
    const user = renderApp()

    await user.type(getInput(), ' 하루키 {Enter}')

    expect(await screen.findAllByRole('listitem')).toHaveLength(3)
    expect(screen.getByRole('status')).toHaveTextContent('총 3건')
    expect(requests[0].get('query')).toBe('하루키')
    expect(requests[0].has('target')).toBe(false)
  })

  test('검색하는 동안 결과가 들어올 자리에 스켈레톤 10개를 보여준다', async () => {
    mockBookSearchPending()
    renderApp('/?query=하루키')

    expect(await screen.findByRole('progressbar', { name: '불러오는 중' })).toBeInTheDocument()
    expect(screen.getAllByTestId('book-skeleton')).toHaveLength(10)
    expect(screen.queryByText('검색된 결과가 없습니다.')).not.toBeInTheDocument()
  })

  test('돋보기 버튼을 눌러도 검색한다', async () => {
    const requests = mockBookSearch(createBooks(1))
    const user = renderApp()
    await user.type(getInput(), '하루키')

    await user.click(screen.getByRole('button', { name: '검색' }))

    expect(await screen.findByText('책 1')).toBeInTheDocument()
    expect(requests[0].get('query')).toBe('하루키')
  })

  test('검색어 없이 돋보기 버튼을 누르면 입력창으로 이동한다', async () => {
    const user = renderApp()

    await user.click(screen.getByRole('button', { name: '검색' }))

    expect(getInput()).toHaveFocus()
  })

  test('빈 검색어는 무시한다', async () => {
    const requests = mockBookSearch(createBooks(1))
    const user = renderApp()

    await user.type(getInput(), '   {Enter}')

    expect(requests).toHaveLength(0)
    expect(useSearchHistoryStore.getState().keywords).toEqual([])
  })

  test('주소에 담긴 검색어로 바로 검색한다', async () => {
    mockBookSearch(createBooks(1))
    renderApp('/?query=하루키')

    expect(await screen.findByText('책 1')).toBeInTheDocument()
    expect(getInput()).toHaveValue('하루키')
  })

  test('결과가 없으면 빈 화면을 보여준다', async () => {
    mockBookSearch([])
    renderApp('/?query=없는책')

    expect(await screen.findByText('검색된 결과가 없습니다.')).toBeInTheDocument()
  })

  test('실패하면 안내 문구를 보여주고 다시 시도할 수 있다', async () => {
    mockBookSearchError()
    const user = renderApp('/?query=하루키')
    expect(await screen.findByRole('alert')).toHaveTextContent('검색 결과를 불러오지 못했습니다.')

    mockBookSearch(createBooks(1))
    await user.click(screen.getByRole('button', { name: '다시 시도' }))

    expect(await screen.findByText('책 1')).toBeInTheDocument()
  })

  test('다시 시도하는 동안에는 안내 문구 대신 로딩만 보여준다', async () => {
    mockBookSearchError()
    const user = renderApp('/?query=하루키')
    await screen.findByRole('alert')

    mockBookSearchPending()
    await user.click(screen.getByRole('button', { name: '다시 시도' }))

    expect(await screen.findByRole('progressbar')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})

describe('무한 스크롤', () => {
  test('끝까지 스크롤하면 10개씩 더 불러오고 마지막 페이지에서 멈춘다', async () => {
    const requests = mockBookSearch(createBooks(12))
    renderApp('/?query=하루키')
    expect(await screen.findAllByRole('listitem')).toHaveLength(10)

    scrollToBottom()
    await waitFor(() => expect(screen.getAllByRole('listitem')).toHaveLength(12))

    scrollToBottom()
    expect(requests.map((params) => params.get('page'))).toEqual(['1', '2'])
    expect(requests[0].get('size')).toBe('10')
  })

  test('추가로 불러오는 동안 기존 목록 아래에 스켈레톤을 보여준다', async () => {
    mockBookSearch(createBooks(12))
    renderApp('/?query=하루키')
    await screen.findAllByRole('listitem')

    mockBookSearchPending()
    scrollToBottom()

    expect(await screen.findAllByTestId('book-skeleton')).toHaveLength(3)
    expect(screen.getAllByRole('listitem')).toHaveLength(10)
  })

  test('추가 로딩이 실패해도 기존 결과를 유지하고 다시 시도할 수 있다', async () => {
    mockBookSearch(createBooks(12))
    const user = renderApp('/?query=하루키')
    await screen.findAllByRole('listitem')

    mockBookSearchError()
    scrollToBottom()
    expect(await screen.findByRole('alert')).toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(10)

    mockBookSearch(createBooks(12))
    await user.click(screen.getByRole('button', { name: '다시 시도' }))
    await waitFor(() => expect(screen.getAllByRole('listitem')).toHaveLength(12))
  })

  test('추가 로딩을 다시 시도하는 동안에는 안내 문구 대신 로딩만 보여준다', async () => {
    mockBookSearch(createBooks(12))
    const user = renderApp('/?query=하루키')
    await screen.findAllByRole('listitem')
    mockBookSearchError()
    scrollToBottom()
    await screen.findByRole('alert')

    mockBookSearchPending()
    await user.click(screen.getByRole('button', { name: '다시 시도' }))

    expect(await screen.findByRole('progressbar')).toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(screen.getAllByRole('listitem')).toHaveLength(10)
  })

  test('다른 화면에 다녀와도 불러온 페이지를 다시 요청하지 않는다', async () => {
    const requests = mockBookSearch(createBooks(12))
    const user = renderApp('/?query=하루키')
    await screen.findAllByRole('listitem')
    scrollToBottom()
    await waitFor(() => expect(screen.getAllByRole('listitem')).toHaveLength(12))

    await user.click(screen.getByRole('link', { name: '내가 찜한 책' }))
    await user.click(screen.getByRole('link', { name: '도서 검색' }))
    await user.type(screen.getByPlaceholderText('검색어를 입력하세요'), '하루키{Enter}')

    expect(await screen.findAllByRole('listitem')).toHaveLength(12)
    await new Promise((resolve) => setTimeout(resolve, 50))
    expect(requests).toHaveLength(2)
  })

  test('페이지 사이에 중복된 책은 한 번만 보여준다', async () => {
    const books = createBooks(11)
    mockBookSearch([...books, books[0]])
    renderApp('/?query=하루키')
    await screen.findAllByRole('listitem')

    scrollToBottom()

    await waitFor(() => expect(screen.getAllByRole('listitem')).toHaveLength(11))
  })
})

describe('검색 기록', () => {
  const getHistory = () => screen.getByRole('list', { name: '검색 기록' })

  test('검색하면 기록에 저장하고 검색창을 누르면 보여준다', async () => {
    mockBookSearch([])
    const user = renderApp()
    await user.type(getInput(), '하루키{Enter}')
    expect(screen.queryByRole('list', { name: '검색 기록' })).not.toBeInTheDocument()

    await user.click(getInput())

    expect(within(getHistory()).getByRole('button', { name: '하루키' })).toBeInTheDocument()
  })

  test('기록을 누르면 바로 검색한다', async () => {
    const requests = mockBookSearch(createBooks(1))
    setHistory(['노르웨이 숲', '하루키'])
    const user = renderApp()
    await user.click(getInput())

    await user.click(within(getHistory()).getByRole('button', { name: '하루키' }))

    expect(await screen.findByText('책 1')).toBeInTheDocument()
    expect(requests[0].get('query')).toBe('하루키')
    expect(getInput()).toHaveValue('하루키')
    expect(useSearchHistoryStore.getState().keywords).toEqual(['하루키', '노르웨이 숲'])
  })

  test('X를 누르면 그 기록만 지우고 목록은 열어 둔다', async () => {
    setHistory(['노르웨이 숲', '하루키'])
    const user = renderApp()
    await user.click(getInput())

    await user.click(screen.getByRole('button', { name: '하루키 삭제' }))

    expect(within(getHistory()).getAllByRole('listitem')).toHaveLength(1)
    expect(getInput()).toHaveFocus()
  })

  test('검색창 밖을 누르거나 Esc를 누르면 닫힌다', async () => {
    setHistory(['하루키'])
    const user = renderApp()

    await user.click(getInput())
    await user.click(screen.getByRole('heading', { name: '도서 검색' }))
    expect(screen.queryByRole('list', { name: '검색 기록' })).not.toBeInTheDocument()

    await user.click(getInput())
    expect(getHistory()).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(screen.queryByRole('list', { name: '검색 기록' })).not.toBeInTheDocument()
  })
})
