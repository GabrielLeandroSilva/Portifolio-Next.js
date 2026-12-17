"use client"

import { ArrowUpRight, Check, Copy } from "lucide-react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"
import { useEffect, useRef, useState } from "react"
import { contact } from "@/src/data/projects"
import { EASE_OUT } from "@/src/lib/motion"
import MaskWords from "../ui/MaskWords"
import Reveal from "../ui/Reveal"

const rows = [
  {
    label: "WhatsApp",
    value: contact.whatsapp,
    href: contact.whatsappUrl,
  },
  {
    label: "LinkedIn",
    value: "/in/gleandro0795",
    href: contact.linkedin,
  },
  {
    label: "GitHub",
    value: "/GabrielLeandroSilva",
    href: contact.github,
  },
]

export default function Contact() {
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current)
    }
  }, [])

  async function copyEmail() {
    let ok = false
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email)
        ok = true
      }
    } catch {
      ok = false
    }

    if (!ok) {
      const area = document.createElement("textarea")
      area.value = contact.email
      area.setAttribute("readonly", "")
      area.style.position = "fixed"
      area.style.opacity = "0"
      document.body.appendChild(area)
      area.select()
      try {
        ok = document.execCommand("copy")
      } catch {
        ok = false
      }
      document.body.removeChild(area)
    }

    if (!ok) return

    setCopied(true)
    if (timer.current) window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setCopied(false), 2200)
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body =
      message.trim() || "Olá, Gabriel. Vi seu portfólio e queria conversar."
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(
      "Contato pelo portfólio"
    )}&body=${encodeURIComponent(body)}`
  }

  return (
    <section id="contato" className="px-6 pt-28 pb-24 md:pt-40 md:pb-28">
      <div className="mx-auto grid max-w-[1440px] grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 md:col-span-7">
          <MaskWords as="h2" text="Contato" className="text-head text-ink" />
          <Reveal delay={0.04}>
            <p className="mt-8 max-w-[34rem] font-display text-lead uppercase text-ink">
              Tem um projeto em mente? Escreva uma linha e eu respondo.
            </p>
          </Reveal>
          <Reveal delay={0.07}>
            <form
              action={`mailto:${contact.email}`}
              method="get"
              onSubmit={handleSubmit}
              className="mt-8 max-w-[560px]"
            >
              <div className="flex h-16 items-center bg-field pr-1.5 pl-5 focus-within:ring-2 focus-within:ring-accent focus-within:ring-inset">
                <label htmlFor="mensagem" className="sr-only">
                  Mensagem
                </label>
                <input
                  id="mensagem"
                  name="body"
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  placeholder="Conte o que você precisa"
                  className="h-full min-w-0 flex-1 bg-transparent text-body text-[#1c1c1c] placeholder:text-[#55534d] focus:outline-none focus-visible:outline-none"
                />
                <motion.button
                  type="submit"
                  aria-label="Enviar por e-mail"
                  whileHover={reduce ? undefined : { scale: 1.04 }}
                  whileTap={reduce ? undefined : { scale: 0.93 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center bg-accent text-accent-ink transition-opacity hover:opacity-90"
                >
                  <ArrowUpRight size={20} aria-hidden="true" />
                </motion.button>
              </div>
              <p className="mt-4 text-small text-muted">
                Abre seu e-mail com a mensagem pronta.
              </p>
            </form>
          </Reveal>
        </div>

        <div className="col-span-12 md:col-span-4 md:col-start-9 md:self-end">
          <Reveal delay={0.1}>
            <dl className="space-y-6 text-small">
              <div>
                <dt className="text-muted">E-mail</dt>
                <dd className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a
                    href={`mailto:${contact.email}`}
                    className="text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label={copied ? "E-mail copiado" : "Copiar e-mail"}
                    className="inline-flex h-7 items-center text-muted transition-colors hover:text-ink"
                  >
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={copied ? "copied" : "copy"}
                        className="inline-flex items-center gap-1 text-small"
                        initial={{ opacity: 0, y: 6 }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.22, ease: EASE_OUT },
                        }}
                        exit={{
                          opacity: 0,
                          y: -6,
                          transition: { duration: 0.12 },
                        }}
                      >
                        {copied ? (
                          <Check size={13} aria-hidden="true" />
                        ) : (
                          <Copy size={13} aria-hidden="true" />
                        )}
                        {copied ? "Copiado" : "Copiar"}
                      </motion.span>
                    </AnimatePresence>
                  </button>
                </dd>
              </div>

              {rows.map((row) => (
                <div key={row.label}>
                  <dt className="text-muted">{row.label}</dt>
                  <dd className="mt-1">
                    <a
                      href={row.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link inline-flex items-center gap-1 text-ink underline decoration-ink/40 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
                    >
                      {row.value}
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                        className="transition-transform duration-300 ease-out group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                      />
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
