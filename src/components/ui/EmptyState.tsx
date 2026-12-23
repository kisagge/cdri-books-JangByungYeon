import { BookIcon } from '@/components/ui/icons'

export function EmptyState({ message }: { message: string }) {
  return (
    <div className="flex flex-col items-center gap-6 pt-30">
      <BookIcon className="size-20" />
      <p className="text-caption text-content-secondary">{message}</p>
    </div>
  )
}
