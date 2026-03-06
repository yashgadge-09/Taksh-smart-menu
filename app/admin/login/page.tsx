'use client'

import Link from 'next/link'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function AdminLoginPage() {
  return (
    <div className="min-h-dvh bg-background flex items-center justify-center px-4">
      <Card className="border-border/70 w-full max-w-md">
        <CardHeader>
          <CardTitle className="font-serif text-xl">Admin Login</CardTitle>
          <div className="text-muted-foreground text-sm">
            Sign in to manage your TAKSH menu.
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" placeholder="admin@taksh.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" placeholder="••••••••" />
          </div>
          <div className="flex items-center gap-2">
            <Button asChild className="flex-1">
              <Link href="/admin/dashboard">Sign in</Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/">Menu</Link>
            </Button>
          </div>
          <div className="text-muted-foreground text-xs">
            This is a UI scaffold (no authentication wired yet).
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

