"use client"

import type { Language } from "@/lib/menu-data"

interface HeaderProps {
  language: Language
  onLanguageChange: (lang: Language) => void
}

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "hi", label: "HI" },
  { code: "mr", label: "MR" },
]

export function Header({ language, onLanguageChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-serif font-bold text-sm">T</span>
          </div>
          <h1 className="text-xl font-serif font-bold tracking-wider text-primary">TAKSH</h1>
        </div>
        <LanguageToggle language={language} onLanguageChange={onLanguageChange} />
      </div>
    </header>
  )
}

function LanguageToggle({
  language,
  onLanguageChange,
}: {
  language: Language
  onLanguageChange: (lang: Language) => void
}) {
  return (
    <nav aria-label="Language selection" className="flex items-center rounded-lg bg-secondary p-0.5">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onLanguageChange(lang.code)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
            language === lang.code
              ? "bg-primary text-primary-foreground shadow-sm"
              : "text-muted-foreground hover:text-foreground"
          }`}
          aria-label={`Switch to ${lang.label}`}
          aria-pressed={language === lang.code}
        >
          {lang.label}
        </button>
      ))}
    </nav>
  )
}
