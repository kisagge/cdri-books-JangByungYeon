import { Button } from '@/components/ui/Button'

interface ErrorStateProps {
  message: string
  onRetry: () => void
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div role="alert" className="flex flex-col items-center gap-6 py-10">
      <p className="text-caption text-content-secondary">{message}</p>
      <Button variant="gray" className="w-30" onClick={() => onRetry()}>
        다시 시도
      </Button>
    </div>
  )
}
