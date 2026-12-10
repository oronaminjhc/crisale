"use client"

import { useEffect, useState } from "react"
import { siteConfig } from "@/lib/config"
import { LanguageToggle, useLanguage } from "@/components/language"
import { Logo } from "@/components/logo"
import { SocialLinks } from "@/components/social-links"

const links = [
  { href: "#coleccion", key: "collection" },
  { href: "#nosotros", key: "about" },
] as const

const rightLinks = [
  { href: "#coleccion", key: "preorder" },
] as const

export function Header() {
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const previous = document.body.style.overflow
    document.body.style.overflow = "hidden"
    const locked = [document.getElementById("contenido"), document.querySelector("footer")]
    locked.forEach((node) => node?.setAttribute("inert", ""))
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = previous
      locked.forEach((node) => node?.removeAttribute("inert"))
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  function close() {
    setOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-ivory">
      <div className="relative flex h-[4.5rem] items-center justify-between px-5 md:px-8 lg:px-10">
        <button
          type="button"
          className="text-[11px] uppercase tracking-[0.18em] lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(true)}
        >
          {t.nav.menu}
        </button>

        <nav aria-label={t.nav.collection} className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <a key={link.key} href={link.href} className="nav-link">
              {t.nav[link.key]}
            </a>
          ))}
        </nav>

        <a href="#inicio" className="absolute left-1/2 z-10 -translate-x-1/2">
          <Logo priority className="h-9 w-auto sm:h-11 lg:h-14" />
        </a>

        <div className="flex items-center gap-1 sm:gap-3 lg:gap-6">
          <SocialLinks className="hidden sm:flex lg:hidden" />
          <nav aria-label={t.nav.preorder} className="hidden items-center gap-5 lg:flex">
            <SocialLinks />
            {rightLinks.map((link) => (
              <a key={link.key} href={link.href} className="nav-link">
                {t.nav[link.key]}
              </a>
            ))}
          </nav>
          <LanguageToggle />
        </div>
      </div>

      {open ? (
        <div id="site-menu" className="menu-in fixed inset-0 z-50 bg-ivory lg:hidden">
          <div className="relative flex h-[4.5rem] items-center justify-between px-5">
            <button
              type="button"
              className="text-[11px] uppercase tracking-[0.18em]"
              onClick={close}
            >
              {t.nav.close}
            </button>
            <a href="#inicio" onClick={close} className="absolute left-1/2 -translate-x-1/2">
              <Logo className="h-9 w-auto" />
            </a>
            <LanguageToggle />
          </div>
          <nav className="flex flex-col px-5 pt-12" aria-label={t.nav.menu}>
            <a href="#coleccion" className="menu-link" onClick={close}>
              {t.nav.collection}
            </a>
            <a href="#nosotros" className="menu-link" onClick={close}>
              {t.nav.about}
            </a>
            <a href="#coleccion" className="menu-link" onClick={close}>
              {t.nav.preorder}
            </a>
            <SocialLinks className="mt-10" buttonClassName="emoji-btn text-[1.65rem]" />
          </nav>
          <p className="absolute bottom-8 left-5 text-[11px] uppercase tracking-[0.2em] text-ink/70">
            {siteConfig.location}
          </p>
        </div>
      ) : null}
    </header>
  )
}

