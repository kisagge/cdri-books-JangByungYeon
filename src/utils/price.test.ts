import { describe, expect, test } from 'vitest'
import { formatPrice, getBookPrice } from '@/utils/price'

describe('getBookPrice', () => {
  test('판매가가 정가보다 낮으면 할인가로 본다', () => {
    expect(getBookPrice({ price: 16000, sale_price: 13500 })).toEqual({
      original: 16000,
      discounted: 13500,
    })
  })

  test('판매가가 -1이면 할인가가 없다', () => {
    expect(getBookPrice({ price: 16000, sale_price: -1 })).toEqual({
      original: 16000,
      discounted: null,
    })
  })

  test('판매가가 정가와 같으면 할인가가 없다', () => {
    expect(getBookPrice({ price: 16000, sale_price: 16000 }).discounted).toBeNull()
  })

  test('정가가 0이면 판매가를 정가로 쓴다', () => {
    expect(getBookPrice({ price: 0, sale_price: 9000 })).toEqual({
      original: 9000,
      discounted: null,
    })
  })

  test('정가와 판매가가 모두 없으면 가격이 없다', () => {
    expect(getBookPrice({ price: 0, sale_price: -1 })).toEqual({
      original: null,
      discounted: null,
    })
  })
})

test('formatPrice는 천 단위 구분 기호와 원을 붙인다', () => {
  expect(formatPrice(13500)).toBe('13,500원')
})
