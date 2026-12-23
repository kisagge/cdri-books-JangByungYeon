import { Link, NavLink } from 'react-router'

const NAV_ITEMS = [
  { to: '/', label: '도서 검색' },
  { to: '/favorites', label: '내가 찜한 책' },
]

export function Header() {
  return (
    <header className="mx-auto grid h-20 w-full max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center">
      <Link to="/" className="text-title1">
        CERTICOS BOOKS
      </Link>
      <nav className="flex gap-14">
        {NAV_ITEMS.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `border-b py-1 text-body1 ${isActive ? 'border-primary' : 'border-transparent'}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
