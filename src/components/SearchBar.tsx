import { type FocusEvent, type FormEvent, useRef, useState } from 'react'
import { CloseIcon, SearchIcon } from '@/components/icons'
import { useSearchHistoryStore } from '@/stores/searchHistory'

interface SearchBarProps {
  defaultValue: string
  onSearch: (keyword: string) => void
}

export function SearchBar({ defaultValue, onSearch }: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const { keywords, addKeyword, removeKeyword } = useSearchHistoryStore()
  const isHistoryVisible = isOpen && keywords.length > 0

  const search = (input: string) => {
    const keyword = input.trim()
    if (!keyword) return
    setValue(keyword)
    setIsOpen(false)
    addKeyword(keyword)
    onSearch(keyword)
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    search(value)
  }

  const handleBlur = (event: FocusEvent<HTMLFormElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setIsOpen(false)
  }

  const handleRemove = (keyword: string) => {
    removeKeyword(keyword)
    inputRef.current?.focus()
  }

  return (
    <form
      role="search"
      className="relative h-[50px] w-full max-w-[480px]"
      onSubmit={handleSubmit}
      onBlur={handleBlur}
      onKeyDown={(event) => event.key === 'Escape' && setIsOpen(false)}
    >
      <div className="absolute inset-x-0 top-0 z-10 rounded-[25px] bg-light-gray">
        <label className="flex h-[50px] items-center gap-3 px-3">
          <SearchIcon className="size-7 shrink-0" />
          <input
            ref={inputRef}
            value={value}
            placeholder="검색어를 입력하세요"
            aria-label="검색어"
            autoComplete="off"
            enterKeyHint="search"
            className="h-full min-w-0 flex-1 text-caption outline-none placeholder:text-content-subtitle"
            onChange={(event) => setValue(event.target.value)}
            onFocus={() => setIsOpen(true)}
            onClick={() => setIsOpen(true)}
          />
        </label>
        {isHistoryVisible && (
          // Safari는 버튼을 눌러도 포커스를 주지 않아, 입력창이 blur되며 목록이 먼저 닫히는 것을 막는다.
          <ul
            aria-label="검색 기록"
            className="pr-6 pb-5 pl-[52px]"
            onMouseDown={(event) => event.preventDefault()}
          >
            {keywords.map((keyword) => (
              <li key={keyword} className="flex h-10 items-center gap-4 text-content-subtitle">
                <button
                  type="button"
                  className="h-full min-w-0 flex-1 truncate text-left text-caption"
                  onClick={() => search(keyword)}
                >
                  {keyword}
                </button>
                <button type="button" aria-label={`${keyword} 삭제`} onClick={() => handleRemove(keyword)}>
                  <CloseIcon className="size-6 text-black" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </form>
  )
}
