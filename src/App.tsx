import { ThemeSwitcher } from './components/ThemeSwitcher'
import { CustomThemeProvider } from './CustomThemeProvider'
import { GlobalStyles } from './GlobalStyles'
import { PageWrapper, Subtitle, Title } from './styles'

function App() {
  return (
    <CustomThemeProvider>
      <GlobalStyles />
      <PageWrapper>
        <Title>Light / Dark</Title>
        <Subtitle>Toggle light or dark to customize your interface</Subtitle>
        <ThemeSwitcher />
      </PageWrapper>
    </CustomThemeProvider>
  )
}

export default App
