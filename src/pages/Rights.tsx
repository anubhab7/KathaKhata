import { useState } from 'react'
import { Card } from '../components/common/Card'
import { useTranslation } from '../hooks/useTranslation'
import { ChevronDown, ChevronUp, Scale } from 'lucide-react'

export default function Rights() {
  const { t } = useTranslation()
  const items = t('rights.items') as unknown as { t: string; b: string }[]
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl text-primary">{t('rights.title')}</h1>
      <div className="space-y-2">
        {items.map((it, i) => (
          <Card key={i} className="p-0 overflow-hidden">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between gap-3 p-4 min-h-[56px] text-left"
            >
              <span className="inline-flex items-center gap-2">
                <Scale size={20} className="text-primary" />
                <span className="font-semibold">{it.t}</span>
              </span>
              {open === i ? <ChevronUp /> : <ChevronDown />}
            </button>
            {open === i && (
              <div className="px-4 pb-4 text-muted">{it.b}</div>
            )}
          </Card>
        ))}
      </div>
    </div>
  )
}
