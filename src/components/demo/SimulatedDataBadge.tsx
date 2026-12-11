import { useTranslation } from '../../hooks/useTranslation'

export function SimulatedDataBadge() {
  const { t } = useTranslation()
  return (
    <span className="inline-flex items-center gap-1 text-xs px-2 py-1 bg-highlight text-primary border border-accent/40 rounded-full">
      {t('common.simulatedForDemo')}
    </span>
  )
}
