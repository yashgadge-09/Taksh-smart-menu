'use client'

import Link from 'next/link'
import { ChefHat } from 'lucide-react'

import { AdminSidebar } from '@/components/admin/AdminSidebar'
import { Button } from '@/components/ui/button'
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar'

export default function AdminPanelLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SidebarProvider defaultOpen>
      <div className="min-h-svh w-full bg-background">
        <AdminSidebar />
        <SidebarInset>
          <header className="border-border/70 bg-background/80 sticky top-0 z-20 flex h-14 items-center justify-between gap-3 border-b px-4 backdrop-blur">
            <div className="flex items-center gap-2">
              <SidebarTrigger />
              <div className="hidden items-center gap-2 md:flex">
                <div className="bg-primary text-primary-foreground grid size-8 place-items-center rounded-lg">
                  <ChefHat className="size-4" />
                </div>
                <div className="font-serif text-sm tracking-wide">TAKSH</div>
                <div className="text-muted-foreground text-xs">Admin Panel</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button asChild variant="outline" size="sm">
                <Link href="/">Open menu</Link>
              </Button>
            </div>
          </header>
          <div className="mx-auto w-full max-w-6xl p-4">{children}</div>
        </SidebarInset>
      </div>
    </SidebarProvider>
  )
}

