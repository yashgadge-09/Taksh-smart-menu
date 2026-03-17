"use client"

import Image from "next/image"
import type { MenuItem, Language, SpiceLevel } from "@/lib/menu-data"
import { uiStrings } from "@/lib/menu-data"

interface MenuCardProps {
  item: MenuItem
  language: Language
  onSelect: (item: MenuItem) => void
}

function toSpiceDots(level?: SpiceLevel): number {
  if (typeof level === "number") return Math.max(0, Math.min(3, level))
  if (level === "mild") return 1
  if (level === "medium") return 2
  if (level === "spicy") return 3
  return 0
}

function SpiceIndicator({ level }: { level?: SpiceLevel }) {
  const dots = toSpiceDots(level)
  return (
    <div className="flex items-center gap-1" aria-label={`Spice level: ${dots}`}>
      {Array.from({ length: 3 }).map((_, i) => (
        <span
          key={i}
          className={`h-1.5 w-1.5 rounded-full ${
            i < dots ? "bg-primary" : "bg-muted-foreground/25"
          }`}
        />
      ))}
    </div>
  )
}

export function MenuCard({ item, language, onSelect }: MenuCardProps) {

  const imageSrc = item.image || "/placeholder.png"
  const isRemote = typeof imageSrc === "string" && /^https?:\/\//i.test(imageSrc)
  const startsWithSlash = typeof imageSrc === "string" && imageSrc.startsWith("/")
  const category = (item as any)?.category ?? null
  const name =
    typeof (item as any)?.name === "object"
      ? (item as any)?.name?.[language] ?? (item as any)?.name?.en ?? ""
      : ((item as any)?.name ?? "")
  const description =
    typeof (item as any)?.description === "object"
      ? (item as any)?.description?.[language] ?? (item as any)?.description?.en ?? null
      : (item as any)?.description ?? null

  const spiceLevel = (item as any)?.spiceLevel ?? (item as any)?.spice_level ?? 0
  const tags: Array<{ key: string; label: string }> = []
  if ((item as any)?.isGuestFavorite) tags.push({ key: "loved", label: "Most Loved" })
  if ((item as any)?.isChefSpecial) tags.push({ key: "chef", label: "Chef Special" })
  if ((item as any)?.isTrending) tags.push({ key: "trend", label: "Trending" })

  return (
    <article
      className="flex gap-4 rounded-2xl bg-card p-4 border border-border transition cursor-pointer"
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${name}`}
    >

      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl">
        <Image
          src={imageSrc}
          alt={name || "Dish"}
          fill
          className="object-cover"
          sizes="96px"
          onError={(e) => {
            // #region agent log
            const t = e.currentTarget as HTMLImageElement
            fetch('/api/agent-log',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({sessionId:'711132',runId:'run2',hypothesisId:'IMG2',location:'components/menu-card.tsx:Image:onError',message:'MenuCard image onError',data:{id:(item as any)?.id??null,srcProp:String((item as any)?.image??''),resolvedSrc:String(imageSrc),currentSrc:t?.currentSrc?.slice(0,200)||null,naturalWidth:t?.naturalWidth??null,naturalHeight:t?.naturalHeight??null,isRemote,startsWithSlash},timestamp:Date.now()})}).catch(()=>{});
            // #endregion
          }}
        />
      </div>

      <div className="flex flex-1 flex-col justify-between">

        <div>
          <h3 className="text-[15px] font-semibold text-foreground">
            {name}
          </h3>

          {description && (
            <p className="mt-1 line-clamp-2 text-[12px] text-muted-foreground">
              {description}
            </p>
          )}

          {tags.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {tags.map((t) => (
                <span
                  key={t.key}
                  className="rounded-full border px-2.5 py-1 text-[11px] font-medium"
                  style={{
                    background: "var(--tag-bg)",
                    borderColor: "var(--tag-border)",
                    color: "var(--primary)",
                  }}
                >
                  {t.label}
                </span>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-between mt-3">

          <span className="text-[15px] font-semibold text-foreground">
            ₹{item.price}
          </span>

          <div className="flex items-center gap-2">
            <SpiceIndicator level={spiceLevel} />
          </div>

        </div>

      </div>
    </article>
  )
}
