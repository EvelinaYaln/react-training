import { ControlsPanel } from './components/ControlsPanel'
import { Header } from './components/Header'
import { UserProfie } from './components/UserProfile'

import { CustomThemeProvider } from './context/CustomThemeProvider'
import { LanguageProvider } from './context/LanguageProvider'
import { GlobalStyles } from './GlobalStyles'
import { PageWrapper } from './styles'

function App() {
  return (
    <CustomThemeProvider>
      <LanguageProvider>
        <GlobalStyles />
        <PageWrapper>
          <Header />
          <UserProfie />
          <ControlsPanel />
        </PageWrapper>
      </LanguageProvider>
    </CustomThemeProvider>
  )
}

export default App
