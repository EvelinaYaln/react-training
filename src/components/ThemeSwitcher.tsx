import { useContext } from 'react'
import { useTheme } from 'styled-components'
import { ThemeContext } from '../ThemeContext'
import type { AppTheme } from '../types'
import { HiddenInput, Slider, SwitchLabel } from '../styles'

export const ThemeSwitcher = () => {
  const toggleTheme = useContext(ThemeContext)

  const theme = useTheme() as AppTheme

  return (
    <SwitchLabel>
      <HiddenInput
        type="checkbox"
        checked={theme.theme === 'dark'}
        onChange={toggleTheme}
      />
      <Slider />
    </SwitchLabel>
  )
}
