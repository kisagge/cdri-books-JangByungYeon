import { Outlet } from 'react-router'
import { Header } from '@/components/layout/Header'

export function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[992px] px-4 pt-8 pb-20 lg:pt-20">
        <Outlet />
      </main>
    </>
  )
}
