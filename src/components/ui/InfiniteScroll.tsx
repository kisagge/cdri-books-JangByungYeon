import type { ReactNode } from 'react'
import { ErrorState } from '@/components/ui/ErrorState'
import { Loading } from '@/components/ui/Loading'
import { useInfiniteScroll } from '@/hooks/useInfiniteScroll'

interface InfiniteScrollProps {
  children: ReactNode
  hasMore: boolean
  onLoadMore: () => void
  isLoading?: boolean
  /** 값이 있으면 자동 로딩을 멈추고 재시도 버튼을 보여준다. */
  errorMessage?: string
}

export function InfiniteScroll({
  children,
  hasMore,
  onLoadMore,
  isLoading = false,
  errorMessage,
}: InfiniteScrollProps) {
  const endRef = useInfiniteScroll<HTMLDivElement>({
    enabled: hasMore && !isLoading && !errorMessage,
    onReachEnd: onLoadMore,
  })

  return (
    <>
      {children}
      <div ref={endRef} />
      {isLoading ? (
        // 재시도 중에도 이전 에러가 남아 있을 수 있어 로딩을 먼저 확인한다.
        <Loading />
      ) : (
        errorMessage && <ErrorState message={errorMessage} onRetry={onLoadMore} />
      )}
    </>
  )
}
