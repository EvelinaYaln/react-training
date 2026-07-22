import { useContext } from 'react'

import { Title } from '../styles'
import { LanguageContext } from '../context/LanguageContext'
import { translations } from './constants'

export const Header = () => {
  const { currentLanguage } = useContext(LanguageContext)

  const headerContent = translations[currentLanguage].welcome
  return (
    <>
      <Title>{headerContent}</Title>
    </>
  )
}
