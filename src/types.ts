export type ThemeType = 'dark' | 'light'

export interface AppThemeStyles {
  background: string
  text: string
  accent: string
  sliderBg: string
  primary: string
  primaryHover: string
  buttonText: string
  buttonShadow: string
}

export interface AppTheme extends AppThemeStyles {
  theme: ThemeType
}

export type LanguageType = 'en' | 'ru' | 'de' | 'es'

export type LanguageContextType = {
  currentLanguage: LanguageType
  toggleLanguage: () => void
}

export type ThemeContextType = {
  theme: ThemeType
  toggleTheme: () => void
}
