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
    if (!keyword) {
      inputRef.current?.focus()
      return
    }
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
        <div className="flex h-[50px] items-center">
          <input
            ref={inputRef}
            value={value}
            placeholder="검색어를 입력하세요"
            aria-label="검색어"
            autoComplete="off"
            enterKeyHint="search"
            className="h-full min-w-0 flex-1 pr-3 text-caption outline-none placeholder:text-content-subtitle"
            onChange={(event) => setValue(event.target.value)}
            onFocus={() => setIsOpen(true)}
            onClick={() => setIsOpen(true)}
          />
          {/* 입력한 뒤 이어서 누를 수 있도록, 화면에서는 왼쪽에 있지만 순서는 입력창 다음에 둔다. */}
          <button type="submit" aria-label="검색" className="order-first h-full pr-3.5 pl-3">
            <SearchIcon className="size-6.5" />
          </button>
        </div>
        {isOpen && history.length > 0 && (
          <SearchHistoryList keywords={history} onSelect={search} onRemove={handleRemove} />
        )}
      </div>
    </form>
  )
}
