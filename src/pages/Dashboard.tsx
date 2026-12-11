import { Card } from '../components/common/Card'
import { useTranslation } from '../hooks/useTranslation'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts'
import { SimulatedDataBadge } from '../components/demo/SimulatedDataBadge'

const growth = [
  { m: 'M1', v: 10 }, { m: 'M2', v: 14 }, { m: 'M3', v: 22 },
  { m: 'M4', v: 35 }, { m: 'M5', v: 55 }, { m: 'M6', v: 80 },
  { m: 'M7', v: 120 }, { m: 'M8', v: 170 }, { m: 'M9', v: 220 },
  { m: 'M10', v: 340 }, { m: 'M11', v: 480 }, { m: 'M12', v: 600 }
]

const langDist = [
  { name: 'Hindi', value: 38 }, { name: 'English', value: 18 },
  { name: 'Bengali', value: 12 }, { name: 'Tamil', value: 10 },
  { name: 'Telugu', value: 12 }, { name: 'Marathi', value: 10 }
]
const COLORS = ['#1B2663', '#E88A00', '#1B7F4C', '#1F8FD1', '#B72D2D', '#5A6378']

export default function Dashboard() {
  const { t } = useTranslation()
  const kpis = [
    { key: 'storyOpened', target: 35, live: 41 },
    { key: 'pauseOverCancel', target: 25, live: 28 },
    { key: 'womenInCircles', target: 30, live: 34 },
    { key: 'goalSet', target: 20, live: 23 }
  ]

  return (
    <div className="space-y-5" id="kk-dashboard">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-primary">{t('dashboard.title')}</h1>
          <p className="text-muted">{t('dashboard.subtitle')}</p>
        </div>
        <SimulatedDataBadge />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((k) => (
          <Card key={k.key}>
            <div className="text-sm text-muted">{t(`dashboard.kpis.${k.key}`)}</div>
            <div className="text-3xl font-display font-semibold mt-1">{k.live}%</div>
            <div className="text-xs text-muted mt-1">target {k.target}%</div>
            <div className="w-full h-2 bg-line rounded-full overflow-hidden mt-2">
              <div
                className="h-full bg-success"
                style={{ width: `${Math.min(100, (k.live / k.target) * 100)}%` }}
              />
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <Card>
          <div className="font-semibold mb-2">{t('dashboard.growthTitle')}</div>
          <div className="h-60">
            <ResponsiveContainer>
              <LineChart data={growth}>
                <XAxis dataKey="m" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip />
                <Line type="monotone" dataKey="v" stroke="#1B2663" strokeWidth={3} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="text-xs text-muted">Users (lakh) over 12 months</div>
        </Card>
        <Card>
          <div className="font-semibold mb-2">{t('dashboard.langDistTitle')}</div>
          <div className="h-60">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={langDist} dataKey="value" nameKey="name" innerRadius={45} outerRadius={85}>
                  {langDist.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  )
}
