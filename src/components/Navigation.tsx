import { Link, NavLink } from 'react-router-dom'
import Icon from './Icon'

interface NavigationProps {
  count: number
}

export default function Navigation({ count }: NavigationProps) {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-4 sm:px-6 sm:py-5">
        <Link to="/" className="flex items-center gap-1.5 text-xl font-bold tracking-tight sm:gap-2 sm:text-2xl">
          <Icon name="logo" className="size-7 fill-brand stroke-brand sm:size-8" />
          Полка
        </Link>
        <nav className="flex items-center gap-1 text-[13px] font-semibold text-slate-600 sm:gap-3 sm:text-[15px]">
          <NavLink to="/" className="flex items-center gap-2 rounded-xl px-2 py-2.5 hover:text-brand aria-[current=page]:bg-violet-50 aria-[current=page]:text-brand sm:px-4">
            <Icon name="grid" className="hidden size-[18px] sm:block" />
            Каталог
          </NavLink>
          <NavLink to="/favorites" className="flex items-center gap-1.5 rounded-xl px-2 py-2 hover:text-brand aria-[current=page]:bg-violet-50 aria-[current=page]:text-brand sm:gap-2 sm:px-4">
            <Icon name="heart" className="hidden size-5 sm:block" />
            Избранное
            <span aria-live="polite" className="min-w-5 rounded-full bg-brand px-1 text-center text-xs leading-5 text-white sm:min-w-6 sm:leading-6">
              {count}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
