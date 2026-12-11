import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import circles from '../data/mockCircles.json'
import { useToast } from '../components/common/Toast'
import { Users, CalendarClock } from 'lucide-react'

export default function Saheli() {
  const { t } = useTranslation()
  const toast = useToast()

  return (
    <div className="space-y-5" id="kk-saheli">
      <h1 className="font-display text-2xl text-primary">{t('saheli.title')}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {circles.map((c) => (
          <Card key={c.id} className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <img src={c.avatar} alt={c.leader} className="w-14 h-14 rounded-full" />
              <div className="flex-1">
                <div className="font-semibold">{c.name}</div>
                <div className="text-sm text-muted">Led by {c.leader}</div>
              </div>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="inline-flex items-center gap-1 text-muted">
                <Users size={16} /> {c.members} {t('saheli.members')}
              </span>
              <span className="inline-flex items-center gap-1 text-muted">
                <CalendarClock size={16} /> {t('saheli.nextMeeting')}: {c.next}
              </span>
            </div>
            <Button variant="accent" onClick={() => toast.show(t('saheli.joinedToast'))}>
              {t('common.join')}
            </Button>
          </Card>
        ))}
      </div>
    </div>
  )
}
