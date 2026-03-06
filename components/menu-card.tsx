"use client"

import Image from "next/image"
import { Flame } from "lucide-react"
import type { MenuItem, Language, SpiceLevel } from "@/lib/menu-data"
import { uiStrings } from "@/lib/menu-data"

interface MenuCardProps {
  item: MenuItem
  language: Language
  onSelect: (item: MenuItem) => void
}

function SpiceIndicator({ level }: { level: SpiceLevel }) {
  const config = {
    mild: { count: 1, label: "Mild", color: "text-spice-orange" },
    medium: { count: 2, label: "Medium", color: "text-spice-orange" },
    spicy: { count: 3, label: "Spicy", color: "text-spice-red" },
  }

  const { count, label, color } = config[level]

  return (
    <div className="flex items-center gap-1" aria-label={`Spice level: ${label}`}>
      {Array.from({ length: count }).map((_, i) => (
        <Flame key={i} size={12} className={color} fill="currentColor" />
      ))}
      <span className={`text-[10px] font-medium ${color}`}>{label}</span>
    </div>
  )
}

export function MenuCard({ item, language, onSelect }: MenuCardProps) {
  return (
    <article
      className="flex gap-3 rounded-2xl bg-card p-3 shadow-md shadow-black/20 border border-border/50 transition-all duration-200 hover:shadow-lg hover:shadow-black/30 cursor-pointer active:scale-[0.98]"
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onSelect(item) } }}
      aria-label={`View details for ${item.name.en}`}
    >
      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl">
        <Image
          src={item.image}
          alt={item.name[language]}
          fill
          className="object-cover"
          sizes="96px"
        />
      </div>
      <div className="flex flex-1 flex-col min-w-0 py-0.5">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-serif font-semibold text-sm text-foreground leading-tight line-clamp-1">
            {item.name[language]}
          </h3>
          <span className="text-sm font-bold text-primary font-sans flex-shrink-0">
            {"₹"}{item.price}
          </span>
        </div>
        <div className="mt-1.5">
          <SpiceIndicator level={item.spiceLevel} />
        </div>
        <p className="mt-1 text-[11px] text-warm-gold-muted italic leading-tight">
          {item.taste[language]}
        </p>
        <p className="mt-1 text-[10px] text-muted-foreground leading-tight line-clamp-1">
          <span className="font-medium text-muted-foreground/80">
            {uiStrings.ingredients[language]}:
          </span>{" "}
          {item.ingredients[language]}
        </p>
      </div>
    </article>
  )
}
