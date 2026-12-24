import type { RefObject } from 'react'
import { Button } from '@/components/ui/Button'
import { ChevronIcon } from '@/components/ui/icons'

interface DetailToggleButtonProps {
  ref: RefObject<HTMLButtonElement | null>
  title: string
  isExpanded: boolean
  className?: string
  onClick: () => void
}

export function DetailToggleButton({
  ref,
  title,
  isExpanded,
  className,
  onClick,
}: DetailToggleButtonProps) {
  return (
    <Button
      ref={ref}
      variant="gray"
      className={className}
      aria-label={`${title} 상세보기`}
      aria-expanded={isExpanded}
      onClick={onClick}
    >
      상세보기
      <ChevronIcon className={`-mr-2 -ml-1 size-6 text-icon ${isExpanded ? 'rotate-180' : ''}`} />
    </Button>
  )
}
