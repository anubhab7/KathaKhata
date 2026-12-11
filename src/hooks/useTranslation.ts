import { DICTS, LangCode } from '../i18n'
import { useLanguageStore } from '../store/useLanguageStore'

function dig(obj: any, path: string): any {
  return path.split('.').reduce((acc, k) => (acc == null ? undefined : acc[k]), obj)
}

export function useTranslation() {
  const lang = useLanguageStore((s) => s.lang)

  function t(path: string, fallback?: string): any {
    const v = dig(DICTS[lang], path)
    if (v !== undefined && v !== null) return v
    const en = dig(DICTS.en, path)
    return en !== undefined && en !== null ? en : (fallback ?? path)
  }

  return { t, lang: lang as LangCode }
}
