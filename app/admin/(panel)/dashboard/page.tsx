import { DashboardStats } from '@/components/admin/DashboardStats'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function AdminDashboardPage() {
  return (
    <div className="space-y-4">
      <div>
        <div className="font-serif text-2xl font-semibold tracking-wide">
          Dashboard
        </div>
        <div className="text-muted-foreground text-sm">
          Quick health check of your menu performance.
        </div>
      </div>

      <DashboardStats
        stats={[
          {
            title: 'Today’s QR scans',
            value: '248',
            subtext: '+12% vs yesterday',
            icon: 'orders',
          },
          {
            title: 'Estimated revenue',
            value: '₹18,420',
            subtext: 'Based on top items',
            icon: 'revenue',
          },
          {
            title: 'Trending category',
            value: 'Starters',
            subtext: 'Paneer Tikka leading',
            icon: 'trending',
          },
        ]}
      />

      <Card className="border-border/70">
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg">Next steps</CardTitle>
        </CardHeader>
        <CardContent className="text-muted-foreground space-y-2 text-sm">
          <div>
            - Update prices or mark items as popular in the{' '}
            <span className="text-foreground">Menu</span> tab.
          </div>
          <div>
            - Add new sections in{' '}
            <span className="text-foreground">Categories</span>.
          </div>
          <div>
            - Track scans and favourites in{' '}
            <span className="text-foreground">Analytics</span>.
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

