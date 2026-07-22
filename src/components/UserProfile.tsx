import { useContext } from 'react'

import { Subtitle } from '../styles'
import { LanguageContext } from '../context/LanguageContext'
import { translations } from './constants'

export const UserProfie = () => {
  const { currentLanguage } = useContext(LanguageContext)

  const subtitleContent = translations[currentLanguage].profile
  return (
    <>
      <Subtitle>{subtitleContent}</Subtitle>
    </>
  )
}
