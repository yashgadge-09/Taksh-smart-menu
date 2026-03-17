"use client"

import Link from 'next/link'
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { MenuTable } from '@/components/admin/MenuTable'
import { Button } from '@/components/ui/button'
import { deleteDish, getDishes } from "@/lib/database"

export default function AdminMenuPage() {
  const [items, setItems] = useState<any[]>([])
  const router = useRouter()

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

      <MenuTable
        items={items as any}
        onEdit={(item: any) => router.push(`/admin/edit-dish/${item.id}`)}
        onDelete={async (item: any) => {
          const ok = confirm(`Delete "${item?.name?.en ?? "this dish"}"?`)
          if (!ok) return
          const deleted = await deleteDish(item.id)
          if (!deleted) {
            alert("Failed to delete dish. Please check RLS / permissions.")
            return
          }
          setItems((prev) => prev.filter((d: any) => d.id !== item.id))
        }}
      />
    </div>
  )
}

