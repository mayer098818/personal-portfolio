import { useSidebar } from '@/components/ui/sidebar'
import { Menu } from 'lucide-react'
type sidebarProps = {
  className?: string
}
export const SidebarTrigger = ({ className }: sidebarProps) => {
  const { toggleSidebar } = useSidebar()

  return (
    <div onClick={toggleSidebar} className={className}>
      <Menu />
    </div>
  )
}
