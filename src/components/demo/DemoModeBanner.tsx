import { useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { useTranslation } from '../../hooks/useTranslation'
import { Modal } from '../common/Modal'

export function DemoModeBanner() {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="bg-accent/15 border-b border-accent/30 text-ink text-sm px-4 py-2 flex items-start gap-2">
        <AlertCircle size={18} className="text-accent flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <span>{t('common.demoMode')}</span>{' '}
          <button className="underline font-semibold text-primary" onClick={() => setOpen(true)}>
            {t('common.whatsSimulated')}
          </button>
        </div>
      </div>
      <Modal open={open} onClose={() => setOpen(false)} title={t('common.whatsSimulated')}>
        <ul className="list-disc pl-5 space-y-2 text-ink">
          <li>No real PAN, Aadhaar, or payment data — labels say "Demo".</li>
          <li>No real CAS fetch, no real CDSL API. Sunita's data is hardcoded.</li>
          <li>No real BHASHINI call — all strings pre-translated.</li>
          <li>No real WhatsApp send, no SEBI Check API, no live market feed.</li>
          <li>No AI recommendation. Suitability is a hardcoded rule table.</li>
          <li>No stock or mutual fund names — only product types.</li>
        </ul>
      </Modal>
    </>
  )
}
