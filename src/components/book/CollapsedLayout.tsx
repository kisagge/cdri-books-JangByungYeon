import type { ReactNode } from 'react'

interface CollapsedLayoutProps {
  cover: ReactNode
  titleAndAuthors: ReactNode
  price: ReactNode
  actions: ReactNode
}

/** 접힌 도서 항목의 배치. 로딩 전후로 위치가 어긋나지 않도록 스켈레톤과 함께 쓴다. */
export function CollapsedLayout({ cover, titleAndAuthors, price, actions }: CollapsedLayoutProps) {
  return (
    <div className="flex flex-wrap items-center gap-4 py-4 sm:flex-nowrap lg:h-[99px] lg:gap-0 lg:py-0 lg:pt-px lg:pr-4 lg:pl-12">
      <div className="relative h-17 w-12 shrink-0">{cover}</div>
      <div className="min-w-0 flex-1 lg:ml-12 lg:flex lg:items-center">
        {titleAndAuthors}
        <div className="mt-1 lg:mx-14 lg:mt-0 lg:shrink-0">{price}</div>
      </div>
      <div className="flex w-full gap-2 *:flex-1 sm:w-auto sm:shrink-0 sm:*:w-[115px] sm:*:flex-none">
        {actions}
      </div>
    </div>
  )
}
