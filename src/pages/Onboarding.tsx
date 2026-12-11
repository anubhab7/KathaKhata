import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import { useUserStore } from '../store/useUserStore'
import { ShieldCheck } from 'lucide-react'

export default function Onboarding() {
  const { t } = useTranslation()
  const nav = useNavigate()
  const { setConsented } = useUserStore()
  const [step, setStep] = useState(0)
  const [mobile, setMobile] = useState('+91 98765 43210')
  const [otp, setOtp] = useState('')
  const [declined, setDeclined] = useState(false)
  const [consent, setConsent] = useState(false)

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center gap-2 mb-5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`h-2 flex-1 rounded-full ${i <= step ? 'bg-accent' : 'bg-line'}`}
          />
        ))}
      </div>
      <h1 className="font-display text-2xl mb-5">{t('onboarding.title')}</h1>

      {step === 0 && (
        <Card>
          <h2 className="text-lg font-semibold mb-3">{t('onboarding.step1')}</h2>
          <label className="block text-sm text-muted mb-1">{t('onboarding.mobileLabel')} <span className="text-accent text-xs">({t('common.demoData')})</span></label>
          <input
            inputMode="tel"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="w-full border border-line rounded-btn px-4 py-3 min-h-[48px] text-lg mb-4"
          />
          <Button block onClick={() => setStep(1)}>{t('common.continue')}</Button>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <h2 className="text-lg font-semibold mb-3">{t('onboarding.step2')}</h2>
          <label className="block text-sm text-muted mb-1">{t('onboarding.otpLabel')}</label>
          <input
            inputMode="numeric"
            maxLength={4}
            value={otp}
            onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 4))}
            className="w-full border border-line rounded-btn px-4 py-3 min-h-[48px] text-2xl tracking-[0.3em] mb-3"
          />
          <button
            onClick={() => setOtp('1234')}
            className="text-sm underline text-primary mb-4"
          >
            {t('onboarding.useDemoOtp')}
          </button>
          <Button block disabled={otp.length < 4} onClick={() => setStep(2)}>
            {t('common.continue')}
          </Button>
        </Card>
      )}

      {step === 2 && (
        <Card id="kk-consent-card">
          <div className="flex items-center gap-2 mb-3">
            <ShieldCheck className="text-success" />
            <h2 className="text-lg font-semibold">{t('onboarding.consentTitle')}</h2>
          </div>
          <p className="text-muted mb-4">{t('onboarding.consentBody')}</p>
          <label className="flex items-start gap-3 mb-5 cursor-pointer">
            <input
              type="checkbox"
              checked={consent}
              onChange={(e) => setConsent(e.target.checked)}
              className="mt-1 w-5 h-5 accent-accent"
            />
            <span>{t('onboarding.consentCheckbox')}</span>
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              block
              variant="success"
              disabled={!consent}
              onClick={() => { setConsented(true); nav('/home') }}
            >
              {t('common.accept')}
            </Button>
            <Button block variant="ghost" onClick={() => setDeclined(true)}>
              {t('common.decline')}
            </Button>
          </div>
          {declined && (
            <p className="mt-4 p-3 bg-highlight border border-accent/40 rounded-btn text-sm">
              {t('onboarding.declined')}
            </p>
          )}
        </Card>
      )}
    </div>
  )
}
