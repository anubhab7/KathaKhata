import { useState } from 'react'
import { Globe, Check } from 'lucide-react'
import { LANGS } from '../../i18n'
import { useLanguageStore } from '../../store/useLanguageStore'

export function LanguageSwitcher({ id }: { id?: string }) {
  const { lang, setLang } = useLanguageStore()
  const [open, setOpen] = useState(false)
  const current = LANGS.find((l) => l.code === lang)!

  return (
    <div className="relative" id={id}>
      <button
        onClick={() => setOpen((v) => !v)}
        aria-label="Switch language"
        className="inline-flex items-center gap-2 bg-surface border border-line px-3 py-2 rounded-btn min-h-[44px] hover:border-primary"
      >
        <Globe size={20} />
        <span className="font-semibold">{current.native}</span>
      </button>
      {open && (
        <div
          className="absolute right-0 mt-2 bg-surface border border-line rounded-card shadow-lg z-50 min-w-[180px] p-2"
          onMouseLeave={() => setOpen(false)}
        >
          {LANGS.map((l) => (
            <button
              key={l.code}
              onClick={() => { setLang(l.code); setOpen(false) }}
              className={`flex items-center justify-between w-full px-3 py-2 rounded hover:bg-highlight text-left ${lang === l.code ? 'bg-highlight' : ''}`}
            >
              <span>{l.native}</span>
              {lang === l.code && <Check size={18} className="text-success" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
