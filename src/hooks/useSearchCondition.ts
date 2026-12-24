import { useSearchParams } from 'react-router'
import { type BookSearchCondition, SEARCH_TARGETS } from '@/api/books'

/**
 * 검색 조건을 주소에 두어 새로고침, 뒤로 가기, 링크 공유에도 결과가 유지되게 한다.
 * target이 있으면 상세 검색, 없으면 전체 검색이므로 두 검색은 동시에 적용되지 않는다.
 */
export function useSearchCondition() {
  const [searchParams, setSearchParams] = useSearchParams()

  const condition: BookSearchCondition = {
    query: searchParams.get('query')?.trim() ?? '',
    target: SEARCH_TARGETS.find((target) => target === searchParams.get('target')),
  }
  const setCondition = ({ query, target }: BookSearchCondition) =>
    setSearchParams(target ? { query, target } : { query })

  return [condition, setCondition] as const
}
