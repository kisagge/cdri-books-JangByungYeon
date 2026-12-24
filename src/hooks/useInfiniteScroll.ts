import { useEffect, useRef } from 'react'

interface UseInfiniteScrollOptions {
  enabled: boolean
  onReachEnd: () => void
}

/** 반환한 ref를 목록 끝에 두면, 화면에 가까워질 때 onReachEnd를 호출한다. */
export function useInfiniteScroll<T extends Element>({
  enabled,
  onReachEnd,
}: UseInfiniteScrollOptions) {
  const ref = useRef<T>(null)

  // 로딩이 끝나 enabled가 다시 true가 되면 새로 관찰한다.
  // 그래야 추가된 목록이 화면을 다 채우지 못했을 때도 이어서 불러온다.
  useEffect(() => {
    if (!enabled || !ref.current) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) onReachEnd()
      },
      { rootMargin: '300px' },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [enabled, onReachEnd])

  return ref
}
