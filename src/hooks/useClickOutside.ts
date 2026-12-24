import { useEffect, useRef } from 'react'

interface UseClickOutsideOptions {
  enabled: boolean
  onClickOutside: () => void
}

/** 반환한 ref를 연결한 요소의 바깥을 누르면 onClickOutside를 호출한다. */
export function useClickOutside<T extends Element>({
  enabled,
  onClickOutside,
}: UseClickOutsideOptions) {
  const ref = useRef<T>(null)

  useEffect(() => {
    if (!enabled) return
    const handlePointerDown = (event: PointerEvent) => {
      if (!ref.current?.contains(event.target as Node)) onClickOutside()
    }
    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [enabled, onClickOutside])

  return ref
}
