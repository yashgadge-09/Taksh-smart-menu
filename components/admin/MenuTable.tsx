'use client'

import Image from 'next/image'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import type { MenuItem } from '@/lib/menu-data'

type MenuTableProps = {
  items: MenuItem[]
  onEdit?: (item: MenuItem) => void
  onDelete?: (item: MenuItem) => void
}

export function MenuTable({ items, onEdit, onDelete }: MenuTableProps) {
  return (
    <Card className="border-border/70">
      <CardHeader className="pb-3">
        <CardTitle className="font-serif text-lg">Menu Items</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead>Dish Image</TableHead>
              <TableHead>Dish Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Spice Level</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow key={item.id}>
                <TableCell>
                  <div className="bg-muted/40 border-border/60 relative size-12 overflow-hidden rounded-xl border">
                    <Image
                      src={item.image || "/placeholder.png"}
                      alt={item.name.en}
                      fill
                      sizes="48px"
                      className="object-cover"
                      onError={(e) => {
                        // #region agent log
                        const t = e.currentTarget as HTMLImageElement
                        fetch('http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'711132'},body:JSON.stringify({sessionId:'711132',runId:'run1',hypothesisId:'G',location:'components/admin/MenuTable.tsx:Image:onError',message:'Admin MenuTable image onError',data:{id:(item as any)?.id??null,srcProp:typeof (item as any)?.image==='string'?(item as any).image.slice(0,200):null,currentSrc:t?.currentSrc?.slice(0,200)||null,naturalWidth:t?.naturalWidth??null,naturalHeight:t?.naturalHeight??null},timestamp:Date.now()})}).catch(()=>{});
                        // #endregion
                      }}
                    />
                  </div>
                </TableCell>
                <TableCell className="max-w-[14rem]">
                  <div className="min-w-0">
                    <div className="truncate font-medium">{item.name.en}</div>
                    <div className="text-muted-foreground truncate text-xs">
                      {item.ingredients.en}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{item.category}</TableCell>
                <TableCell className="tabular-nums">₹{item.price}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/70">
                    {item.spiceLevel}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => onEdit?.(item)}
                    >
                      Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="ghost"
                      className="text-destructive hover:text-destructive"
                      onClick={() => onDelete?.(item)}
                    >
                      Delete
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

