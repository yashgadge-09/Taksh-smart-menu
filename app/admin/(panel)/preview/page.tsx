import Link from 'next/link'

import { MenuTable } from '@/components/admin/MenuTable'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { menuItems } from '@/lib/menu-data'

export default function AdminPreviewPage() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-serif text-2xl font-semibold tracking-wide">
            Preview Menu
          </div>
          <div className="text-muted-foreground text-sm">
            Sanity-check how your menu content looks.
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button asChild variant="outline" size="sm">
            <Link href="/">Open customer menu</Link>
          </Button>
        </div>
      </div>

      <Card className="border-border/70">
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg">Customer view</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="text-muted-foreground text-sm">
            Use the button above to open the actual customer UI. Below is a quick
            data preview from the same menu dataset.
          </div>
        </CardContent>
      </Card>

      <MenuTable items={menuItems.slice(0, 8)} />
    </div>
  )
}

