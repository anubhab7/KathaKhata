import { Link } from 'react-router-dom'
import { LanguageSwitcher } from './LanguageSwitcher'
import { BookHeart } from 'lucide-react'

export function TopBar() {
  return (
    <header className="bg-surface border-b border-line">
      <div className="max-w-content mx-auto flex items-center justify-between px-4 py-3">
        <Link to="/home" className="flex items-center gap-2" aria-label="KhataKatha home">
          <BookHeart size={28} className="text-accent" />
          <span className="font-display text-xl font-semibold text-primary">
            KhataKatha
          </span>
        </Link>
        <div id="kk-lang-switcher">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  )
}
