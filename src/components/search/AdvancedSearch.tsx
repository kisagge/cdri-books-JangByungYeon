import { useRef, useState } from 'react'
import type { SearchTarget } from '@/api/books'
import { AdvancedSearchForm } from '@/components/search/AdvancedSearchForm'
import { Button } from '@/components/ui/Button'
import { CloseIcon } from '@/components/ui/icons'
import { useClickOutside } from '@/hooks/useClickOutside'

interface AdvancedSearchProps {
  defaultTarget?: SearchTarget
  defaultQuery: string
  onSearch: (query: string, target: SearchTarget) => void
}

export function AdvancedSearch({ defaultTarget, defaultQuery, onSearch }: AdvancedSearchProps) {
  const [isOpen, setIsOpen] = useState(false)
  const openButtonRef = useRef<HTMLButtonElement>(null)
  const containerRef = useClickOutside<HTMLDivElement>({
    enabled: isOpen,
    onClickOutside: () => setIsOpen(false),
  })

  const close = () => {
    setIsOpen(false)
    openButtonRef.current?.focus()
  }

  return (
    <div
      ref={containerRef}
      className="relative shrink-0"
      onKeyDown={(event) => event.key === 'Escape' && close()}
    >
      <Button
        ref={openButtonRef}
        variant="outline"
        size="sm"
        className="w-18"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
      >
        상세검색
      </Button>
      {isOpen && (
        <div
          role="dialog"
          aria-label="상세검색"
          className="absolute top-full right-0 z-20 mt-4 w-[min(360px,calc(100vw-32px))] rounded-lg bg-white px-6 pt-9 pb-9 shadow-[0_4px_14px_6px_rgb(151_151_151/0.15)] lg:right-1/2 lg:translate-x-1/2"
        >
          <button
            type="button"
            aria-label="닫기"
            className="absolute top-0 right-0 p-[9px]"
            onClick={close}
          >
            <CloseIcon className="size-4.5 text-icon" />
          </button>
          <AdvancedSearchForm
            defaultTarget={defaultTarget}
            defaultQuery={defaultQuery}
            onSubmit={(query, target) => {
              close()
              onSearch(query, target)
            }}
          />
        </div>
      )}
    </div>
  )
}
