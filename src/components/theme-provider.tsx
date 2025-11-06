import { createContext, useContext, useEffect, useState } from 'react'
interface ThemeProps {
  children: React.ReactNode
  defaultTheme: string
  storageKey: string
}
type Theme = 'light' | 'dark'
//   setTheme: (theme: Theme) => void，setTheme: () => null这个没有参数，ts没报错
// 是因为向下兼容，声明的时候有参数，实际初始化可以不加参数
type ThemeProviderState = {
  theme: string
  setTheme: (theme: Theme) => void
}
const initailState = {
  theme: 'light',
  setTheme: () => null
}
// 告诉react，这个ThemeContext里面存放的值，会是ThemeProviderState类型
export const ThemeContext = createContext<ThemeProviderState>(initailState)
const ThemeProvider = ({ children, defaultTheme = 'light', storageKey }: ThemeProps) => {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem(storageKey) as Theme) || defaultTheme)
  const value = {
    theme,
    setTheme
  }
  useEffect(() => {
    // 这里取dom最外层的html
    const root = document.documentElement
    // classList 是 DOM 元素上自带的一个 API，用来操作元素的 class
    // 移除最外层html上所有class，名字为dark和light的
    root.classList.remove('dark', 'light')
    // 把变化的theme存进去
    root.classList.add(theme)
    localStorage.setItem(storageKey, theme)
  }, [theme, storageKey])
  return (
    <>
      <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
    </>
  )
}
export const useTheme = () => {
  const context = useContext(ThemeContext)
  if (!context) {
    // throw 并不会返回值，它直接中断函数

    // TypeScript 知道：如果执行到 throw，那么下面 return 一定不会被执行

    // 所以返回类型依然可以保持为 ThemeProviderState，没有冲突
    throw new Error('useTheme must be used within a ThemeProvider')
  }
  return context
}
export default ThemeProvider
