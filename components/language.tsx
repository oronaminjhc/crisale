"use client"

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react"
import { Globe } from "lucide-react"
import { dictionary, type Dictionary, type Locale } from "@/lib/dictionary"

type LanguageValue = {
  locale: Locale
  t: Dictionary
  toggle: () => void
}

const LanguageContext = createContext<LanguageValue | null>(null)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("es")

  useEffect(() => {
    document.documentElement.lang = locale === "es" ? "es-CO" : "en"
  }, [locale])

  const value = useMemo<LanguageValue>(
    () => ({
      locale,
      t: dictionary[locale],
      toggle: () => setLocale((current) => (current === "es" ? "en" : "es")),
    }),
    [locale],
  )

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  )
}

export function useLanguage() {
  const value = useContext(LanguageContext)
  if (!value) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return value
}

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { t, toggle } = useLanguage()

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.languageLabel}
      className={`inline-flex h-11 items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] ${className}`}
    >
      <Globe className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
      <span>{t.languageCode}</span>
    </button>
  )
}
