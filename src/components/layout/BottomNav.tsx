import { NavLink } from 'react-router-dom'
import { Home, Target, ShieldCheck, LayoutDashboard } from 'lucide-react'
import { useTranslation } from '../../hooks/useTranslation'

export function BottomNav() {
  const { t } = useTranslation()
  const items = [
    { to: '/home', label: t('nav.home'), icon: Home },
    { to: '/mera-goal', label: t('nav.goals'), icon: Target },
    { to: '/fraud-shield', label: t('nav.safety'), icon: ShieldCheck },
    { to: '/dashboard', label: t('nav.dashboard'), icon: LayoutDashboard }
  ]
  return (
    <nav className="sticky bottom-0 bg-surface border-t border-line z-40">
      <div className="max-w-content mx-auto grid grid-cols-4">
        {items.map((it) => (
          <NavLink
            key={it.to}
            to={it.to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 py-3 text-xs ${isActive ? 'text-accent' : 'text-muted'}`
            }
          >
            <it.icon size={24} strokeWidth={2} />
            <span>{it.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}
