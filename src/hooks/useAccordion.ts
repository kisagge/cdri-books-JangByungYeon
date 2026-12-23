import { useLayoutEffect, useRef, useState } from 'react'

const TIMING: KeyframeAnimationOptions = { duration: 200, easing: 'ease-out' }

/**
 * 펼침 상태를 관리하고, 상태가 바뀌면 container의 높이를 부드럽게 바꾼다.
 * 펼칠 때만 내용을 그리면 CSS로는 높이를 이어 줄 수 없어, 바뀌기 전후의 높이를 재서 움직인다.
 */
export function useAccordion<T extends HTMLElement>() {
  const [isExpanded, setIsExpanded] = useState(false)
  const containerRef = useRef<T>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const previousHeight = useRef<number>(null)
  const animation = useRef<Animation>(null)

  const toggle = () => {
    // 움직이는 도중에 다시 누르면 현재 높이에서 이어서 움직인다.
    previousHeight.current = containerRef.current?.offsetHeight ?? null
    setIsExpanded((prev) => !prev)
  }

  useLayoutEffect(() => {
    const container = containerRef.current
    const from = previousHeight.current
    if (!container || from === null) return

    // 펼침 상태에 따라 버튼이 새로 그려지므로 포커스를 돌려놓는다.
    triggerRef.current?.focus({ preventScroll: true })

    animation.current?.cancel()
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const to = container.offsetHeight
    animation.current = container.animate(
      [
        { height: `${from}px`, overflow: 'hidden' },
        { height: `${to}px`, overflow: 'hidden' },
      ],
      TIMING,
    )
    container.firstElementChild?.animate([{ opacity: 0 }, { opacity: 1 }], TIMING)
  }, [isExpanded])

  return { containerRef, triggerRef, isExpanded, toggle }
}
