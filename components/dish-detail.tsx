"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowLeft, Share2, Bookmark, Flame, ChevronDown, Users, ChefHat } from "lucide-react"
import type { MenuItem, Language, SpiceLevel } from "@/lib/menu-data"
import { uiStrings } from "@/lib/menu-data"

interface DishDetailProps {
  item: MenuItem
  language: Language
  onClose: () => void
}

function DietBadge({ type }: { type: "veg" | "non-veg" }) {
  const isVeg = type === "veg"
  return (
    <div
      className={`flex items-center justify-center w-6 h-6 rounded border-2 ${
        isVeg ? "border-veg-green" : "border-spice-red"
      }`}
      aria-label={isVeg ? "Vegetarian" : "Non-vegetarian"}
    >
      <div
        className={`w-3 h-3 rounded-full ${isVeg ? "bg-veg-green" : "bg-spice-red"}`}
      />
    </div>
  )
}

function SpiceIndicator({ level }: { level: SpiceLevel }) {
  const config = {
    mild: { count: 1, label: "Mild", color: "text-spice-orange" },
    medium: { count: 2, label: "Medium", color: "text-spice-orange" },
    spicy: { count: 3, label: "Spicy", color: "text-spice-red" },
  }
  const { count, label, color } = config[level]

  return (
    <div className="flex items-center gap-1.5" aria-label={`Spice level: ${label}`}>
      {Array.from({ length: count }).map((_, i) => (
        <Flame key={i} size={14} className={color} fill="currentColor" />
      ))}
      <span className={`text-xs font-medium ${color}`}>{label}</span>
    </div>
  )
}

function NutritionCard({ item, language }: { item: MenuItem; language: Language }) {
  const { nutrition } = item
  return (
    <div className="rounded-2xl bg-secondary/80 border border-border/50 p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-semibold text-foreground text-base">
          {uiStrings.nutritionalInfo[language]}
        </h3>
      </div>
      <div className="flex items-stretch rounded-xl overflow-hidden bg-card border border-border/30">
        <div className="flex-1 flex flex-col items-center justify-center py-3 px-2">
          <span className="text-lg font-bold text-foreground">{nutrition.calories}</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">{uiStrings.calories[language]}</span>
        </div>
        <div className="w-px bg-border/40" />
        <div className="flex-1 flex flex-col items-center justify-center py-3 px-2">
          <span className="text-lg font-bold text-foreground">{nutrition.protein}g</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">{uiStrings.protein[language]}</span>
        </div>
        <div className="w-px bg-border/40" />
        <div className="flex-1 flex flex-col items-center justify-center py-3 px-2">
          <span className="text-lg font-bold text-foreground">{nutrition.fat}g</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">{uiStrings.fat[language]}</span>
        </div>
        <div className="w-px bg-border/40" />
        <div className="flex-1 flex flex-col items-center justify-center py-3 px-2">
          <span className="text-lg font-bold text-foreground">{nutrition.carbs}g</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">{uiStrings.carbs[language]}</span>
        </div>
        <div className="w-px bg-border/40" />
        <div className="flex-1 flex flex-col items-center justify-center py-3 px-2">
          <span className="text-lg font-bold text-foreground">{nutrition.fibre}g</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">{uiStrings.fibre[language]}</span>
        </div>
      </div>
    </div>
  )
}

function HealthBenefits({ item, language }: { item: MenuItem; language: Language }) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null)

  return (
    <div className="rounded-2xl bg-secondary/80 border border-border/50 p-4">
      <h3 className="font-semibold text-foreground text-xs tracking-widest uppercase mb-4">
        {uiStrings.whatMakesHealthy[language]}
      </h3>
      <div className="flex flex-col gap-1">
        {item.healthBenefits.map((benefit, index) => (
          <button
            key={index}
            onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
            className="flex items-start gap-3 w-full text-left py-3 px-1 rounded-lg transition-colors hover:bg-card/50"
            aria-expanded={expandedIndex === index}
          >
            <svg
              className="flex-shrink-0 mt-0.5"
              width="18"
              height="18"
              viewBox="0 0 18 18"
              fill="none"
              aria-hidden="true"
            >
              <circle cx="9" cy="9" r="9" className="fill-veg-green/20" />
              <path
                d="M5 9l3 3 5-5"
                className="stroke-veg-green"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex-1 min-w-0">
              <span className="text-sm text-foreground">
                <span className="font-semibold">{benefit.title[language]}</span>
                {" - "}
                <span className="text-muted-foreground">{benefit.description[language]}</span>
              </span>
            </div>
            <ChevronDown
              size={16}
              className={`flex-shrink-0 text-muted-foreground transition-transform duration-200 mt-0.5 ${
                expandedIndex === index ? "rotate-180" : ""
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  )
}

export function DishDetail({ item, language, onClose }: DishDetailProps) {
  const servingLabel = item.serves === 1
    ? uiStrings.person[language]
    : uiStrings.people[language]

  return (
    <div className="fixed inset-0 z-50 bg-background overflow-y-auto">
      <div className="mx-auto max-w-md min-h-dvh flex flex-col">
        {/* Hero Image */}
        <div className="relative w-full aspect-[4/3]">
          <Image
            src={item.image}
            alt={item.name[language]}
            fill
            className="object-cover"
            sizes="(max-width: 448px) 100vw, 448px"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />

          {/* Top bar buttons */}
          <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
            <button
              onClick={onClose}
              className="flex items-center justify-center w-10 h-10 rounded-full bg-background/70 backdrop-blur-md text-foreground transition-colors hover:bg-background/90"
              aria-label="Go back"
            >
              <ArrowLeft size={20} />
            </button>
            <div className="flex items-center gap-2">
              <button
                className="flex items-center justify-center w-10 h-10 rounded-full bg-background/70 backdrop-blur-md text-foreground transition-colors hover:bg-background/90"
                aria-label="Bookmark this dish"
              >
                <Bookmark size={18} />
              </button>
              <button
                className="flex items-center justify-center w-10 h-10 rounded-full bg-background/70 backdrop-blur-md text-foreground transition-colors hover:bg-background/90"
                aria-label="Share this dish"
              >
                <Share2 size={18} />
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col gap-5 px-4 pb-8 -mt-4 relative">
          {/* Dish Info Header */}
          <div className="flex flex-col gap-3">
            <DietBadge type={item.dietType} />

            <div className="flex items-start justify-between gap-3">
              <h1 className="text-2xl font-serif font-bold text-foreground leading-tight text-balance">
                {item.name[language]}
              </h1>
              <p className="text-xl font-bold text-primary whitespace-nowrap mt-1">
                {"₹"}{item.price}
              </p>
            </div>

            {/* Highly Reordered badge */}
            {item.popular && (
              <div className="flex items-center gap-2">
                <div className="h-2.5 w-10 rounded-full bg-veg-green" />
                <span className="text-sm text-muted-foreground italic">
                  {uiStrings.highlyReordered[language]}
                </span>
              </div>
            )}

            {/* Taste, Spice, Serving row */}
            <div className="flex items-center gap-4 flex-wrap">
              <SpiceIndicator level={item.spiceLevel} />
              <span className="text-xs text-warm-gold-muted italic">
                {item.taste[language]}
              </span>
            </div>

            {/* Serves */}
            {item.serves && (
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Users size={14} className="text-warm-gold-muted" />
                <span>
                  {uiStrings.serves[language]} {item.serves} {servingLabel}
                </span>
              </div>
            )}

            {/* Chef's Note */}
            <div className="rounded-2xl bg-secondary/60 border border-border/40 px-4 py-4">
              <div className="flex items-center gap-2 mb-2.5">
                <ChefHat size={16} className="text-primary" />
                <h3 className="text-sm font-semibold text-foreground">
                  {uiStrings.chefsNote[language]}
                </h3>
              </div>
              <p className="text-[13px] text-muted-foreground leading-relaxed italic">
                {item.chefsNote[language]}
              </p>
            </div>

            {/* Ingredients */}
            <div className="rounded-xl bg-secondary/60 border border-border/40 px-4 py-3">
              <p className="text-xs font-semibold text-muted-foreground/80 uppercase tracking-wider mb-1.5">
                {uiStrings.ingredients[language]}
              </p>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {item.ingredients[language]}
              </p>
            </div>
          </div>

          {/* Separator */}
          <div className="h-px bg-border/50" />

          {/* Nutrition */}
          <NutritionCard item={item} language={language} />

          {/* Health Benefits */}
          <HealthBenefits item={item} language={language} />
        </div>
      </div>
    </div>
  )
}
