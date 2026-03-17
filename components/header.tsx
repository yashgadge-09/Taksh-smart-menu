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
    <header className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-serif font-bold tracking-wider text-foreground">TAKSH</h1>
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
    <nav
      aria-label="Language selection"
      className="flex items-center rounded-full border border-border bg-transparent p-0.5"
    >
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => onLanguageChange(lang.code)}
          className={`px-3 py-1.5 text-xs font-semibold rounded-full transition-all duration-200 ${
            language === lang.code
              ? "bg-primary text-primary-foreground"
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
