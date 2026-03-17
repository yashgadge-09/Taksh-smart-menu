"use client"

import Image from "next/image"
import { X } from "lucide-react"
import { uiStrings } from "@/lib/menu-data"

type Language = "en" | "hi" | "mr"

interface MenuItem {
  name: {
    en: string
    hi: string
    mr: string
  }
  image?: string
  price?: number
  serves?: number
  ingredients?: {
    en?: string
    hi?: string
    mr?: string
  }
  chef_note?: {
    en?: string
    hi?: string
    mr?: string
  }
}

interface DishDetailProps {
  item: MenuItem
  language: Language
  onClose: () => void
}

export default function DishDetail({ item, language, onClose }: DishDetailProps) {
  const name = item?.name?.[language] ?? ""
  const ingredients =
    (item as any)?.ingredients?.[language] ??
    (typeof (item as any)?.ingredients === "string" ? (item as any)?.ingredients : "") ??
    ""
  const chefNote =
    (item as any)?.chef_note?.[language] ??
    (typeof (item as any)?.chef_note === "string" ? (item as any)?.chef_note : "") ??
    ""
  const image = item?.image || "/placeholder.png"
  const isRemote = typeof image === "string" && /^https?:\/\//i.test(image)
  const startsWithSlash = typeof image === "string" && image.startsWith("/")
  const serves = (item as any)?.serves ?? null
  const category = (item as any)?.category ?? null
  const showSpiceLevel =
    typeof category === "string" &&
    !["Desserts", "Cold Drinks", "Beverages", "Drinks"].includes(category)
  const spiceLevel = (item as any)?.spiceLevel ?? (item as any)?.spice_level ?? null
  const description =
    (item as any)?.description ??
    ((item as any)?.taste && typeof (item as any)?.taste === "object"
      ? (item as any)?.taste?.[language]
      : (item as any)?.taste) ??
    null

  const nutrition = (item as any)?.nutrition
  const calories = (typeof (item as any)?.calories === "number" ? (item as any).calories : nutrition?.calories) ?? null
  const protein = (typeof (item as any)?.protein === "number" ? (item as any).protein : nutrition?.protein) ?? null
  const fat = (typeof (item as any)?.fat === "number" ? (item as any).fat : nutrition?.fat) ?? null
  const carbs = (typeof (item as any)?.carbs === "number" ? (item as any).carbs : nutrition?.carbs) ?? null
  const fibre = (typeof (item as any)?.fibre === "number" ? (item as any).fibre : nutrition?.fibre) ?? null
  const hasNutrition =
    [calories, protein, fat, carbs, fibre].some((v) => typeof v === "number" && Number.isFinite(v))

  return (
    <div className="fixed inset-0 z-50 bg-background overflow-y-auto">
      <div className="mx-auto max-w-md min-h-dvh flex flex-col">

        {/* Image */}
        <div className="relative w-full aspect-[4/3]">
          <Image
            src={image}
            alt={name || "Dish"}
            fill
            className="object-cover"
          />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-4">

          {/* Dish Name */}
          <h1 className="text-xl font-semibold">
            {name}
          </h1>

          {description && (
            <p className="text-sm text-muted-foreground">
              {description}
            </p>
          )}

          {/* Price */}
          {item?.price && (
            <p className="text-lg font-medium">
              ₹{item.price}
            </p>
          )}

          {(typeof serves === "number" && serves > 0) && (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">{uiStrings.serves?.[language] ?? "Serves"}:</span>{" "}
              {serves}
            </p>
          )}

          {showSpiceLevel && spiceLevel && (
            <p className="text-sm text-muted-foreground">
              <span className="font-medium">Spice level:</span> {String(spiceLevel)}
            </p>
          )}

          {/* Ingredients */}
          {ingredients && (
            <div className="rounded-xl bg-secondary/60 border border-border/40 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wider mb-1">
                Ingredients
              </p>

              <p className="text-sm leading-relaxed">
                {ingredients}
              </p>
            </div>
          )}

          {/* Nutritional Info */}
          {hasNutrition && (
            <div className="rounded-xl bg-secondary/60 border border-border/40 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wider mb-3">
                {uiStrings.nutritionalInfo?.[language] ?? "Nutritional info"}
              </p>

              <div className="grid grid-cols-5 gap-3">
                {typeof calories === "number" && Number.isFinite(calories) && (
                  <div className="text-center">
                    <div className="text-sm font-semibold tabular-nums">{calories}</div>
                    <div className="text-[11px] text-muted-foreground">{uiStrings.calories?.[language] ?? "kcal"}</div>
                  </div>
                )}
                {typeof protein === "number" && Number.isFinite(protein) && (
                  <div className="text-center">
                    <div className="text-sm font-semibold tabular-nums">{protein}</div>
                    <div className="text-[11px] text-muted-foreground">{uiStrings.protein?.[language] ?? "protein"}</div>
                  </div>
                )}
                {typeof fat === "number" && Number.isFinite(fat) && (
                  <div className="text-center">
                    <div className="text-sm font-semibold tabular-nums">{fat}</div>
                    <div className="text-[11px] text-muted-foreground">{uiStrings.fat?.[language] ?? "fat"}</div>
                  </div>
                )}
                {typeof carbs === "number" && Number.isFinite(carbs) && (
                  <div className="text-center">
                    <div className="text-sm font-semibold tabular-nums">{carbs}</div>
                    <div className="text-[11px] text-muted-foreground">{uiStrings.carbs?.[language] ?? "carbs"}</div>
                  </div>
                )}
                {typeof fibre === "number" && Number.isFinite(fibre) && (
                  <div className="text-center">
                    <div className="text-sm font-semibold tabular-nums">{fibre}</div>
                    <div className="text-[11px] text-muted-foreground">{uiStrings.fibre?.[language] ?? "fibre"}</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Chef Note */}
          {chefNote && (
            <div className="rounded-xl bg-secondary/60 border border-border/40 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wider mb-1">
                Chef's Note
              </p>

              <p className="text-sm leading-relaxed">
                {chefNote}
              </p>
            </div>
          )}

        </div>
      </div>
    </div>
  )
}