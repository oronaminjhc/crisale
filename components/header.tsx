"use client"

import { useEffect, useState } from "react"
import { siteConfig } from "@/lib/config"
import { LanguageToggle, useLanguage } from "@/components/language"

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

        <a
          href="#inicio"
          className="absolute left-1/2 -translate-x-1/2 font-serif text-[1.7rem] italic leading-none tracking-[-0.03em] md:text-[1.85rem]"
        >
          {siteConfig.name}
        </a>

        <div className="flex items-center gap-6">
          <nav aria-label={t.nav.preorder} className="hidden items-center gap-7 lg:flex">
            <InstagramLink label={t.nav.instagram} />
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
          <div className="flex h-[4.5rem] items-center justify-between px-5">
            <button
              type="button"
              className="text-[11px] uppercase tracking-[0.18em]"
              onClick={close}
            >
              {t.nav.close}
            </button>
            <span className="font-serif text-[1.7rem] italic leading-none tracking-[-0.03em]">
              {siteConfig.name}
            </span>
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
            <InstagramLink label={t.nav.instagram} className="menu-link" onNavigate={close} />
          </nav>
          <p className="absolute bottom-8 left-5 text-[11px] uppercase tracking-[0.2em] text-ink/70">
            {siteConfig.location}
          </p>
        </div>
      ) : null}
    </header>
  )
}

function InstagramLink({
  label,
  className = "nav-link",
  onNavigate,
}: {
  label: string
  className?: string
  onNavigate?: () => void
}) {
  const { t } = useLanguage()

  if (!siteConfig.instagramUrl) {
    return (
      <span className={className} aria-disabled="true">
        {label}
        <span className="sr-only">. {t.soon}</span>
      </span>
    )
  }

  return (
    <a
      href={siteConfig.instagramUrl}
      className={className}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onNavigate}
    >
      {label}
    </a>
  )
}
