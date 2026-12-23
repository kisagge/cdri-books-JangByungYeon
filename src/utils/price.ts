import type { Book } from '@/api/books'

interface BookPrice {
  original: number | null
  discounted: number | null
}

/** 카카오 API는 가격 정보가 없을 때 정가를 0, 판매가를 -1로 내려준다. */
export function getBookPrice({ price, sale_price }: Pick<Book, 'price' | 'sale_price'>): BookPrice {
  if (price <= 0) {
    return { original: sale_price > 0 ? sale_price : null, discounted: null }
  }
  const isDiscounted = sale_price > 0 && sale_price < price
  return { original: price, discounted: isDiscounted ? sale_price : null }
}

export function formatPrice(price: number) {
  return `${price.toLocaleString('ko-KR')}원`
}
