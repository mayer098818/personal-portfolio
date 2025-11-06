import { NavBar } from './pages/NavBar'
import ThemeProvider from '@/components/theme-provider'
import Main from './pages/Main'
import Expertise from './pages/Expertise'
import TimeLine from './pages/TimeLine'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
function App() {
  return (
    <>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <NavBar />
        <Main />
        <Expertise />
        <TimeLine />
        <Projects />
        <Contact />
      </ThemeProvider>
    </>
  )
}

export default App
