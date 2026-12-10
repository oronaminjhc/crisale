"use client"

import { useEffect, useState } from "react"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import { useLanguage } from "@/components/language"
import { WhatsAppIcon } from "@/components/whatsapp-icon"

export function WhatsAppButton() {
  const { t } = useLanguage()
  const href = buildWhatsAppUrl(t.whatsapp.general)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > window.innerHeight * 0.72)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  if (!visible) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.label}
      className="fixed bottom-4 right-4 z-30 flex h-12 w-12 items-center justify-center bg-ink text-ivory transition-colors duration-300 hover:bg-forest focus-visible:outline-ivory"
    >
      <WhatsAppIcon className="h-5 w-5" />
    </a>
  )
}
