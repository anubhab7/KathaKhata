import { useEffect, useState } from 'react'
import { useTranslation } from '../hooks/useTranslation'
import { useVoice } from '../hooks/useVoice'
import { useLanguageStore } from '../store/useLanguageStore'
import { LANGS } from '../i18n'
import { PhoneCall, PhoneOff } from 'lucide-react'
import { DICTS } from '../i18n'

const MAP = ['hi', 'en', 'bn', 'ta', 'te', 'mr'] as const

export default function IvrSim() {
  const { t } = useTranslation()
  const setLang = useLanguageStore((s) => s.setLang)
  const [picked, setPicked] = useState<typeof MAP[number] | null>(null)
  const [seconds, setSeconds] = useState(0)
  const { speak, stop } = useVoice((picked ?? 'en') as any)

  useEffect(() => {
    if (!picked) return
    setLang(picked)
    speak((DICTS[picked] as any).story.monthly)
    const i = setInterval(() => setSeconds((s) => s + 1), 1000)
    return () => { clearInterval(i); stop() }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [picked])

  return (
    <div className="max-w-sm mx-auto">
      <h1 className="font-display text-2xl text-primary mb-4">{t('ivr.title')}</h1>
      <div className="bg-[#1a1a1a] rounded-card p-5 text-white">
        <div className="bg-[#B6E0A1] text-ink p-4 rounded-md font-mono text-sm min-h-[120px]">
          {picked ? (
            <>
              <div className="flex items-center gap-2 mb-2">
                <PhoneCall size={16} /> {t('ivr.calling')}
              </div>
              <div>Lang: {LANGS.find((l) => l.code === picked)?.native}</div>
              <div className="mt-1">{String(Math.floor(seconds / 60)).padStart(2, '0')}:{String(seconds % 60).padStart(2, '0')}</div>
            </>
          ) : (
            <div>{t('ivr.prompt')}</div>
          )}
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4">
          {MAP.map((code, i) => (
            <button
              key={code}
              onClick={() => { setPicked(code); setSeconds(0) }}
              className="bg-[#2a2a2a] text-white rounded h-14 font-bold text-lg active:bg-[#3a3a3a]"
            >
              {i + 1}<span className="block text-xs font-normal opacity-70">{LANGS.find((l) => l.code === code)?.native}</span>
            </button>
          ))}
        </div>
        {picked && (
          <button
            onClick={() => { setPicked(null); stop() }}
            className="mt-4 w-full bg-danger text-white rounded-btn min-h-[48px] inline-flex items-center justify-center gap-2"
          >
            <PhoneOff size={18} /> End call
          </button>
        )}
      </div>
    </div>
  )
}
