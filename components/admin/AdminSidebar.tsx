'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  BarChart3,
  ChefHat,
  LayoutDashboard,
  ListOrdered,
  Tags,
  View,
} from 'lucide-react'

import { cn } from '@/lib/utils'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from '@/components/ui/sidebar'

const navItems = [
  { title: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { title: 'Menu', href: '/admin/menu', icon: ListOrdered },
  { title: 'Categories', href: '/admin/categories', icon: Tags },
  { title: 'Analytics', href: '/admin/analytics', icon: BarChart3 },
  { title: 'Preview Menu', href: '/admin/preview', icon: View },
] as const

export function AdminSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar variant="inset" collapsible="icon" className="border-sidebar-border">
      <SidebarHeader className="px-3 py-3">
        <div className="flex items-center gap-2 px-1">
          <div className="bg-primary text-primary-foreground grid size-9 place-items-center rounded-xl shadow-sm">
            <ChefHat className="size-5" />
          </div>
          <div className="group-data-[collapsible=icon]:hidden">
            <div className="font-serif text-sm leading-tight tracking-wide">
              TAKSH Admin
            </div>
            <div className="text-muted-foreground text-xs leading-tight">
              Manage your menu
            </div>
          </div>
        </div>
      </SidebarHeader>

      <SidebarSeparator />

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-sidebar-foreground/70">
            Control panel
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (pathname?.startsWith(item.href) &&
                    item.href !== '/admin/dashboard')
                const Icon = item.icon
                return (
                  <SidebarMenuItem key={item.href}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={cn(
                        isActive &&
                          '[&>svg]:text-primary data-[active=true]:bg-sidebar-accent/80',
                      )}
                      tooltip={item.title}
                    >
                      <Link href={item.href}>
                        <Icon />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarRail />
    </Sidebar>
  )
}

