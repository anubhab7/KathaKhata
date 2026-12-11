import { useState } from 'react'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import { Modal } from '../components/common/Modal'
import { MessageSquareWarning, AppWindow, PhoneCall, BadgePercent, Clapperboard, DollarSign, AlertOctagon } from 'lucide-react'

const KEYS = ['whatsapp', 'app', 'sebi', 'guarantee', 'deepfake', 'dabba'] as const
const ICONS = {
  whatsapp: MessageSquareWarning, app: AppWindow, sebi: PhoneCall,
  guarantee: BadgePercent, deepfake: Clapperboard, dabba: DollarSign
}

const RECOVERY = [
  'Do not send any more money — stop all payments immediately.',
  'Take screenshots of every message, call log, and payment.',
  'Call the National Cybercrime Helpline 1930.',
  'File a complaint on https://cybercrime.gov.in.',
  'File a SCORES complaint at https://scores.sebi.gov.in.',
  'Inform your bank to block the recipient account if possible.'
]

export default function FraudShield() {
  const { t } = useTranslation()
  const [open, setOpen] = useState<string | null>(null)
  const [help, setHelp] = useState(false)

  return (
    <div className="space-y-5" id="kk-shield">
      <h1 className="font-display text-2xl text-primary">{t('fraud.title')}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {KEYS.map((k) => {
          const Icon = ICONS[k]
          return (
            <Card key={k}>
              <Icon className="text-danger mb-2" size={32} />
              <div className="font-semibold mb-1">{t(`fraud.types.${k}.title`)}</div>
              <p className="text-sm text-muted mb-3">{t(`fraud.types.${k}.desc`)}</p>
              <Button variant="ghost" onClick={() => setOpen(k)}>{t('common.learnMore')}</Button>
            </Card>
          )
        })}
      </div>
      <Button block variant="danger" onClick={() => setHelp(true)}>
        <AlertOctagon size={22} /> {t('fraud.scammed')}
      </Button>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ? t(`fraud.types.${open}.title`) : ''}>
        <p>{open ? t(`fraud.types.${open}.desc`) : ''}</p>
        <ul className="list-disc pl-5 mt-3 space-y-1 text-sm text-muted">
          <li>Never share OTPs, passwords or screens.</li>
          <li>Verify intermediaries at sebi.gov.in or via Asli Check.</li>
          <li>No one can legally guarantee stock-market returns.</li>
        </ul>
      </Modal>

      <Modal open={help} onClose={() => setHelp(false)} title="Recovery checklist">
        <ol className="list-decimal pl-5 space-y-2">
          {RECOVERY.map((r, i) => <li key={i}>{r}</li>)}
        </ol>
      </Modal>
    </div>
  )
}
