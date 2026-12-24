import { useLocation } from 'react-router'
import { AdvancedSearch } from '@/components/search/AdvancedSearch'
import { SearchBar } from '@/components/search/SearchBar'
import { PageTitle } from '@/components/ui/PageTitle'
import { useSearchCondition } from '@/hooks/useSearchCondition'
import { SearchResult } from '@/pages/SearchResult'
import { useSearchHistoryStore } from '@/stores/searchHistory'

export function SearchPage() {
  const { key } = useLocation()
  const [{ query, target }, setCondition] = useSearchCondition()
  const { keywords, addKeyword, removeKeyword } = useSearchHistoryStore()

  const handleSearch = (keyword: string) => {
    addKeyword(keyword)
    setCondition({ query: keyword })
  }

  return (
    <>
      <PageTitle>도서 검색</PageTitle>
      <div className="mt-4 flex items-center gap-4 lg:mt-7">
        {/* 검색하거나 뒤로 가면 key가 바뀌어 입력창이 현재 검색 조건으로 초기화된다. */}
        <SearchBar
          key={key}
          defaultValue={target ? '' : query}
          history={keywords}
          onSearch={handleSearch}
          onRemoveHistory={removeKeyword}
        />
        <AdvancedSearch
          defaultTarget={target}
          defaultQuery={target ? query : ''}
          onSearch={(query, target) => setCondition({ query, target })}
        />
      </div>
      <section className="mt-6 lg:mt-7.25" aria-label="검색 결과">
        <SearchResult query={query} target={target} />
      </section>
    </>
  )
}
