import { useState } from 'react'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import { useVoice } from '../hooks/useVoice'
import { Play, Pause } from 'lucide-react'
import jargon from '../data/jargonDictionary.json'
import { Modal } from '../components/common/Modal'

export default function BoloKhata() {
  const { t, lang } = useTranslation()
  const { playing, speak, stop } = useVoice(lang)
  const [open, setOpen] = useState<string | null>(null)
  const story: string = t('story.monthly')

  // Render story with underlined jargon tokens
  const tokens = story.split(/(\s+|[.,।])/g)
  const nodes = tokens.map((tok, i) => {
    const hit = jargon.find((j) => j.toLowerCase() === tok.toLowerCase().replace(/[^a-z]/gi, ''))
    if (hit) {
      return (
        <span
          key={i}
          className="jargon"
          onClick={() => setOpen(hit)}
          role="button"
          tabIndex={0}
          id={hit === 'NAV' ? 'kk-jargon' : undefined}
        >{tok}</span>
      )
    }
    return <span key={i}>{tok}</span>
  })

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl text-primary">{t('bolo.title')}</h1>

      <Card id="kk-player" className="bg-gradient-to-br from-highlight to-surface text-center">
        <button
          onClick={() => (playing ? stop() : speak(story))}
          aria-label={playing ? t('common.pause') : t('common.play')}
          className="mx-auto flex items-center justify-center w-24 h-24 rounded-full bg-accent text-white shadow-lg"
        >
          {playing ? <Pause size={42} /> : <Play size={42} />}
        </button>
        <div className="kk-waveform mt-4" aria-hidden="true">
          {Array.from({ length: 8 }).map((_, i) => (
            <span key={i} style={{ animationPlayState: playing ? 'running' : 'paused' }} />
          ))}
        </div>
      </Card>

      <Card>
        <p className="text-muted text-sm mb-3">{t('bolo.tapJargon')}</p>
        <p className="leading-relaxed">{nodes}</p>
      </Card>

      <Modal open={!!open} onClose={() => setOpen(null)} title={open ?? ''}>
        <p className="text-ink leading-relaxed">{open ? t(`jargon.${open}`) : ''}</p>
        <div className="mt-4">
          <Button block onClick={() => setOpen(null)}>{t('common.close')}</Button>
        </div>
      </Modal>
    </div>
  )
}
