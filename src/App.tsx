import { Navigate, Route, Routes } from 'react-router-dom'
import { TopBar } from './components/layout/TopBar'
import { BottomNav } from './components/layout/BottomNav'
import { DemoModeBanner } from './components/demo/DemoModeBanner'
import { TourOverlay } from './components/tour/TourOverlay'
import { RestartTourButton } from './components/tour/RestartTourButton'
import { ToastProvider } from './components/common/Toast'

import Onboarding from './pages/Onboarding'
import Home from './pages/Home'
import BoloKhata from './pages/BoloKhata'
import MeraGoal from './pages/MeraGoal'
import RukoSocho from './pages/RukoSocho'
import AsliCheck from './pages/AsliCheck'
import Saheli from './pages/Saheli'
import FraudShield from './pages/FraudShield'
import Rights from './pages/Rights'
import WhatsAppSim from './pages/WhatsAppSim'
import IvrSim from './pages/IvrSim'
import Dashboard from './pages/Dashboard'

export default function App() {
  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-bg">
        <DemoModeBanner />
        <TopBar />
        <main className="flex-1">
          <div className="max-w-content mx-auto w-full px-4 py-5 pb-24">
            <Routes>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route path="/onboarding" element={<Onboarding />} />
              <Route path="/home" element={<Home />} />
              <Route path="/bolo-khata" element={<BoloKhata />} />
              <Route path="/mera-goal" element={<MeraGoal />} />
              <Route path="/ruko-socho" element={<RukoSocho />} />
              <Route path="/asli-check" element={<AsliCheck />} />
              <Route path="/saheli" element={<Saheli />} />
              <Route path="/fraud-shield" element={<FraudShield />} />
              <Route path="/rights" element={<Rights />} />
              <Route path="/whatsapp-sim" element={<WhatsAppSim />} />
              <Route path="/ivr-sim" element={<IvrSim />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="*" element={<Navigate to="/home" replace />} />
            </Routes>
          </div>
        </main>
        <BottomNav />
        <RestartTourButton />
        <TourOverlay />
      </div>
    </ToastProvider>
  )
}
