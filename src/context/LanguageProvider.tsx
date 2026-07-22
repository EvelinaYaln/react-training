import { useState, type FC, type ReactNode } from 'react'
import type { LanguageType } from '../types'
import { LanguageContext } from './LanguageContext'

interface ProviderProps {
  children: ReactNode
}

const langs = ['en', 'ru', 'de', 'es'] as const
export const LanguageProvider: FC<ProviderProps> = ({ children }) => {
  const [lang, setLang] = useState<LanguageType>('en')

  const toggleLanguage = () => {
    setLang((prev) => {
      const currentIndex = langs.indexOf(prev)
      const nextIndex = (currentIndex + 1) % langs.length
      return langs[nextIndex]
    })
  }

  return (
    <LanguageContext value={{ toggleLanguage, currentLanguage: lang }}>
      {children}
    </LanguageContext>
  )
}
