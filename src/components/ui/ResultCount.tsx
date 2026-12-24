import { Skeleton } from '@/components/ui/Skeleton'

interface ResultCountProps {
  label: string
  count: number
  isLoading?: boolean
}

/** 스크린 리더는 이미 있던 알림 영역의 변화만 읽어 주므로, 로딩 중에도 영역을 유지한다. */
export function ResultCount({ label, count, isLoading = false }: ResultCountProps) {
  return (
    <div role="status" className="flex gap-4 text-caption">
      {isLoading ? (
        <div className="motion-safe:animate-fade-in-delayed">
          <Skeleton className="h-4 w-40" />
        </div>
      ) : (
        <>
          <span>{label}</span>
          <span>
            총 <span className="text-primary">{count.toLocaleString('ko-KR')}</span>건
          </span>
        </>
      )}
    </div>
  )
}
