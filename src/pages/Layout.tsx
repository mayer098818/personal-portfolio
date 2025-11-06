import { SidebarProvider } from '@/components/ui/sidebar'
import { AppSidebar } from '@/components/AppSiderbar'

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main className="w-full mx-auto flex flex-row justify-between">{children}</main>
    </SidebarProvider>
  )
}
