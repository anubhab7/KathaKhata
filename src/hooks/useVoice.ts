import { useCallback, useEffect, useRef, useState } from 'react'
import { LANGS, LangCode } from '../i18n'

export function useVoice(lang: LangCode) {
  const [playing, setPlaying] = useState(false)
  const uttRef = useRef<SpeechSynthesisUtterance | null>(null)

  const speak = useCallback((text: string) => {
    if (!('speechSynthesis' in window)) return
    window.speechSynthesis.cancel()
    const u = new SpeechSynthesisUtterance(text)
    const meta = LANGS.find((l) => l.code === lang)
    u.lang = meta?.speechTag ?? 'en-IN'
    u.rate = 0.95
    u.pitch = 1
    u.onend = () => setPlaying(false)
    u.onerror = () => setPlaying(false)
    uttRef.current = u
    setPlaying(true)
    window.speechSynthesis.speak(u)
  }, [lang])

  const stop = useCallback(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    setPlaying(false)
  }, [])

  useEffect(() => () => stop(), [stop])

  return { playing, speak, stop }
}
