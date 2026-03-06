"use client"

import { Star } from "lucide-react"
import type { Language } from "@/lib/menu-data"
import { uiStrings } from "@/lib/menu-data"

interface RateButtonProps {
  language: Language
}

export function RateButton({ language }: RateButtonProps) {
  return (
    <div className="px-4 py-6">
      <a
        href="https://www.google.com/maps"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full rounded-xl bg-primary py-3.5 text-primary-foreground font-semibold text-sm shadow-lg shadow-primary/25 transition-all duration-200 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]"
        aria-label={uiStrings.rateUs[language]}
      >
        <Star size={18} fill="currentColor" />
        {uiStrings.rateUs[language]}
      </a>
    </div>
  )
}
