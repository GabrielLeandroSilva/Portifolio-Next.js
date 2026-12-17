"use client"

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { contact } from "@/src/data/projects"

const links = [
  { label: "GitHub", href: contact.github },
  { label: "LinkedIn", href: contact.linkedin },
  { label: "E-mail", href: `mailto:${contact.email}` },
]

export default function Footer() {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  })

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? ["0%", "0%"] : ["58%", "0%"]
  )
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.9],
    reduce ? [1, 1] : [0.25, 1]
  )

  return (
    <footer
      ref={ref}
      className="cover relative z-0 overflow-hidden px-6 pt-10 text-ink"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10">
        <div className="flex flex-col gap-3 text-small md:flex-row md:items-baseline md:justify-between">
          <p className="text-muted">Portfólio de Gabriel Leandro</p>
          <nav className="flex flex-wrap gap-6" aria-label="Links">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="text-ink transition-opacity hover:opacity-70 active:opacity-60"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-muted">© {new Date().getFullYear()}</p>
        </div>

        <div className="overflow-hidden">
          <motion.p
            data-motion
            aria-hidden="true"
            style={{ y, opacity }}
            className="flex w-full items-end justify-between pb-[0.04em] font-display text-display leading-[0.8] uppercase"
          >
            <span className="block">Gabriel</span>
            <span className="block">Leandro</span>
          </motion.p>
        </div>
      </div>
    </footer>
  )
}
