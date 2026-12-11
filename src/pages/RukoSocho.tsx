import { useState } from 'react'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts'
import { useToast } from '../components/common/Toast'

const data = [
  { m: 'Jan 08', idx: 100 }, { m: 'Oct 08', idx: 40 }, { m: 'Jun 09', idx: 60 },
  { m: 'Dec 09', idx: 80 }, { m: 'Jun 10', idx: 100 }, { m: 'Feb 20', idx: 110 },
  { m: 'Mar 20', idx: 72 }, { m: 'Oct 20', idx: 95 }, { m: 'Apr 21', idx: 115 },
  { m: 'Nov 21', idx: 130 }
]

export default function RukoSocho() {
  const { t } = useTranslation()
  const toast = useToast()
  const [showHistory, setShowHistory] = useState(false)

  return (
    <div className="space-y-5" id="kk-ruko">
      <h1 className="font-display text-2xl text-primary">{t('ruko.title')}</h1>
      <Card className="bg-danger/5 border-danger/30">
        <p className="text-lg mb-4">{t('ruko.scenario')}</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Button variant="danger" onClick={() => setShowHistory(true)}>{t('ruko.cancel')}</Button>
          <Button
            variant="success"
            onClick={() => toast.show('SIP paused for 1 month. Smart move.')}
          >
            {t('ruko.pause')}
          </Button>
        </div>
      </Card>

      {showHistory && (
        <Card>
          <h2 className="text-lg font-semibold mb-3">{t('ruko.interstitialTitle')}</h2>
          <div className="h-64">
            <ResponsiveContainer>
              <LineChart data={data}>
                <XAxis dataKey="m" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <ReferenceLine y={100} stroke="#E5DFD3" />
                <Line type="monotone" dataKey="idx" stroke="#E88A00" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-muted mt-2 italic">{t('ruko.chartNote')}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-5">
            <Button
              variant="ghost"
              onClick={() => toast.show('Cancelled. Please consider restarting soon.')}
            >
              {t('ruko.stillCancel')}
            </Button>
            <Button
              variant="success"
              onClick={() => toast.show('SIP paused for 1 month. Smart move.')}
            >
              {t('ruko.pauseInstead')}
            </Button>
          </div>
          <p className="text-center text-muted mt-3">{t('ruko.yourChoice')}</p>
        </Card>
      )}
    </div>
  )
}
