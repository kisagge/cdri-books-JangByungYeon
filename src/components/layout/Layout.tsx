import { useRef } from 'react'
import { Outlet } from 'react-router'
import { Header } from '@/components/layout/Header'

export function Layout() {
  const mainRef = useRef<HTMLElement>(null)

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-30 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:text-body2"
        onClick={(event) => {
          // 주소에 #main이 남아 검색 조건과 섞이지 않도록 포커스만 옮긴다.
          event.preventDefault()
          mainRef.current?.focus()
        }}
      >
        본문 바로가기
      </a>
      <Header />
      <main
        ref={mainRef}
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-[992px] px-4 pt-8 pb-20 outline-none lg:pt-20"
      >
        <Outlet />
      </main>
    </>
  )
}
