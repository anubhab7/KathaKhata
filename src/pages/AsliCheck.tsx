import { useState } from 'react'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import { Search, CheckCircle2, XCircle, AlertTriangle } from 'lucide-react'
import register from '../data/mockSebiRegister.json'

type Result = { kind: 'verified' | 'fraud' | 'unknown'; label: string }

export default function AsliCheck() {
  const { t } = useTranslation()
  const [q, setQ] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  function check() {
    const v = q.trim().toLowerCase()
    if (!v) return
    if (register.fraud.some((x) => x.toLowerCase() === v)) {
      setResult({ kind: 'fraud', label: t('asli.fraud') })
    } else if (register.verified.some((x) => x.toLowerCase() === v || v.endsWith('@' + x.split('@')[1]))) {
      setResult({ kind: 'verified', label: t('asli.verified') })
    } else {
      setResult({ kind: 'unknown', label: t('asli.unknown') })
    }
  }

  return (
    <div className="space-y-5" id="kk-asli">
      <h1 className="font-display text-2xl text-primary">{t('asli.title')}</h1>
      <Card>
        <label className="block text-sm text-muted mb-2">{t('asli.placeholder')}</label>
        <div className="flex gap-2">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && check()}
            className="flex-1 border border-line rounded-btn px-4 py-3 min-h-[48px] text-lg"
            placeholder="e.g., tipsguru@okaxis"
          />
          <Button onClick={check}>
            <Search size={20} /> {t('common.verify')}
          </Button>
        </div>
        <div className="flex gap-2 mt-3 flex-wrap">
          {['tipsguru@okaxis', 'advisor.pro@ybl', 'random@upi'].map((s) => (
            <button
              key={s}
              onClick={() => { setQ(s); setTimeout(check, 0) }}
              className="text-xs bg-highlight border border-accent/30 rounded-full px-3 py-1"
            >Try: {s}</button>
          ))}
        </div>
      </Card>

      {result && (
        <Card
          className={
            result.kind === 'verified' ? 'bg-success/10 border-success/40'
            : result.kind === 'fraud' ? 'bg-danger/10 border-danger/40'
            : 'bg-accent/10 border-accent/40'
          }
        >
          <div className="flex items-start gap-3">
            {result.kind === 'verified' && <CheckCircle2 className="text-success" size={32} />}
            {result.kind === 'fraud' && <XCircle className="text-danger" size={32} />}
            {result.kind === 'unknown' && <AlertTriangle className="text-accent" size={32} />}
            <div className="flex-1">
              <div className="font-semibold">{result.label}</div>
              <div className="text-xs text-muted mt-1">Query: {q}</div>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
