"use client"

import Image from "next/image"
import { ArrowLeft, Bookmark, Share2, ChefHat, Users } from "lucide-react"
import { menuItems as allMenuItems } from "@/lib/menu-data"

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
  onSelectRelated?: (item: any) => void
  onClose: () => void
}

function toSpiceLabel(level: any): { label: string; emoji: string } {
  const n = typeof level === "number" ? level : level === "mild" ? 1 : level === "medium" ? 2 : level === "spicy" ? 3 : 0
  if (n <= 0) return { label: "No Spice", emoji: "•" }
  if (n === 1) return { label: "Mild", emoji: "🔥" }
  if (n === 2) return { label: "Medium", emoji: "🔥" }
  return { label: "Spicy", emoji: "🔥" }
}

export default function DishDetail({ item, language, onSelectRelated, onClose }: DishDetailProps) {
  const name =
    typeof (item as any)?.name === "object"
      ? (item as any)?.name?.[language] ?? (item as any)?.name?.en ?? ""
      : ((item as any)?.name ?? "")
  const description =
    typeof (item as any)?.description === "object"
      ? (item as any)?.description?.[language] ?? (item as any)?.description?.en ?? null
      : (item as any)?.description ??
        ((item as any)?.taste && typeof (item as any)?.taste === "object"
          ? (item as any)?.taste?.[language]
          : (item as any)?.taste) ??
        null
  const ingredients =
    typeof (item as any)?.ingredients === "object"
      ? (item as any)?.ingredients?.[language] ?? (item as any)?.ingredients?.en ?? ""
      : (typeof (item as any)?.ingredients === "string" ? (item as any)?.ingredients : "") ?? ""
  const chefNote =
    (typeof (item as any)?.chefsNote === "string" ? (item as any)?.chefsNote : "") ??
    (typeof (item as any)?.chef_note === "string" ? (item as any)?.chef_note : "") ??
    (typeof description === "string" ? description : "") ??
    ""
  const image = item?.image || "/placeholder.png"
  const serves = (item as any)?.serves ?? null
  const category = (item as any)?.category ?? null
  const spiceLevel = (item as any)?.spiceLevel ?? (item as any)?.spice_level ?? null

  const nutrition = (item as any)?.nutrition ?? null
  const kcal =
    (typeof nutrition?.kcal === "number" ? nutrition.kcal : null) ??
    (typeof (item as any)?.kcal === "number" ? (item as any).kcal : null) ??
    (typeof (item as any)?.calories === "number" ? (item as any).calories : null) ??
    null
  const protein = (typeof nutrition?.protein === "number" ? nutrition.protein : null) ?? (typeof (item as any)?.protein === "number" ? (item as any).protein : null) ?? null
  const fat = (typeof nutrition?.fat === "number" ? nutrition.fat : null) ?? (typeof (item as any)?.fat === "number" ? (item as any).fat : null) ?? null
  const carbs = (typeof nutrition?.carbs === "number" ? nutrition.carbs : null) ?? (typeof (item as any)?.carbs === "number" ? (item as any).carbs : null) ?? null
  const fibre = (typeof nutrition?.fibre === "number" ? nutrition.fibre : null) ?? (typeof (item as any)?.fibre === "number" ? (item as any).fibre : null) ?? null
  const hasNutrition =
    [kcal, protein, fat, carbs, fibre].some((v) => typeof v === "number" && Number.isFinite(v))

  const spice = toSpiceLabel(spiceLevel)
  const taste = (item as any)?.taste ?? null
  const tasteProfile: Record<string, number> =
    (typeof (item as any)?.tasteProfile === "object" && (item as any)?.tasteProfile) ? (item as any).tasteProfile : {}

  const spicyPct =
    typeof spiceLevel === "number"
      ? Math.max(0, Math.min(100, Math.round((spiceLevel / 3) * 100)))
      : spiceLevel === "mild"
        ? 33
        : spiceLevel === "medium"
          ? 66
          : spiceLevel === "spicy"
            ? 100
            : 0

  const bars: Array<{ key: string; label: string; value: number }> = [
    { key: "smoky", label: "Smoky", value: Math.round(Number(tasteProfile.smoky ?? 0)) },
    { key: "tangy", label: "Tangy", value: Math.round(Number(tasteProfile.tangy ?? 0)) },
    { key: "creamy", label: "Creamy", value: Math.round(Number(tasteProfile.creamy ?? 0)) },
    { key: "spicy", label: "Spicy", value: spicyPct },
    { key: "rich", label: "Rich", value: Math.round(Number(tasteProfile.rich ?? 0)) },
  ].filter((b) => typeof b.value === "number" && Number.isFinite(b.value))

  const itemId = String((item as any)?.id ?? "")
  const alsoOrdered = (allMenuItems as any[])
    .filter((d) => d && String((d as any)?.id ?? "") !== itemId && (d as any)?.category === category)
    .slice(0, 3)

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#050300]">
      <div className="mx-auto max-w-[430px] min-h-dvh">
        <div className="relative h-[280px] w-full">
          <Image src={image} alt={name || "Dish"} fill className="object-cover" priority />

          <button
            onClick={onClose}
            className="absolute left-3 top-3 inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white"
            aria-label="Back"
          >
            <ArrowLeft size={18} />
          </button>

          <div className="absolute right-3 top-3 flex items-center gap-2">
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white"
              aria-label="Bookmark"
            >
              <Bookmark size={18} />
            </button>
            <button
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/60 text-white"
              aria-label="Share"
            >
              <Share2 size={18} />
            </button>
          </div>

          <div
            className="absolute bottom-0 left-0 right-0 p-4"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.6) 50%, transparent 100%)",
            }}
          >
            <div className="flex items-end justify-between gap-3">
              <h1 className="text-[28px] font-bold leading-tight text-white">
                {name}
              </h1>
              {item?.price && (
                <div className="text-[22px] font-bold tabular-nums text-primary">
                  ₹{item.price}
                </div>
              )}
            </div>

            <div className="mt-2 flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold"
                style={{ background: "rgba(0,0,0,0.45)", color: "var(--primary)" }}
              >
                🔥 {spice.label}
              </span>

              {taste && (
                <span className="text-xs italic" style={{ color: "var(--secondary-foreground)" }}>
                  {taste}
                </span>
              )}
            </div>

            {(typeof serves === "number" && serves > 0) && (
              <div className="mt-2 flex items-center gap-2 text-sm text-white/90">
                <Users size={16} />
                <span>Serves {serves} {serves === 1 ? "person" : "people"}</span>
              </div>
            )}
          </div>
        </div>

        <div className="space-y-4 px-4 pb-6 pt-4">
          <section className="rounded-2xl bg-card border border-border px-4 py-4" style={{ borderLeft: "3px solid var(--primary)" }}>
            <div className="flex items-center gap-2 font-semibold text-white">
              <ChefHat size={18} style={{ color: "var(--primary)" }} />
              <span>Chef&apos;s Note</span>
            </div>
            <p className="mt-2 text-sm italic leading-relaxed" style={{ color: "var(--secondary-foreground)" }}>
              {chefNote}
            </p>
          </section>

          <section className="rounded-2xl bg-card border border-border px-4 py-4">
            <div className="text-base font-semibold text-white">Taste Profile</div>
            <div className="mt-3 space-y-3">
              {bars.map((b) => (
                <div key={b.key} className="flex items-center gap-3">
                  <div className="w-16 text-[12px] font-medium text-muted-foreground">
                    {b.label}
                  </div>
                  <div className="flex-1">
                    <div className="h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.10)" }}>
                      <div className="h-full rounded-full" style={{ width: `${Math.max(0, Math.min(100, b.value))}%`, background: "var(--primary)" }} />
                    </div>
                  </div>
                  <div className="w-10 text-right text-[12px] font-medium text-white">
                    {Math.max(0, Math.min(100, b.value))}%
                  </div>
                </div>
              ))}
            </div>
          </section>

          {ingredients && (
            <section className="rounded-2xl bg-card border border-border px-4 py-4">
              <div className="text-[11px] font-semibold tracking-wider text-muted-foreground">
                INGREDIENTS
              </div>
              <div className="mt-2 text-sm" style={{ color: "var(--secondary-foreground)" }}>
                {ingredients}
              </div>
            </section>
          )}

          {hasNutrition && (
            <section className="rounded-2xl bg-card border border-border px-4 py-4">
              <div className="text-base font-semibold text-white">
                Nutritional Info*
              </div>

              <div className="mt-4 grid grid-cols-5 overflow-hidden rounded-xl border border-border">
                <div className="px-2 py-3 text-center">
                  <div className="text-lg font-bold tabular-nums text-white">{kcal ?? "-"}</div>
                  <div className="text-[11px] text-muted-foreground">kcal</div>
                </div>
                <div className="px-2 py-3 text-center border-l border-border">
                  <div className="text-lg font-bold tabular-nums text-white">{typeof protein === "number" ? `${protein}g` : "-"}</div>
                  <div className="text-[11px] text-muted-foreground">protein</div>
                </div>
                <div className="px-2 py-3 text-center border-l border-border">
                  <div className="text-lg font-bold tabular-nums text-white">{typeof fat === "number" ? `${fat}g` : "-"}</div>
                  <div className="text-[11px] text-muted-foreground">fat</div>
                </div>
                <div className="px-2 py-3 text-center border-l border-border">
                  <div className="text-lg font-bold tabular-nums text-white">{typeof carbs === "number" ? `${carbs}g` : "-"}</div>
                  <div className="text-[11px] text-muted-foreground">carbs</div>
                </div>
                <div className="px-2 py-3 text-center border-l border-border">
                  <div className="text-lg font-bold tabular-nums text-white">{typeof fibre === "number" ? `${fibre}g` : "-"}</div>
                  <div className="text-[11px] text-muted-foreground">fibre</div>
                </div>
              </div>
            </section>
          )}

          {alsoOrdered.length > 0 && (
            <section className="space-y-3">
              <div className="text-base font-semibold text-white">Guests Also Ordered</div>
              <div className="flex gap-3 overflow-x-auto pb-2">
                {alsoOrdered.map((d: any) => (
                  <button
                    key={String(d.id)}
                    type="button"
                    onClick={() => {
                      onSelectRelated?.(d)
                      try {
                        window.scrollTo({ top: 0, behavior: "smooth" })
                      } catch {}
                    }}
                    className="w-40 flex-shrink-0 rounded-2xl bg-card border border-border p-3 text-left"
                    aria-label={`Open ${String(d.name ?? "dish")}`}
                  >
                    <div className="relative h-24 w-full overflow-hidden rounded-xl">
                      <Image src={d.image || "/placeholder.png"} alt={String(d.name ?? "Dish")} fill className="object-cover" sizes="160px" />
                    </div>
                    <div className="mt-2 line-clamp-1 text-sm font-semibold text-white">{String(d.name ?? "")}</div>
                    <div className="mt-1 text-sm font-bold text-primary">₹{String(d.price ?? "")}</div>
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  )
}