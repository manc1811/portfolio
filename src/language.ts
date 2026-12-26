import { createContext, useContext, useEffect, useState } from 'react'

export const JapaneseContext = createContext(false)
export const useJapanese = () => useContext(JapaneseContext)

const storageKey = 'portfolio-language'

function initialJapanese() {
  const lang = new URLSearchParams(location.search).get('lang')
  if (lang === 'ja' || lang === 'en') return lang === 'ja'
  try {
    return localStorage.getItem(storageKey) === 'ja'
  } catch {
    return false
  }
}

export function useLanguageSwitch() {
  const [ja, setJapanese] = useState(initialJapanese)

  useEffect(() => {
    document.documentElement.lang = ja ? 'ja' : 'en'
    document.title = ja ? 'Mansi Rawat | AIエンジニア' : 'Mansi Rawat | AI Engineer'
  }, [ja])

  function toggle() {
    const next = ja ? 'en' : 'ja'
    setJapanese(!ja)
    const url = new URL(location.href)
    url.searchParams.set('lang', next)
    if (url.protocol !== 'file:') history.replaceState(history.state, '', url)
    try {
      localStorage.setItem(storageKey, next)
    } catch {
      // The switch still works when the browser blocks storage.
    }
  }

  return { ja, toggle }
}
