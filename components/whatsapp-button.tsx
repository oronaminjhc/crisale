"use client"

import { useEffect, useState } from "react"
import { SocialLinks } from "@/components/social-links"

export function WhatsAppButton() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > window.innerHeight * 0.72)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <SocialLinks
      className={`fixed bottom-4 right-4 z-30 gap-2 ${scrolled ? "flex" : "flex lg:hidden"}`}
      buttonClassName="emoji-btn bg-ivory"
    />
  )
}
