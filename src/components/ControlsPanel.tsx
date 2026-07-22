import { useContext } from 'react'

import { ThemeContext } from '../context/ThemeContext'

import { LanguageContext } from '../context/LanguageContext'
import { translations } from './constants'
import { AdaptiveButton, ControlsPanelWrapper } from '../styles'

export const ControlsPanel = () => {
  const { toggleTheme } = useContext(ThemeContext)
  const { toggleLanguage, currentLanguage } = useContext(LanguageContext)

  const themeButtonContent = translations[currentLanguage].toggleTheme
  const langButtonContent = translations[currentLanguage].toggleLanguage

  return (
    <ControlsPanelWrapper>
      <AdaptiveButton onClick={toggleTheme}>
        {themeButtonContent}
      </AdaptiveButton>

      <AdaptiveButton onClick={toggleLanguage}>
        {langButtonContent}
      </AdaptiveButton>
    </ControlsPanelWrapper>
  )
}
