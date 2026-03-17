"use client"

import { Search } from "lucide-react"
import type { Language } from "@/lib/menu-data"
import { uiStrings } from "@/lib/menu-data"

interface SearchBarProps {
  query: string
  onQueryChange: (query: string) => void
  language: Language
}

export function SearchBar({ query, onQueryChange, language }: SearchBarProps) {
  return (
    <div className="px-4 py-3">
      <div className="relative">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          size={18}
          aria-hidden="true"
        />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={uiStrings.searchPlaceholder[language]}
          className="w-full rounded-xl border border-border bg-card py-3 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
          aria-label={uiStrings.searchPlaceholder[language]}
        />
      </div>
    </div>
  )
}
