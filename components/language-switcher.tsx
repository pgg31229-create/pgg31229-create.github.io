"use client"

import { useLanguage } from "@/lib/language-context"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  return (
    <button
      onClick={() => setLanguage(language === "th" ? "en" : "th")}
      className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors cursor-pointer rounded-md hover:bg-muted"
      aria-label="Switch language"
    >
      <Globe className="w-4 h-4" />
      <span>{language === "th" ? "EN" : "TH"}</span>
    </button>
  )
}
