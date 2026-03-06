'use client'

import {
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  XAxis,
} from 'recharts'

import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

type TrendPoint = {
  day: string
  scans: number
  favourites: number
}

const config = {
  scans: { label: 'QR scans', color: 'var(--color-warm-gold)' },
  favourites: { label: 'Favourites', color: 'var(--color-spice-orange)' },
} satisfies ChartConfig

export function AnalyticsCharts({
  trends = [
    { day: 'Mon', scans: 120, favourites: 28 },
    { day: 'Tue', scans: 148, favourites: 35 },
    { day: 'Wed', scans: 162, favourites: 31 },
    { day: 'Thu', scans: 190, favourites: 44 },
    { day: 'Fri', scans: 240, favourites: 61 },
    { day: 'Sat', scans: 310, favourites: 88 },
    { day: 'Sun', scans: 220, favourites: 55 },
  ],
}: {
  trends?: TrendPoint[]
}) {
  return (
    <div className="grid gap-3 lg:grid-cols-2">
      <Card className="border-border/70">
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg">Weekly QR scans</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={config} className="h-60 w-full">
            <LineChart data={trends} margin={{ left: 10, right: 10 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
              <Line
                type="monotone"
                dataKey="scans"
                stroke="var(--color-scans)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="border-border/70">
        <CardHeader className="pb-3">
          <CardTitle className="font-serif text-lg">
            Scans vs favourites
          </CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={config} className="h-60 w-full">
            <BarChart data={trends} margin={{ left: 10, right: 10 }}>
              <CartesianGrid vertical={false} />
              <XAxis
                dataKey="day"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <ChartLegend content={<ChartLegendContent />} />
              <Bar
                dataKey="scans"
                fill="var(--color-scans)"
                radius={[6, 6, 0, 0]}
              />
              <Bar
                dataKey="favourites"
                fill="var(--color-favourites)"
                radius={[6, 6, 0, 0]}
              />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  )
}

