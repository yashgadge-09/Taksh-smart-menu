"use client"

import { useState, useMemo } from "react"
import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { CategoryFilter } from "@/components/category-filter"
import { MenuCard } from "@/components/menu-card"
import { RateButton } from "@/components/rate-button"
import { DishDetail } from "@/components/dish-detail"
import { menuItems, uiStrings } from "@/lib/menu-data"
import type { Category, Language, MenuItem } from "@/lib/menu-data"
import { UtensilsCrossed } from "lucide-react"

export default function MenuPage() {
  const [language, setLanguage] = useState<Language>("en")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null)

  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = selectedCategory ? item.category === selectedCategory : true
      const query = searchQuery.toLowerCase()
      const matchesSearch =
        query === "" ||
        item.name.en.toLowerCase().includes(query) ||
        item.name.hi.includes(query) ||
        item.name.mr.includes(query) ||
        item.ingredients.en.toLowerCase().includes(query)
      return matchesCategory && matchesSearch
    })
  }, [searchQuery, selectedCategory])

  if (selectedDish) {
    return (
      <DishDetail
        item={selectedDish}
        language={language}
        onClose={() => setSelectedDish(null)}
      />
    )
  }

  return (
    <div className="min-h-dvh bg-background mx-auto max-w-md">
      <Header language={language} onLanguageChange={setLanguage} />
      <SearchBar query={searchQuery} onQueryChange={setSearchQuery} language={language} />
      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        language={language}
      />

      <main className="px-4 pb-2">
        <div className="flex flex-col gap-3">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} language={language} onSelect={setSelectedDish} />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <UtensilsCrossed size={40} className="mb-3 opacity-40" />
              <p className="text-sm">{uiStrings.noDishes[language]}</p>
            </div>
          )}
        </div>
      </main>

      <RateButton language={language} />
    </div>
  )
}
