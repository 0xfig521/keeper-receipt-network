import { Link } from '@tanstack/react-router'
import ThemeToggle from './ThemeToggle'
import { WalletConnect } from './WalletConnect'
import { ClipboardCheck } from 'lucide-react'

export default function Header() {
  return (
    <header className="keeper-header sticky top-0 z-50 px-4">
      <nav className="page-wrap flex flex-wrap items-center gap-x-3 gap-y-2 py-3 sm:py-4">
        <h2 className="m-0 flex-shrink-0 text-base font-semibold tracking-tight">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--keeper-line)] bg-white/60 px-3 py-1.5 text-sm text-[var(--keeper-text)] no-underline sm:px-4 sm:py-2"
          >
            <ClipboardCheck className="h-4 w-4 text-keeper-500" />
            <span className="font-bold">Keeper Receipt Network</span>
          </Link>
        </h2>

        <div className="order-3 flex w-full flex-wrap items-center gap-x-4 gap-y-1 pb-1 text-sm font-semibold sm:order-none sm:w-auto sm:flex-nowrap sm:pb-0">
          <Link
            to="/"
            className="nav-link"
            activeProps={{ className: 'nav-link is-active' }}
          >
            Dashboard
          </Link>
          <a
            href="https://www.deepbook.tech/"
            className="nav-link"
            target="_blank"
            rel="noreferrer"
          >
            DeepBook
          </a>
          <a
            href="https://www.walrus.xyz/"
            className="nav-link"
            target="_blank"
            rel="noreferrer"
          >
            Walrus
          </a>
        </div>

        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <WalletConnect />
          <ThemeToggle />
        </div>
      </nav>
    </header>
  )
}
