'use client'

import { useMemo, useState } from 'react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import type { Category, MenuItem } from '@/lib/menu-data'

type CategoryRow = {
  name: Category
  count: number
}

export function CategoryManager({
  categories,
  items,
}: {
  categories: Category[]
  items: MenuItem[]
}) {
  const [draft, setDraft] = useState('')

  const rows = useMemo<CategoryRow[]>(() => {
    const counts = new Map<Category, number>()
    categories.forEach((c) => counts.set(c, 0))
    items.forEach((i) => counts.set(i.category, (counts.get(i.category) ?? 0) + 1))
    return categories.map((c) => ({ name: c, count: counts.get(c) ?? 0 }))
  }, [categories, items])

  return (
    <div className="grid gap-3 md:grid-cols-2">
      <Card className="border-border/70">
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg">Categories</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {rows.map((r) => (
            <div
              key={r.name}
              className="border-border/70 bg-card/60 flex items-center justify-between rounded-xl border px-3 py-2"
            >
              <div className="font-medium">{r.name}</div>
              <Badge variant="secondary" className="tabular-nums">
                {r.count} items
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-border/70">
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg">Add category</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <Label htmlFor="category-name">Category name</Label>
            <Input
              id="category-name"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="e.g. Snacks"
            />
            <div className="text-muted-foreground text-xs">
              This is a UI scaffold only — wire it to your database later.
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              type="button"
              onClick={() => {
                setDraft('')
              }}
            >
              Save
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={() => setDraft('')}
            >
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

