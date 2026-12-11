import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Sparkles, X, Check } from 'lucide-react'
import { useDemoTourStore, TOUR_ROUTES } from '../../store/useDemoTourStore'
import { useTranslation } from '../../hooks/useTranslation'
import { Modal } from '../common/Modal'

const TARGETS: string[] = [
  '#kk-lang-switcher', // 0
  '#kk-consent-card',  // 1
  '#kk-hero',          // 2
  '#kk-player',        // 3
  '#kk-jargon',        // 4
  '#kk-goal-card',     // 5
  '#kk-add-goal',      // 6
  '#kk-ruko',          // 7
  '#kk-asli',          // 8
  '#kk-saheli',        // 9
  '#kk-shield',        // 10
  '#kk-dashboard'      // 11
]

const BUBBLE_W = 360
const GAP = 16

export function TourOverlay() {
  const { t } = useTranslation()
  const active = useDemoTourStore((s) => s.active)
  const seen = useDemoTourStore((s) => s.seen)
  const step = useDemoTourStore((s) => s.step)
  const start = useDemoTourStore((s) => s.start)
  const stop = useDemoTourStore((s) => s.stop)
  const next = useDemoTourStore((s) => s.next)
  const prev = useDemoTourStore((s) => s.prev)

  const nav = useNavigate()
  const loc = useLocation()
  const [rect, setRect] = useState<DOMRect | null>(null)
  const raf = useRef<number | null>(null)
  const [welcome, setWelcome] = useState(false)

  // First-visit welcome — opens only when the store says this user hasn't seen it
  useEffect(() => {
    if (!seen && !active) setWelcome(true)
  }, [seen, active])

  // Navigate when the active step changes
  useEffect(() => {
    if (!active) return
    const route = TOUR_ROUTES[step]
    if (route && loc.pathname !== route) nav(route)
  }, [active, step, nav, loc.pathname])

  // Track the target element's rect every frame
  useEffect(() => {
    if (!active) { setRect(null); return }
    const el = document.querySelector(TARGETS[step]) as HTMLElement | null
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' })

    function tick() {
      const t = document.querySelector(TARGETS[step]) as HTMLElement | null
      setRect(t ? t.getBoundingClientRect() : null)
      raf.current = requestAnimationFrame(tick)
    }
    tick()
    return () => { if (raf.current) cancelAnimationFrame(raf.current) }
  }, [active, step, loc.pathname])

  // Hard stop: stop the tour and close the welcome modal in one go.
  const handleStop = useCallback(() => {
    setWelcome(false)
    stop()
  }, [stop])

  // Esc closes the tour from anywhere
  useEffect(() => {
    if (!active) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') handleStop() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, handleStop])

  const steps: string[] = t('tour.steps') as unknown as string[]
  const total = steps.length

  // Bubble position — below the target if room, otherwise above, otherwise center
  const vw = typeof window !== 'undefined' ? window.innerWidth : 1200
  const vh = typeof window !== 'undefined' ? window.innerHeight : 800
  let bubbleTop: number
  let bubbleLeft: number
  if (rect) {
    bubbleTop = (vh - rect.bottom > 240) ? rect.bottom + GAP : Math.max(16, rect.top - 230)
    bubbleLeft = Math.max(16, Math.min(rect.left + rect.width / 2 - BUBBLE_W / 2, vw - BUBBLE_W - 16))
  } else {
    bubbleTop = vh / 2 - 100
    bubbleLeft = Math.max(16, vw / 2 - BUBBLE_W / 2)
  }

  return (
    <>
      <Modal
        open={welcome && !active}
        onClose={() => { setWelcome(false); useDemoTourStore.getState().markSeen() }}
        title={
          <span className="inline-flex items-center gap-2">
            <Sparkles className="text-accent" /> {t('tour.welcomeTitle')}
          </span>
        }
      >
        <p className="text-muted mb-5 leading-relaxed">{t('tour.welcomeBody')}</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={() => { setWelcome(false); start() }}
            className="flex-1 min-h-[48px] bg-accent text-white rounded-btn font-semibold hover:bg-[#c87600] transition"
          >
            {t('tour.start')}
          </button>
          <button
            onClick={() => { setWelcome(false); useDemoTourStore.getState().markSeen() }}
            className="flex-1 min-h-[48px] bg-surface border-2 border-line rounded-btn font-semibold hover:border-primary transition"
          >
            {t('tour.skipAll')}
          </button>
        </div>
      </Modal>

      <AnimatePresence>
        {active && (
          <motion.div
            key="kk-tour"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] pointer-events-none"
          >
            {/* Dim backdrop — clicking it does NOT close the tour (only the X / Done / Skip / Esc do) */}
            <div className="absolute inset-0 bg-ink/55 backdrop-blur-[1px] pointer-events-auto" />

            {rect && (
              <>
                {/* Highlight ring */}
                <motion.div
                  className="absolute rounded-card pointer-events-none"
                  initial={false}
                  animate={{
                    left: rect.left - 6,
                    top: rect.top - 6,
                    width: rect.width + 12,
                    height: rect.height + 12
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  style={{
                    boxShadow:
                      '0 0 0 3px #E88A00, 0 0 0 7px rgba(232,138,0,0.25), 0 10px 40px rgba(232,138,0,0.35)',
                    background: 'rgba(255,244,220,0.04)'
                  }}
                />
                {/* Pulse halo */}
                <motion.div
                  className="absolute pointer-events-none rounded-card border-2 border-accent/50"
                  initial={{ opacity: 0.6, scale: 1 }}
                  animate={{ opacity: 0, scale: 1.08 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: 'easeOut' }}
                  style={{
                    left: rect.left - 6,
                    top: rect.top - 6,
                    width: rect.width + 12,
                    height: rect.height + 12
                  }}
                />
              </>
            )}

            {/* Bubble */}
            <motion.div
              className="absolute pointer-events-auto"
              initial={false}
              animate={{ top: bubbleTop, left: bubbleLeft }}
              transition={{ type: 'spring', stiffness: 260, damping: 28 }}
              style={{ width: BUBBLE_W, maxWidth: 'calc(100vw - 32px)' }}
            >
              <div className="bg-surface border border-line rounded-card shadow-2xl overflow-hidden">
                <div className="h-1 bg-line">
                  <motion.div
                    className="h-full bg-accent"
                    initial={false}
                    animate={{ width: `${((step + 1) / total) * 100}%` }}
                    transition={{ type: 'spring', stiffness: 160, damping: 24 }}
                  />
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent bg-highlight px-2.5 py-1 rounded-full">
                      <Sparkles size={12} /> Step {step + 1} of {total}
                    </span>
                    <button
                      aria-label="Close tour"
                      type="button"
                      onClick={handleStop}
                      className="text-muted hover:text-ink p-2 -m-2 rounded-full hover:bg-highlight transition"
                    >
                      <X size={20} />
                    </button>
                  </div>

                  <div className="min-h-[72px] mb-4">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={step}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -12 }}
                        transition={{ duration: 0.22 }}
                        className="text-ink leading-relaxed"
                      >
                        {steps[step]}
                      </motion.p>
                    </AnimatePresence>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={prev}
                      disabled={step === 0}
                      aria-label={t('common.previous')}
                      className="min-h-[40px] px-3 rounded-btn border border-line inline-flex items-center gap-1 disabled:opacity-40 hover:border-primary transition"
                    >
                      <ChevronLeft size={18} />
                      <span className="hidden sm:inline">{t('common.previous')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleStop}
                      className="text-sm text-muted underline"
                    >
                      {t('common.skip')}
                    </button>

                    {step < total - 1 ? (
                      <button
                        type="button"
                        onClick={next}
                        className="min-h-[40px] px-4 rounded-btn bg-accent text-white font-semibold inline-flex items-center gap-1 hover:bg-[#c87600] transition"
                      >
                        <span>{t('common.next')}</span>
                        <ChevronRight size={18} />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={handleStop}
                        className="min-h-[40px] px-4 rounded-btn bg-success text-white font-semibold inline-flex items-center gap-1"
                      >
                        <Check size={18} /> Done
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
