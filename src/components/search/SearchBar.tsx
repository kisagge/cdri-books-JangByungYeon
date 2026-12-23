import { type FocusEvent, type FormEvent, useRef, useState } from 'react'
import { SearchHistoryList } from '@/components/search/SearchHistoryList'
import { SearchIcon } from '@/components/ui/icons'

interface SearchBarProps {
  defaultValue: string
  history: string[]
  onSearch: (keyword: string) => void
  onRemoveHistory: (keyword: string) => void
}

export function SearchBar({ defaultValue, history, onSearch, onRemoveHistory }: SearchBarProps) {
  const [value, setValue] = useState(defaultValue)
  const [isOpen, setIsOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const search = (input: string) => {
    const keyword = input.trim()
    if (!keyword) return
    setValue(keyword)
    setIsOpen(false)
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
    onRemoveHistory(keyword)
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
        <label className="flex h-[50px] items-center gap-3.5 px-3">
          <SearchIcon className="size-6.5 shrink-0" />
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
        {isOpen && history.length > 0 && (
          <SearchHistoryList keywords={history} onSelect={search} onRemove={handleRemove} />
        )}
      </div>
    </form>
  )
}
