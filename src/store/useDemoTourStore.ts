import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type S = {
  seen: boolean
  active: boolean
  step: number
  start: () => void
  stop: () => void
  next: () => void
  prev: () => void
  go: (n: number) => void
  markSeen: () => void
}

export const TOUR_ROUTES: string[] = [
  '/home',         // 0 language picker
  '/onboarding',   // 1 consent
  '/home',         // 2 greeting
  '/bolo-khata',   // 3 voice player
  '/bolo-khata',   // 4 jargon
  '/mera-goal',    // 5 goal card
  '/mera-goal',    // 6 add goal
  '/ruko-socho',   // 7 ruko
  '/asli-check',   // 8 asli
  '/saheli',       // 9 saheli
  '/fraud-shield', // 10 shield
  '/dashboard'     // 11 dashboard
]

export const useDemoTourStore = create<S>()(
  persist(
    (set) => ({
      seen: false,
      active: false,
      step: 0,
      start: () => set({ active: true, step: 0, seen: true }),
      stop: () => set({ active: false, step: 0, seen: true }),
      next: () => set((s) => ({ step: Math.min(s.step + 1, TOUR_ROUTES.length - 1) })),
      prev: () => set((s) => ({ step: Math.max(s.step - 1, 0) })),
      go: (n) => set({ step: n }),
      markSeen: () => set({ seen: true })
    }),
    {
      name: 'kk_demo_seen',
      version: 3,
      // Only `seen` survives reloads — `active` / `step` are ephemeral UI state
      partialize: (s) => ({ seen: s.seen }) as any
    }
  )
)
