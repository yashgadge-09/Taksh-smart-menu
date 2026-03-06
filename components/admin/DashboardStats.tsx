'use client'

import { TrendingUp, UtensilsCrossed, Wallet } from 'lucide-react'

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export type DashboardStat = {
  title: string
  value: string
  subtext?: string
  icon?: 'orders' | 'revenue' | 'trending'
}

const iconMap = {
  orders: UtensilsCrossed,
  revenue: Wallet,
  trending: TrendingUp,
} as const

export function DashboardStats({ stats }: { stats: DashboardStat[] }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {stats.map((s) => {
        const Icon = s.icon ? iconMap[s.icon] : UtensilsCrossed
        return (
          <Card key={s.title} className="border-border/70">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center justify-between text-sm font-medium">
                <span className="text-muted-foreground">{s.title}</span>
                <Icon className="text-primary size-4" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="font-serif text-2xl font-semibold tracking-wide">
                {s.value}
              </div>
              {s.subtext ? (
                <div className="text-muted-foreground mt-1 text-xs">
                  {s.subtext}
                </div>
              ) : null}
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}

