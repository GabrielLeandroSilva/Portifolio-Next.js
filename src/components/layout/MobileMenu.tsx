"use client"

import { Dialog, DialogPanel } from "@headlessui/react"
import { ArrowUpRight, X } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { navLinks } from "@/src/data/nav"
import { EASE_IN, EASE_OUT } from "@/src/lib/motion"
import ThemeButton from "../ui/ThemeButton"

type MobileMenuProps = {
  open: boolean
  onClose: () => void
}

export default function MobileMenu({ open, onClose }: MobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <Dialog
          static
          open={open}
          onClose={onClose}
          className="relative z-[60] lg:hidden"
        >
          <motion.div
            className="fixed inset-0 bg-bg"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.32, ease: EASE_OUT } }}
            exit={{ opacity: 0, transition: { duration: 0.24, ease: EASE_IN } }}
          />
          <DialogPanel className="fixed inset-0 flex flex-col overflow-y-auto bg-bg px-6 pt-2 pb-8 text-ink">
            <motion.div
              className="flex h-14 items-center justify-between"
              initial={{ opacity: 0, y: -10 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.45, ease: EASE_OUT },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.16, ease: EASE_IN },
              }}
            >
              <span className="font-display text-lead leading-none uppercase">
                Gabriel Leandro
              </span>
              <motion.button
                type="button"
                onClick={onClose}
                aria-label="Fechar menu"
                whileTap={{ scale: 0.88 }}
                className="inline-flex h-11 w-11 items-center justify-center"
              >
                <X size={22} aria-hidden="true" />
              </motion.button>
            </motion.div>

            <nav className="mt-10 flex flex-col" aria-label="Menu">
              {navLinks.map((link, index) => (
                <span key={link.href} className="block overflow-hidden py-0.5">
                  <motion.a
                    href={link.href}
                    onClick={onClose}
                    className="block font-display text-[2rem] leading-[1.1] uppercase transition-colors hover:text-accent"
                    initial={{ y: "112%" }}
                    animate={{
                      y: "0%",
                      transition: {
                        duration: 0.65,
                        ease: EASE_OUT,
                        delay: 0.08 + index * 0.06,
                      },
                    }}
                    exit={{
                      y: "112%",
                      transition: { duration: 0.22, ease: EASE_IN },
                    }}
                  >
                    {link.label}
                  </motion.a>
                </span>
              ))}
            </nav>

            <motion.div
              className="mt-auto flex items-center justify-between pt-12"
              initial={{ opacity: 0, y: 14 }}
              animate={{
                opacity: 1,
                y: 0,
                transition: { duration: 0.55, ease: EASE_OUT, delay: 0.28 },
              }}
              exit={{
                opacity: 0,
                transition: { duration: 0.16, ease: EASE_IN },
              }}
            >
              <ThemeButton />
              <motion.a
                href="#trabalho"
                onClick={onClose}
                whileTap={{ scale: 0.96 }}
                className="inline-flex h-11 items-center gap-2 bg-accent px-5 text-small font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                Ver os projetos
                <ArrowUpRight size={16} aria-hidden="true" />
              </motion.a>
            </motion.div>
          </DialogPanel>
        </Dialog>
      )}
    </AnimatePresence>
  )
}
