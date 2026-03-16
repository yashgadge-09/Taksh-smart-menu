"use client"

import Image from "next/image"
import { X } from "lucide-react"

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
  const ingredients = item?.ingredients?.[language] ?? ""
  const chefNote = item?.chef_note?.[language] ?? ""
  const image = item?.image || "/placeholder.png"
  const isRemote = typeof image === "string" && /^https?:\/\//i.test(image)
  const startsWithSlash = typeof image === "string" && image.startsWith("/")

  // #region agent log
  fetch('http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'711132'},body:JSON.stringify({sessionId:'711132',runId:'run1',hypothesisId:'E',location:'components/dish-detail.tsx:render',message:'DishDetail image src',data:{srcType:typeof image,srcPreview:typeof image==='string'?image.slice(0,160):null,isRemote,startsWithSlash,isPlaceholder:image==='/placeholder.png'},timestamp:Date.now()})}).catch(()=>{});
  // #endregion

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
            onError={(e) => {
              // #region agent log
              const t = e.currentTarget as HTMLImageElement
              fetch('http://127.0.0.1:7368/ingest/d34194fc-da68-4fcf-9cfa-cb082c8782b2',{method:'POST',headers:{'Content-Type':'application/json','X-Debug-Session-Id':'711132'},body:JSON.stringify({sessionId:'711132',runId:'run1',hypothesisId:'F',location:'components/dish-detail.tsx:Image:onError',message:'DishDetail image onError',data:{srcProp:typeof image==='string'?image.slice(0,200):null,currentSrc:t?.currentSrc?.slice(0,200)||null,naturalWidth:t?.naturalWidth??null,naturalHeight:t?.naturalHeight??null},timestamp:Date.now()})}).catch(()=>{});
              // #endregion
            }}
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

          {/* Price */}
          {item?.price && (
            <p className="text-lg font-medium">
              ₹{item.price}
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