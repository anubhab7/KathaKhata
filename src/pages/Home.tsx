import { Link } from 'react-router-dom'
import { Card } from '../components/common/Card'
import { Button } from '../components/common/Button'
import { useTranslation } from '../hooks/useTranslation'
import { useVoice } from '../hooks/useVoice'
import { Play, Pause, TrendingDown, Target, ShieldAlert, Mic, PiggyBank } from 'lucide-react'
import holdings from '../data/mockHoldings.json'
import { SimulatedDataBadge } from '../components/demo/SimulatedDataBadge'

export default function Home() {
  const { t } = useTranslation()
  const { playing, speak, stop } = useVoice(useTranslation().lang)

  return (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl text-primary">{t('home.greeting')}</h1>
          <p className="text-muted">{t('home.monthStory')}</p>
        </div>
        <SimulatedDataBadge />
      </div>

      <Card id="kk-hero" className="bg-gradient-to-br from-highlight to-surface">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={() => (playing ? stop() : speak(t('story.monthly')))}
            aria-label={playing ? t('common.pause') : t('common.play')}
            className="flex items-center justify-center w-16 h-16 rounded-full bg-accent text-white shadow-lg"
          >
            {playing ? <Pause size={32} /> : <Play size={32} />}
          </button>
          <div className="flex-1">
            <div className="font-semibold text-lg">{t('home.playStory')}</div>
            <div className="kk-waveform mt-2" aria-hidden="true">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} style={{ animationPlayState: playing ? 'running' : 'paused' }} />
              ))}
            </div>
          </div>
          <Link to="/bolo-khata">
            <Button variant="ghost">{t('bolo.title')}</Button>
          </Link>
        </div>
      </Card>

      <div className="grid grid-cols-3 gap-3">
        <Card className="text-center">
          <div className="text-xs text-muted">{t('home.totalValue')}</div>
          <div className="text-2xl font-display font-semibold">₹{holdings.totalValue.toLocaleString('en-IN')}</div>
        </Card>
        <Card className="text-center">
          <div className="text-xs text-muted">{t('home.holdings')}</div>
          <div className="text-2xl font-display font-semibold">{holdings.items.length}</div>
        </Card>
        <Card className="text-center">
          <div className="text-xs text-muted">{t('home.changeMonth')}</div>
          <div className="text-2xl font-display font-semibold text-success">+{holdings.monthChangePct}%</div>
        </Card>
      </div>

      <Card id="kk-goal-card">
        <div className="flex items-center gap-3 mb-2">
          <PiggyBank className="text-accent" size={32} />
          <div className="flex-1">
            <div className="font-semibold">{t('home.goalCard')}</div>
          </div>
        </div>
        <div className="w-full h-3 bg-line rounded-full overflow-hidden">
          <div className="h-full bg-accent" style={{ width: '62%' }} />
        </div>
      </Card>

      <Card className="bg-info/5 border-info/30">
        <div className="flex items-start gap-3">
          <TrendingDown className="text-info flex-shrink-0 mt-1" />
          <div className="flex-1">
            <div className="font-semibold">{t('home.marketMood')}</div>
            <Link to="/ruko-socho" className="text-primary underline text-sm">{t('home.seeHistory')}</Link>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-2 gap-3">
        <TileLink to="/bolo-khata" icon={Mic} label={t('home.tiles.bolo')} />
        <TileLink to="/mera-goal" icon={Target} label={t('home.tiles.goal')} />
        <TileLink to="/ruko-socho" icon={TrendingDown} label={t('home.tiles.ruko')} />
        <TileLink to="/asli-check" icon={ShieldAlert} label={t('home.tiles.asli')} />
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <Link to="/whatsapp-sim"><Button block variant="ghost">WhatsApp Sim</Button></Link>
        <Link to="/ivr-sim"><Button block variant="ghost">IVR Sim</Button></Link>
        <Link to="/saheli"><Button block variant="ghost">Saheli</Button></Link>
        <Link to="/rights"><Button block variant="ghost">Rights</Button></Link>
      </div>
    </div>
  )
}

function TileLink({ to, icon: Icon, label }: { to: string; icon: any; label: string }) {
  return (
    <Link to={to} className="bg-surface border border-line rounded-card p-4 min-h-[110px] flex flex-col justify-between hover:border-accent transition">
      <Icon size={28} className="text-primary" />
      <div className="font-semibold">{label}</div>
    </Link>
  )
}
