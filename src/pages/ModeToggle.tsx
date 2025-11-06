import { Moon, Sun } from 'lucide-react'
import { useTheme } from '@/components/theme-provider'
export function ModeToggle() {
  const { setTheme } = useTheme()
  function handleClick(theme: string) {
    if (theme === 'light') {
      setTheme('dark')
    } else if (theme === 'dark') {
      setTheme('light')
    } else {
      return
    }
  }
  return (
    <>
      <div className="relative">
        <Sun onClick={() => handleClick('light')} className="h-[1.6rem] w-[1.6rem] scale-100 rotate-0 transition-all dark:hidden dark:scale-0 dark:-rotate-90" />
        <Moon onClick={() => handleClick('dark')} className="h-[1.6rem] w-[1.6rem] scale-0 rotate-90 transition-all light:hidden dark:scale-100 dark:rotate-0" />
      </div>
    </>
  )
}
