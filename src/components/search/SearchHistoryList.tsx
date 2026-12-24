import { CloseIcon } from '@/components/ui/icons'

interface SearchHistoryListProps {
  keywords: string[]
  onSelect: (keyword: string) => void
  onRemove: (keyword: string) => void
}

export function SearchHistoryList({ keywords, onSelect, onRemove }: SearchHistoryListProps) {
  return (
    // Safari는 버튼을 눌러도 포커스를 주지 않아, 입력창이 blur되며 목록이 먼저 닫히는 것을 막는다.
    <ul
      aria-label="검색 기록"
      className="pt-[7px] pb-4"
      onMouseDown={(event) => event.preventDefault()}
    >
      {keywords.map((keyword) => (
        <li
          key={keyword}
          className="flex h-10 text-content-subtitle transition-colors hover:bg-gray/50 hover:text-content-primary"
        >
          <button
            type="button"
            className="min-w-0 flex-1 truncate pl-[52px] text-left text-caption"
            onClick={() => onSelect(keyword)}
          >
            {keyword}
          </button>
          <button
            type="button"
            aria-label={`${keyword} 삭제`}
            className="pr-6 pl-4"
            onClick={() => onRemove(keyword)}
          >
            <CloseIcon className="size-6 text-black" />
          </button>
        </li>
      ))}
    </ul>
  )
}
