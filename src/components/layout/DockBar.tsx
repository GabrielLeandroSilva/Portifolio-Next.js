"use client"

import { Menu } from "lucide-react"
import { motion } from "motion/react"
import { useEffect, useState } from "react"
import { navLinks } from "@/src/data/nav"
import { EASE_IN, EASE_OUT, SPRING_SOFT } from "@/src/lib/motion"
import ActionLink from "../ui/ActionLink"
import ThemeButton from "../ui/ThemeButton"
import MobileMenu from "./MobileMenu"

export default function DockBar() {
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let frame = 0

    const update = () => {
      frame = 0
      const viewport = window.innerHeight
      setVisible(window.scrollY > viewport * 0.55)

      const marker = viewport * 0.4
      let current = ""
      for (const link of navLinks) {
        const section = document.getElementById(link.id)
        if (section && section.getBoundingClientRect().top <= marker) {
          current = link.id
        }
      }
      setActive(current)
    }

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      if (frame) window.cancelAnimationFrame(frame)
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
    }
  }, [])

  return (
    <>
      <motion.header
        inert={!visible}
        aria-hidden={!visible}
        initial={false}
        animate={visible ? "shown" : "hidden"}
        variants={{
          hidden: {
            y: "-100%",
            opacity: 0,
            transition: { duration: 0.28, ease: EASE_IN },
          },
          shown: {
            y: "0%",
            opacity: 1,
            transition: { duration: 0.45, ease: EASE_OUT },
          },
        }}
        className="fixed inset-x-0 top-0 z-50 bg-bg px-6 text-ink"
      >
        <div className="mx-auto flex h-14 max-w-[1440px] items-center gap-4">
          <a
            href="#top"
            className="shrink-0 transition-opacity hover:opacity-70 active:opacity-60"
          >
            <span className="font-display text-lead leading-none tracking-[-0.01em] uppercase">
              Gabriel Leandro
            </span>
          </a>
          <div className="ml-auto flex items-center gap-1.5 lg:gap-4">
            <nav
              className="hidden items-center gap-5 lg:flex"
              aria-label="Principal"
            >
              {navLinks.map((link) => {
                const isActive = active === link.id
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative text-small transition-opacity hover:opacity-70 active:opacity-60 ${
                      isActive ? "text-ink" : "text-ink/80"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="dock-active"
                        className="absolute -bottom-2 left-0 right-0 mx-auto h-1.5 w-1.5 bg-accent"
                        transition={SPRING_SOFT}
                      />
                    )}
                  </a>
                )
              })}
            </nav>
            <ThemeButton />
            <ActionLink
              href="#trabalho"
              className="hidden h-11 bg-accent px-5 whitespace-nowrap text-accent-ink hover:opacity-90 sm:inline-flex"
            >
              Ver os projetos
            </ActionLink>
            <motion.button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
              whileTap={{ scale: 0.9 }}
              className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </motion.header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
