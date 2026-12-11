import en from './en.json'
import hi from './hi.json'
import bn from './bn.json'
import ta from './ta.json'
import te from './te.json'
import mr from './mr.json'

export type LangCode = 'en' | 'hi' | 'bn' | 'ta' | 'te' | 'mr'

export const DICTS: Record<LangCode, any> = { en, hi, bn, ta, te, mr }

export const LANGS: { code: LangCode; native: string; name: string; speechTag: string }[] = [
  { code: 'en', name: 'English', native: 'English', speechTag: 'en-IN' },
  { code: 'hi', name: 'Hindi', native: 'हिन्दी', speechTag: 'hi-IN' },
  { code: 'bn', name: 'Bengali', native: 'বাংলা', speechTag: 'bn-IN' },
  { code: 'ta', name: 'Tamil', native: 'தமிழ்', speechTag: 'ta-IN' },
  { code: 'te', name: 'Telugu', native: 'తెలుగు', speechTag: 'te-IN' },
  { code: 'mr', name: 'Marathi', native: 'मराठी', speechTag: 'mr-IN' }
]
