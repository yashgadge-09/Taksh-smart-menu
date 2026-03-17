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

function SpiceIndicator({ level }: { level?: SpiceLevel }) {

  const config = {
    mild: { count: 1, label: "Mild", color: "text-orange-400" },
    medium: { count: 2, label: "Medium", color: "text-orange-500" },
    spicy: { count: 3, label: "Spicy", color: "text-red-500" },
  }

  if (!level || !config[level]) return null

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

  const imageSrc = item.image || "/placeholder.png"
  const isRemote = typeof imageSrc === "string" && /^https?:\/\//i.test(imageSrc)
  const startsWithSlash = typeof imageSrc === "string" && imageSrc.startsWith("/")
  const category = (item as any)?.category ?? null
  const serves = (item as any)?.serves ?? null
  const description =
    (item as any)?.description ??
    ((item as any)?.taste && typeof (item as any)?.taste === "object"
      ? (item as any)?.taste?.[language]
      : (item as any)?.taste) ??
    null

  const showSpiceLevel =
    typeof category === "string" &&
    !["Desserts", "Cold Drinks", "Beverages", "Drinks"].includes(category)

  return (
    <article
      className="flex gap-3 rounded-2xl bg-card p-3 shadow-md shadow-black/20 border border-border/50 transition cursor-pointer"
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      aria-label={`View details for ${item.name?.en}`}
    >

      <div className="relative h-24 w-24 flex-shrink-0 overflow-hidden rounded-xl">
        <Image
          src={imageSrc}
          alt={item.name?.[language] || "Dish"}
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
          <h3 className="font-semibold text-sm">
            {item.name?.[language]}
          </h3>

          {description && (
            <p className="text-xs text-muted-foreground mt-1 line-clamp-2">
              {description}
            </p>
          )}

          {((item as any)?.ingredients?.[language] || (item as any)?.ingredients) && (
            <p className="text-xs text-muted-foreground mt-1">
              <span className="font-medium">
                {uiStrings.ingredients[language]}:
              </span>{" "}
              {(item as any)?.ingredients?.[language] ?? (item as any)?.ingredients}
            </p>
          )}

          {typeof serves === "number" && serves > 0 && (
            <p className="text-xs text-muted-foreground mt-1">
              <span className="font-medium">
                {uiStrings.serves?.[language] ?? "Serves"}:
              </span>{" "}
              {serves}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between mt-2">

          <span className="font-semibold text-sm">
            ₹{item.price}
          </span>

          {showSpiceLevel && <SpiceIndicator level={(item as any)?.spiceLevel ?? (item as any)?.spice_level} />}

        </div>

      </div>
    </article>
  )
}
