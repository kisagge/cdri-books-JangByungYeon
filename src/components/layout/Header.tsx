import { Link, NavLink } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/favorites', label: '내가 찜한 책' },
]

export function Header() {
  return (
    <header className="mx-auto flex h-16 w-full max-w-[1632px] items-center justify-between px-4 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr]">
      <Link to="/" className="text-caption font-bold sm:text-title1">
        CERTICOS BOOKS
      </Link>
      <nav aria-label="주요 메뉴" className="flex gap-3 sm:gap-8 lg:gap-14">
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `border-b pt-[9px] pb-2 text-body2 transition-colors sm:text-body1 ${isActive ? 'border-primary' : 'border-transparent hover:border-gray'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
