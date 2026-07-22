import { ThemeProvider } from 'styled-components'
import { ThemeContext } from './ThemeContext'
import { useState, type FC, type ReactNode } from 'react'
import type { ThemeType } from '../types'
import { darkTheme, lightTheme } from '../themes'

interface ProviderProps {
  children: ReactNode
}
export const CustomThemeProvider: FC<ProviderProps> = ({ children }) => {
  const [theme, setTheme] = useState<ThemeType>('light')

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
  }

  const currentThemeObj = theme === 'light' ? lightTheme : darkTheme

  return (
    <ThemeContext value={{ toggleTheme, theme }}>
      <ThemeProvider theme={{ ...currentThemeObj, theme: theme }}>
        {children}
      </ThemeProvider>
    </ThemeContext>
  )
}
