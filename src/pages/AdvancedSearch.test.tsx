import { screen, waitFor } from '@testing-library/react'
import { describe, expect, test } from 'vitest'
import { useSearchHistoryStore } from '@/stores/searchHistory'
import { createBooks } from '@/test/books'
import { renderApp } from '@/test/render'
import { mockBookSearch } from '@/test/server'

const getMainInput = () => screen.getByPlaceholderText('검색어를 입력하세요')
const getInput = () => screen.getByPlaceholderText('검색어 입력')
const getOpenButton = () => screen.getByRole('button', { name: '상세검색' })
const getTargetSelect = () => screen.getByRole('button', { name: /^검색 조건/ })
const queryPopup = () => screen.queryByRole('dialog', { name: '상세검색' })

describe('상세 검색 팝업', () => {
  test('상세검색 버튼으로 열고 X 버튼으로 닫는다', async () => {
    const user = renderApp()
    expect(queryPopup()).not.toBeInTheDocument()

    await user.click(getOpenButton())
    expect(queryPopup()).toBeInTheDocument()
    expect(getInput()).toHaveFocus()

    await user.click(screen.getByRole('button', { name: '닫기' }))
    expect(queryPopup()).not.toBeInTheDocument()
    expect(getOpenButton()).toHaveFocus()
  })

  test('팝업 밖을 누르면 닫힌다', async () => {
    const user = renderApp()
    await user.click(getOpenButton())

    await user.click(screen.getByRole('heading', { name: '도서 검색' }))

    expect(queryPopup()).not.toBeInTheDocument()
  })

  test('제목이 기본 조건이고, 목록에는 선택하지 않은 조건만 보여준다', async () => {
    const user = renderApp()
    await user.click(getOpenButton())
    expect(getTargetSelect()).toHaveTextContent('제목')

    await user.click(getTargetSelect())
    expect(screen.getByRole('button', { name: '저자명' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: '출판사' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: '제목' })).not.toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: '저자명' }))
    expect(getTargetSelect()).toHaveTextContent('저자명')
    expect(screen.queryByRole('button', { name: '출판사' })).not.toBeInTheDocument()
  })

  test('Esc를 누르면 조건 목록, 팝업 순서로 닫는다', async () => {
    const user = renderApp()
    await user.click(getOpenButton())
    await user.click(getTargetSelect())

    await user.keyboard('{Escape}')
    expect(screen.queryByRole('button', { name: '저자명' })).not.toBeInTheDocument()
    expect(queryPopup()).toBeInTheDocument()

    await user.keyboard('{Escape}')
    expect(queryPopup()).not.toBeInTheDocument()
  })
})

describe('상세 검색 실행', () => {
  test.each([
    ['제목', 'title'],
    ['저자명', 'person'],
    ['출판사', 'publisher'],
  ])('%s 조건은 target=%s로 요청하고 팝업을 닫는다', async (label, target) => {
    const requests = mockBookSearch(createBooks(1))
    const user = renderApp()
    await user.click(getOpenButton())
    if (label !== '제목') {
      await user.click(getTargetSelect())
      await user.click(screen.getByRole('button', { name: label }))
    }

    await user.type(getInput(), ' 민음사 ')
    await user.click(screen.getByRole('button', { name: '검색하기' }))

    expect(await screen.findByText('책 1')).toBeInTheDocument()
    expect(queryPopup()).not.toBeInTheDocument()
    expect(requests).toHaveLength(1)
    expect(requests[0].get('query')).toBe('민음사')
    expect(requests[0].get('target')).toBe(target)
  })

  test.each([
    ['빈 값', ''],
    ['공백', '   '],
  ])('%s이면 검색하지 않고 입력창에 안내 문구를 보여준다', async (_, value) => {
    const requests = mockBookSearch(createBooks(1))
    const user = renderApp()
    await user.click(getOpenButton())
    if (value) await user.type(getInput(), value)

    await user.click(screen.getByRole('button', { name: '검색하기' }))

    expect(requests).toHaveLength(0)
    expect(queryPopup()).toBeInTheDocument()
    expect(screen.getByRole('alert')).toHaveTextContent('검색어를 입력해 주세요.')
    expect(getInput()).toHaveFocus()
    expect(getInput()).toBeInvalid()
  })

  test('다시 입력하면 안내 문구가 사라진다', async () => {
    const user = renderApp()
    await user.click(getOpenButton())
    await user.click(screen.getByRole('button', { name: '검색하기' }))
    expect(screen.getByRole('alert')).toBeInTheDocument()

    await user.type(getInput(), '하')

    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
    expect(getInput()).toBeValid()
  })

  test('검색 기록에는 저장하지 않는다', async () => {
    mockBookSearch(createBooks(1))
    const user = renderApp()
    await user.click(getOpenButton())
    await user.type(getInput(), '하루키{Enter}')
    await screen.findByText('책 1')

    expect(useSearchHistoryStore.getState().keywords).toEqual([])
  })

  test('주소에 알 수 없는 조건이 있으면 전체 검색으로 처리한다', async () => {
    const requests = mockBookSearch(createBooks(1))
    renderApp('/?query=하루키&target=unknown')
    await screen.findByText('책 1')

    expect(requests[0].has('target')).toBe(false)
    expect(getMainInput()).toHaveValue('하루키')
  })
})

describe('전체 검색과 상세 검색은 동시에 적용되지 않는다', () => {
  test('상세 검색을 하면 전체 검색어를 초기화한다', async () => {
    mockBookSearch(createBooks(1))
    const user = renderApp('/?query=하루키')
    await screen.findByText('책 1')
    await user.click(getOpenButton())
    await user.type(getInput(), '민음사{Enter}')

    await waitFor(() => expect(getMainInput()).toHaveValue(''))
  })

  test('입력만 하고 검색하지 않은 전체 검색어도 초기화한다', async () => {
    mockBookSearch(createBooks(1))
    const user = renderApp('/?query=민음사&target=title')
    await user.type(getMainInput(), '하루키')
    await user.click(getOpenButton())
    await user.click(screen.getByRole('button', { name: '검색하기' }))

    await waitFor(() => expect(getMainInput()).toHaveValue(''))
  })

  test('전체 검색을 하면 상세 검색 조건을 초기화한다', async () => {
    const requests = mockBookSearch(createBooks(1))
    const user = renderApp('/?query=민음사&target=publisher')
    await user.click(getOpenButton())
    expect(getTargetSelect()).toHaveTextContent('출판사')
    expect(getInput()).toHaveValue('민음사')

    await user.type(getMainInput(), '하루키{Enter}')
    await waitFor(() => expect(requests.at(-1)?.get('query')).toBe('하루키'))
    expect(requests.at(-1)?.has('target')).toBe(false)

    await user.click(getOpenButton())
    expect(getTargetSelect()).toHaveTextContent('제목')
    expect(getInput()).toHaveValue('')
  })
})
