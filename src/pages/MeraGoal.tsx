import { useState } from 'react'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import { useUserStore } from '../store/useUserStore'
import { PiggyBank, Target } from 'lucide-react'

export default function MeraGoal() {
  const { t } = useTranslation()
  const { goals, addGoal } = useUserStore()
  const [showForm, setShowForm] = useState(false)
  const [preset, setPreset] = useState('retirement')
  const [q1, setQ1] = useState(2)
  const [q2, setQ2] = useState(1)
  const [amount, setAmount] = useState(2000)
  const [done, setDone] = useState(false)
  const q1a = t('goal.q1a') as unknown as string[]
  const q2a = t('goal.q2a') as unknown as string[]
  const g = t('goal.goals') as unknown as Record<string, string>

  return (
    <div className="space-y-5">
      <h1 className="font-display text-2xl text-primary">{t('goal.title')}</h1>

      {goals.map((goal) => (
        <Card key={goal.id}>
          <div className="flex items-center gap-3 mb-3">
            <PiggyBank className="text-accent" size={32} />
            <div className="flex-1">
              <div className="font-semibold text-lg">{goal.name}</div>
              <div className="text-sm text-muted">
                ₹{goal.target.toLocaleString('en-IN')} by {goal.byYear}
              </div>
            </div>
            <div className="font-display text-xl text-success">
              {Math.round((goal.current / goal.target) * 100)}%
            </div>
          </div>
          <div className="w-full h-3 bg-line rounded-full overflow-hidden">
            <div
              className="h-full bg-accent"
              style={{ width: `${Math.round((goal.current / goal.target) * 100)}%` }}
            />
          </div>
        </Card>
      ))}

      <div id="kk-add-goal">
        <Button block variant="accent" onClick={() => setShowForm((v) => !v)}>
          {t('goal.addNew')}
        </Button>
      </div>

      {showForm && (
        <Card>
          <h2 className="text-lg font-semibold mb-3">{t('goal.suitabilityTitle')}</h2>
          <div className="mb-4">
            <label className="block font-semibold mb-2">Goal type</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(g).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setPreset(key)}
                  className={`px-3 py-2 min-h-[44px] rounded-btn border ${preset === key ? 'border-accent bg-highlight' : 'border-line'}`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <Q label={t('goal.q1')} options={q1a} value={q1} onChange={setQ1} />
          <Q label={t('goal.q2')} options={q2a} value={q2} onChange={setQ2} />
          <div className="mb-4">
            <label className="block font-semibold mb-2">{t('goal.q3')}</label>
            <input
              type="range"
              min={500}
              max={25000}
              step={500}
              value={amount}
              onChange={(e) => setAmount(+e.target.value)}
              className="w-full accent-accent"
            />
            <div className="text-right text-lg font-semibold">₹{amount.toLocaleString('en-IN')}</div>
          </div>
          <Button
            block
            onClick={() => {
              addGoal({
                id: 'g' + Date.now(),
                name: g[preset] ?? preset,
                target: amount * 12 * (q1 === 0 ? 1 : q1 === 1 ? 3 : 7),
                current: 0,
                byYear: new Date().getFullYear() + (q1 === 0 ? 1 : q1 === 1 ? 3 : 7)
              })
              setDone(true)
              setShowForm(false)
            }}
          >
            <Target size={20} /> Save goal
          </Button>
          {done && (
            <div className="mt-4 p-4 rounded-btn bg-highlight border border-accent/40">
              <div className="font-semibold mb-1">{t('goal.resultTitle')}</div>
              <p className="text-sm text-muted">{t('goal.resultBody')}</p>
            </div>
          )}
        </Card>
      )}
    </div>
  )
}

function Q({ label, options, value, onChange }: { label: string; options: string[]; value: number; onChange: (n: number) => void }) {
  return (
    <div className="mb-4">
      <label className="block font-semibold mb-2">{label}</label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {options.map((o, i) => (
          <button
            key={i}
            onClick={() => onChange(i)}
            className={`px-3 py-3 min-h-[48px] rounded-btn border ${value === i ? 'border-accent bg-highlight' : 'border-line'}`}
          >
            {o}
          </button>
        ))}
      </div>
    </div>
  )
}
