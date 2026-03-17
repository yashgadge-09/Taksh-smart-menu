"use client"

import Link from 'next/link'
import { useEffect, useState } from "react"

import { MenuTable } from '@/components/admin/MenuTable'
import { Button } from '@/components/ui/button'
import { getDishes } from "@/lib/database"

export default function AdminMenuPage() {
  const [items, setItems] = useState<any[]>([])

  useEffect(() => {
    let mounted = true
    ;(async () => {
      const dishes = await getDishes()
      if (mounted) setItems(dishes || [])
    })()
    return () => {
      mounted = false
    }
  }, [])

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

      <MenuTable items={items as any} />
    </div>
  )
}

