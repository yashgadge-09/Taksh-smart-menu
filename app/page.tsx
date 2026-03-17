"use client"


import { useState, useMemo, useEffect } from "react"
import type { Language, Category } from "@/lib/menu-data"
import { menuItems as mockMenuItems } from "@/lib/menu-data"

import { Header } from "@/components/header"
import { SearchBar } from "@/components/search-bar"
import { CategoryFilter } from "@/components/category-filter"
import { MenuCard } from "@/components/menu-card"
import { RateButton } from "@/components/rate-button"
import DishDetail from "@/components/dish-detail"

import { UtensilsCrossed } from "lucide-react"

export default function MenuPage() {
  const [menuItems, setMenuItems] = useState<any[]>([])
  const [language, setLanguage] = useState<Language>("en")
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null)
  const [selectedDish, setSelectedDish] = useState<any | null>(null)

  // Customer menu uses local mock data (lib/menu-data.ts)
  useEffect(() => {
    setMenuItems(mockMenuItems)
  }, [])

  // Filter dishes
  const filteredItems = useMemo(() => {
    return menuItems.filter((item) => {
      const matchesCategory = selectedCategory
        ? item.category === selectedCategory
        : true

      const query = searchQuery.toLowerCase()

      const matchesSearch =
        query === "" ||
        item.name_en?.toLowerCase().includes(query) ||
        item.name_hi?.includes(query) ||
        item.name_mr?.includes(query) ||
        item.name?.en?.toLowerCase().includes(query) ||
        item.name?.hi?.includes(query) ||
        item.name?.mr?.includes(query) ||
        item.ingredients?.toLowerCase().includes(query)

      return matchesCategory && matchesSearch
    })
  }, [menuItems, searchQuery, selectedCategory])

  const mostLoved = useMemo(
    () => filteredItems.filter((i) => (i as any)?.isGuestFavorite),
    [filteredItems],
  )
  const chefRecs = useMemo(
    () => filteredItems.filter((i) => (i as any)?.isChefSpecial),
    [filteredItems],
  )
  const trending = useMemo(
    () => filteredItems.filter((i) => (i as any)?.isTrending),
    [filteredItems],
  )

  // Show dish details
  if (selectedDish) {
    return (
      <DishDetail
        item={selectedDish}
        language={language}
        onSelectRelated={setSelectedDish}
        onClose={() => setSelectedDish(null)}
      />
    )
  }

  return (
    <div className="min-h-dvh w-full bg-background max-w-[430px] mx-auto">
      <Header language={language} onLanguageChange={setLanguage} />

      <SearchBar
        query={searchQuery}
        onQueryChange={setSearchQuery}
        language={language}
      />

      <CategoryFilter
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        language={language}
      />

      <main className="px-4 pb-2">
        <div className="flex flex-col gap-5">
          {mostLoved.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-serif text-base font-semibold">Most Loved</h2>
              <div className="flex flex-col gap-3">
                {mostLoved.map((item) => (
                  <MenuCard
                    key={`loved-${item.id}`}
                    item={item}
                    language={language}
                    onSelect={setSelectedDish}
                  />
                ))}
              </div>
            </section>
          )}

          {chefRecs.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-serif text-base font-semibold">Chef Recommendations</h2>
              <div className="flex flex-col gap-3">
                {chefRecs.map((item) => (
                  <MenuCard
                    key={`chef-${item.id}`}
                    item={item}
                    language={language}
                    onSelect={setSelectedDish}
                  />
                ))}
              </div>
            </section>
          )}

          {trending.length > 0 && (
            <section className="space-y-3">
              <h2 className="font-serif text-base font-semibold">Trending Today</h2>
              <div className="flex flex-col gap-3">
                {trending.map((item) => (
                  <MenuCard
                    key={`trend-${item.id}`}
                    item={item}
                    language={language}
                    onSelect={setSelectedDish}
                  />
                ))}
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h2 className="font-serif text-base font-semibold">All Dishes</h2>
            <div className="flex flex-col gap-3">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <MenuCard
                key={item.id}
                item={item}
                language={language}
                onSelect={setSelectedDish}
              />
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
              <UtensilsCrossed size={40} className="mb-3 opacity-40" />
              <p className="text-sm">No dishes found</p>
            </div>
          )}
            </div>
          </section>
        </div>
      </main>

      <RateButton language={language} />
    </div>
  )
}