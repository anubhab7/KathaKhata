import { useState } from 'react'
import { useTranslation } from '../hooks/useTranslation'
import { useVoice } from '../hooks/useVoice'
import { Play, BadgeCheck, Send } from 'lucide-react'

type Msg = { from: 'bot' | 'me'; text: string; audio?: boolean }

export default function WhatsAppSim() {
  const { t, lang } = useTranslation()
  const { speak } = useVoice(lang)
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: 'bot', text: t('home.monthStory'), audio: true }
  ])
  const [input, setInput] = useState('')

  function send(text: string) {
    const trimmed = text.trim()
    if (!trimmed) return
    const user: Msg = { from: 'me', text: trimmed }
    let reply: Msg
    if (/holding|explain/i.test(trimmed)) {
      reply = { from: 'bot', text: '3 holdings: Diversified Equity Fund (₹24,500), Government Bond (₹14,200), Index ETF (₹9,500).' }
    } else if (/safe|verify|groww|check/i.test(trimmed)) {
      reply = { from: 'bot', text: 'Asli Check: Verified intermediary (demo). Registration INA000012345.' }
    } else if (/cancel|sip/i.test(trimmed)) {
      reply = { from: 'bot', text: 'Ruko Socho: Before cancelling, see history. Markets recovered within 18 months in 2008 and 2020.' }
    } else {
      reply = { from: 'bot', text: 'I can help with holdings, Asli Check, or Ruko Socho. Try "Explain my holdings".' }
    }
    setMsgs((m) => [...m, user, reply])
    setInput('')
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="font-display text-2xl text-primary mb-4">{t('whatsapp.title')}</h1>
      <div className="bg-[#ECE5DD] rounded-card overflow-hidden border border-line">
        <div className="bg-[#075E54] text-white px-4 py-3 flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-white/20" />
          <div className="flex-1">
            <div className="font-semibold inline-flex items-center gap-1">
              {t('whatsapp.verified')} <BadgeCheck size={18} className="text-info" />
            </div>
            <div className="text-xs opacity-80">online</div>
          </div>
        </div>
        <div className="p-3 space-y-2 min-h-[320px] max-h-[400px] overflow-y-auto">
          {msgs.map((m, i) => (
            <div key={i} className={`flex ${m.from === 'me' ? 'justify-end' : 'justify-start'}`}>
              <div className={`${m.from === 'me' ? 'bg-[#DCF8C6]' : 'bg-white'} rounded-lg px-3 py-2 max-w-[75%] shadow-sm`}>
                {m.audio && (
                  <button
                    onClick={() => speak(t('story.monthly'))}
                    className="inline-flex items-center gap-2 bg-primary text-white px-3 py-1 rounded-btn mb-2"
                  >
                    <Play size={16} /> Play 60s
                  </button>
                )}
                <div className="text-sm">{m.text}</div>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white border-t border-line p-2 flex gap-2">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send(input)}
            placeholder="Message"
            className="flex-1 border border-line rounded-full px-4 py-2 min-h-[44px]"
          />
          <button
            onClick={() => send(input)}
            className="w-11 h-11 rounded-full bg-[#075E54] text-white flex items-center justify-center"
            aria-label="Send"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
      <div className="flex gap-2 flex-wrap mt-3">
        {[t('whatsapp.explain'), t('whatsapp.isSafe'), t('whatsapp.cancelSip')].map((s) => (
          <button key={s} onClick={() => send(s)} className="text-xs bg-highlight border border-accent/30 rounded-full px-3 py-1">
            {s}
          </button>
        ))}
      </div>
    </div>
  )
}
