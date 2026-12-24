import { type KeyboardEvent, useRef, useState } from 'react'
import { ChevronIcon } from '@/components/ui/icons'
import { useClickOutside } from '@/hooks/useClickOutside'

interface SelectProps<T extends string> {
  label: string
  options: { value: T; label: string }[]
  value: T
  onChange: (value: T) => void
  className?: string
}

/** 펼치면 현재 값을 제외한 나머지 선택지만 보여준다. */
export function Select<T extends string>({
  label,
  options,
  value,
  onChange,
  className = '',
}: SelectProps<T>) {
  const [isOpen, setIsOpen] = useState(false)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const containerRef = useClickOutside<HTMLDivElement>({
    enabled: isOpen,
    onClickOutside: () => setIsOpen(false),
  })
  const selectedLabel = options.find((option) => option.value === value)?.label

  const close = () => {
    setIsOpen(false)
    triggerRef.current?.focus()
  }

  const handleKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || !isOpen) return
    // 목록만 닫고, 이 컴포넌트를 감싼 팝업은 닫히지 않게 한다.
    event.stopPropagation()
    close()
  }

  return (
    <div ref={containerRef} className={`relative ${className}`} onKeyDown={handleKeyDown}>
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${label}: ${selectedLabel}`}
        aria-expanded={isOpen}
        className="flex h-9 w-full items-center justify-between border-b border-gray px-2 text-body2-bold"
        onClick={() => setIsOpen((prev) => !prev)}
      >
        {selectedLabel}
        <ChevronIcon className="size-3.5 text-icon" />
      </button>
      {isOpen && (
        <ul
          aria-label={`${label} 목록`}
          className="absolute inset-x-0 top-full z-10 mt-1.5 bg-white shadow-[0_0_4px_rgb(0_0_0/0.25)]"
        >
          {options
            .filter((option) => option.value !== value)
            .map((option) => (
              <li key={option.value}>
                <button
                  type="button"
                  className="h-7.5 w-full px-2 text-left text-body2 text-content-subtitle hover:bg-light-gray"
                  onClick={() => {
                    onChange(option.value)
                    close()
                  }}
                >
                  {option.label}
                </button>
              </li>
            ))}
        </ul>
      )}
    </div>
  )
}
