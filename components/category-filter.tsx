"use client"

import { useRef, useEffect } from "react"
import type { Category, Language } from "@/lib/menu-data"
import { categories, categoryLabels, uiStrings } from "@/lib/menu-data"

interface CategoryFilterProps {
  selectedCategory: Category | null
  onCategoryChange: (category: Category | null) => void
  language: Language
}

export function CategoryFilter({ selectedCategory, onCategoryChange, language }: CategoryFilterProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  const activeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (activeRef.current && scrollRef.current) {
      const container = scrollRef.current
      const active = activeRef.current
      const offsetLeft = active.offsetLeft - container.offsetLeft
      const scrollTo = offsetLeft - container.clientWidth / 2 + active.clientWidth / 2
      container.scrollTo({ left: scrollTo, behavior: "smooth" })
    }
  }, [selectedCategory])

  return (
    <div className="px-4 pb-2">
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scrollbar-hide pb-1"
        role="tablist"
        aria-label="Menu categories"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        <button
          onClick={() => onCategoryChange(null)}
          role="tab"
          aria-selected={selectedCategory === null}
          className={`flex-shrink-0 rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
            selectedCategory === null
              ? "bg-primary text-primary-foreground"
              : "bg-card text-muted-foreground border border-border hover:text-foreground"
          }`}
        >
          {uiStrings.all[language]}
        </button>
        {categories.map((category) => (
          <button
            key={category}
            ref={selectedCategory === category ? activeRef : undefined}
            onClick={() => onCategoryChange(category)}
            role="tab"
            aria-selected={selectedCategory === category}
            className={`flex-shrink-0 whitespace-nowrap rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 ${
              selectedCategory === category
                ? "bg-primary text-primary-foreground"
                : "bg-card text-muted-foreground border border-border hover:text-foreground"
            }`}
          >
            {categoryLabels[category][language]}
          </button>
        ))}
      </div>
    </div>
  )
}
