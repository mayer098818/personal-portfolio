import { ModeToggle } from '@/pages/ModeToggle'
import { SidebarTrigger } from './SidebarTrigger'
import Layout from '../pages/Layout'

type Props = {
  onDarkModeCLick?: (val: string) => void
}
export const NavBar = ({}: Props) => {
  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-border shadow-sm py-4 transition-shadow dark:bg-black">
      {/* 大屏展示 */}
      <div className="hidden sm:flex justify-between py-4 mx-6 h-10">
        <ModeToggle />
        <div>
          <div className="flex gap-4 ">
            {/* <div className="text-xl font-medium text-muted-foreground hover:text-foreground transition-colors">Expertise</div>
            <div className="text-xl font-medium text-muted-foreground hover:text-foreground transition-colors">timeline</div>
            <div className="text-xl font-medium text-muted-foreground hover:text-foreground transition-colors">projects</div>
            <div className="text-xl font-medium text-muted-foreground hover:text-foreground transition-colors">contact</div> */}
            {['expertise', 'timeline', 'projects', 'contact'].map(section => (
              <div
                key={section}
                className="text-xl font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
                onClick={() => {
                  const el = document.getElementById(section)
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' })
                  }
                }}>
                {section.charAt(0).toUpperCase() + section.slice(1)} {/* 首字母大写显示 */}
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* 小屏样式变化 */}
      <div className="sm:hidden flex justify-between py-4 mx-6 h-10">
        <Layout>
          <SidebarTrigger />
          <ModeToggle />
        </Layout>
      </div>
    </nav>
  )
}
