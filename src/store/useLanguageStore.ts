import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { LangCode } from '../i18n'

type S = {
  lang: LangCode
  setLang: (l: LangCode) => void
}

export const useLanguageStore = create<S>()(
  persist(
    (set) => ({
      lang: 'en',
      setLang: (lang) => set({ lang })
    }),
    { name: 'kk_lang', version: 2 }
  )
)
