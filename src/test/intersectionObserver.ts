import { act } from '@testing-library/react'

const observers = new Set<MockIntersectionObserver>()

/** jsdom에는 IntersectionObserver가 없어 스크롤을 직접 재현한다. */
export class MockIntersectionObserver {
  private callback: IntersectionObserverCallback

  constructor(callback: IntersectionObserverCallback) {
    this.callback = callback
  }

  observe() {
    observers.add(this)
  }

  unobserve() {}

  disconnect() {
    observers.delete(this)
  }

  notify() {
    this.callback(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      this as unknown as IntersectionObserver,
    )
  }
}

export function scrollToBottom() {
  act(() => [...observers].forEach((observer) => observer.notify()))
}
