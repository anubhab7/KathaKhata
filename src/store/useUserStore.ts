import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Goal = {
  id: string
  name: string
  target: number
  current: number
  byYear: number
}

type S = {
  consented: boolean
  setConsented: (v: boolean) => void
  goals: Goal[]
  addGoal: (g: Goal) => void
  reset: () => void
}

const defaultGoals: Goal[] = [
  { id: 'edu', name: 'Beti ki padhai', target: 1000000, current: 620000, byYear: 2033 }
]

export const useUserStore = create<S>()(
  persist(
    (set) => ({
      consented: false,
      setConsented: (consented) => set({ consented }),
      goals: defaultGoals,
      addGoal: (g) => set((s) => ({ goals: [...s.goals, g] })),
      reset: () => set({ consented: false, goals: defaultGoals })
    }),
    { name: 'kk_user' }
  )
)
