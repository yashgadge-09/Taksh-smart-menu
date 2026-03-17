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
                      alt={typeof (item as any)?.name === "object" ? (item as any)?.name?.en ?? "Dish" : String((item as any)?.name ?? "Dish")}
                      fill
                      sizes="48px"
                      className="object-cover"
                      onError={(e) => {
                        // #region agent log
                        const t = e.currentTarget as HTMLImageElement
                        fetch('/api/agent-log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId:'711132',runId:'run2',hypothesisId:'IMG1',location:'components/admin/MenuTable.tsx:Image:onError',message:'Admin image onError',data:{id:(item as any)?.id??null,srcProp:String((item as any)?.image??''),currentSrc:t?.currentSrc?.slice(0,200)||null,naturalWidth:t?.naturalWidth??null,naturalHeight:t?.naturalHeight??null},timestamp:Date.now()})}).catch(()=>{});
                        // #endregion
                      }}
                    />
                  </div>
                </TableCell>
                <TableCell className="max-w-[14rem]">
                  <div className="min-w-0">
                    <div className="truncate font-medium">
                      {typeof (item as any)?.name === "object"
                        ? (item as any)?.name?.en ?? ""
                        : String((item as any)?.name ?? "")}
                    </div>
                    <div className="text-muted-foreground truncate text-xs">
                      {(item as any)?.ingredients?.en ??
                        (item as any)?.ingredients?.hi ??
                        (item as any)?.ingredients?.mr ??
                        (typeof (item as any)?.ingredients === 'string'
                          ? (item as any)?.ingredients
                          : '')}
                    </div>
                  </div>
                </TableCell>
                <TableCell>{(item as any)?.category ?? ''}</TableCell>
                <TableCell className="tabular-nums">₹{item.price}</TableCell>
                <TableCell>
                  <Badge variant="outline" className="border-border/70">
                    {(item as any)?.spiceLevel ?? (item as any)?.spice_level ?? ''}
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

