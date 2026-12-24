import { type FormEvent, useId, useRef, useState } from 'react'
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
  const [hasError, setHasError] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const errorId = useId()

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) {
      setHasError(true)
      inputRef.current?.focus()
      return
    }
    onSubmit(trimmed, target)
  }

  return (
    <form className="relative" onSubmit={handleSubmit}>
      <div className="flex gap-1">
        <Select
          label="검색 조건"
          options={TARGET_OPTIONS}
          value={target}
          onChange={setTarget}
          className="w-25 shrink-0"
        />
        <input
          ref={inputRef}
          autoFocus
          value={query}
          placeholder="검색어 입력"
          aria-label="상세 검색어"
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          autoComplete="off"
          enterKeyHint="search"
          className="h-9 min-w-0 flex-1 border-b border-primary px-2.5 text-body2 outline-none placeholder:text-content-subtitle aria-invalid:border-red"
          onChange={(event) => {
            setQuery(event.target.value)
            setHasError(false)
          }}
        />
      </div>
      {/* 입력창과 버튼 사이 여백에 겹쳐 놓아 팝업 크기가 바뀌지 않게 한다. */}
      {hasError && (
        <p
          id={errorId}
          role="alert"
          className="absolute top-[39px] left-[114px] text-small text-error"
        >
          검색어를 입력해 주세요.
        </p>
      )}
      <Button type="submit" size="sm" className="mt-4 w-full">
        검색하기
      </Button>
    </form>
  )
}
