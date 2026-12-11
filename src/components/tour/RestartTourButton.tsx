import { PlayCircle } from 'lucide-react'
import { useDemoTourStore } from '../../store/useDemoTourStore'
import { useTranslation } from '../../hooks/useTranslation'

export function RestartTourButton() {
  const { t } = useTranslation()
  const { start, active } = useDemoTourStore()
  if (active) return null
  return (
    <button
      onClick={start}
      aria-label={t('common.restartTour')}
      className="fixed bottom-20 right-4 z-[60] bg-accent text-white rounded-full shadow-lg px-4 py-3 inline-flex items-center gap-2 hover:bg-[#c87600] min-h-[48px]"
    >
      <PlayCircle size={22} />
      <span className="hidden sm:inline">{t('common.restartTour')}</span>
    </button>
  )
}
