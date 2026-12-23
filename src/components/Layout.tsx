import { Outlet } from 'react-router'
import { Header } from '@/components/Header'

export function Layout() {
  return (
    <>
      <Header />
      <main className="mx-auto w-full max-w-[960px] pt-20 pb-20">
        <Outlet />
      </main>
    </>
  )
}
