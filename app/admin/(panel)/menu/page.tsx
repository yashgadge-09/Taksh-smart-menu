"use client"

import Link from 'next/link'

import { MenuTable } from '@/components/admin/MenuTable'
import { Button } from '@/components/ui/button'
import { menuItems } from '@/lib/menu-data'

export default function AdminMenuPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-serif text-2xl font-semibold tracking-wide">
            Menu
          </div>
          <div className="text-muted-foreground text-sm">
            View and manage dishes.
          </div>
        </div>
        <Button asChild size="sm">
          <Link href="/admin/add-dish">+ Add Dish</Link>
        </Button>
      </div>

      <MenuTable items={menuItems} />
    </div>
  )
}

