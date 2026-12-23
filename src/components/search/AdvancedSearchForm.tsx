import { type FormEvent, useState } from 'react'
import { SEARCH_TARGETS, type SearchTarget } from '@/api/books'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'

const TARGET_LABELS: Record<SearchTarget, string> = {
  title: '제목',
  person: '저자명',
  publisher: '출판사',
}
const TARGET_OPTIONS = SEARCH_TARGETS.map((value) => ({ value, label: TARGET_LABELS[value] }))

interface AdvancedSearchFormProps {
  defaultTarget?: SearchTarget
  defaultQuery: string
  onSubmit: (query: string, target: SearchTarget) => void
}

export function AdvancedSearchForm({
  defaultTarget = 'title',
  defaultQuery,
  onSubmit,
}: AdvancedSearchFormProps) {
  const [target, setTarget] = useState(defaultTarget)
  const [query, setQuery] = useState(defaultQuery)

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (trimmed) onSubmit(trimmed, target)
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex gap-1">
        <Select
          label="검색 조건"
          options={TARGET_OPTIONS}
          value={target}
          onChange={setTarget}
          className="w-25 shrink-0"
        />
        <input
          autoFocus
          value={query}
          placeholder="검색어 입력"
          aria-label="상세 검색어"
          autoComplete="off"
          enterKeyHint="search"
          className="h-9 min-w-0 flex-1 border-b border-primary px-2.5 text-body2 outline-none placeholder:text-content-subtitle"
          onChange={(event) => setQuery(event.target.value)}
        />
      </div>
      <Button type="submit" size="sm" className="mt-4 w-full">
        검색하기
      </Button>
    </form>
  )
}
