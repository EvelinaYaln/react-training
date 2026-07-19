export type ThemeType = 'dark' | 'light'

export interface AppThemeStyles {
  background: string
  text: string
  accent: string
  sliderBg: string
}

export interface AppTheme extends AppThemeStyles {
  theme: ThemeType
}
