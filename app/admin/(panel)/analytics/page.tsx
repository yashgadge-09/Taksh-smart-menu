import { AnalyticsCharts } from '@/components/admin/AnalyticsCharts'

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-4">
      <div>
        <div className="font-serif text-2xl font-semibold tracking-wide">
          Analytics
        </div>
        <div className="text-muted-foreground text-sm">
          Track QR scans and engagement (mock data).
        </div>
      </div>

      <AnalyticsCharts />
    </div>
  )
}

