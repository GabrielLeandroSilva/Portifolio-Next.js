"use client"

import { Menu } from "lucide-react"
import { useState } from "react"
import { navLinks } from "@/src/data/nav"
import MobileMenu from "./MobileMenu"
import ThemeButton from "../ui/ThemeButton"

export default function CoverNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div
        className="enter-up relative z-20 mx-auto flex h-16 w-full max-w-[1440px] items-center justify-end gap-5"
        style={{ "--enter-delay": "560ms" } as React.CSSProperties}
      >
        <nav className="hidden items-center gap-5 md:flex" aria-label="Principal">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-small transition-opacity hover:opacity-70 active:opacity-60"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeButton />
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          className="inline-flex h-11 w-11 items-center justify-center transition-opacity hover:opacity-70 active:opacity-60 md:hidden"
        >
          <Menu size={22} aria-hidden="true" />
        </button>
      </div>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
