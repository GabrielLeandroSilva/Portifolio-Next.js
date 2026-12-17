"use client"

import { Moon, Sun } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"
import { useTheme } from "next-themes"
import { useSyncExternalStore } from "react"
import { EASE_OUT, SPRING_SNAPPY } from "@/src/lib/motion"

type ThemeButtonProps = {
  className?: string
}

const subscribe = () => () => {}
const getClientSnapshot = () => true
const getServerSnapshot = () => false

export default function ThemeButton({ className = "" }: ThemeButtonProps) {
  const { resolvedTheme, setTheme } = useTheme()
  const mounted = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  )

  const isDark = mounted && resolvedTheme === "dark"
  const label = !mounted
    ? "Alternar tema"
    : isDark
      ? "Ativar tema claro"
      : "Ativar tema escuro"

  return (
    <motion.button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      whileTap={{ scale: 0.86 }}
      whileHover={{ scale: 1.06 }}
      transition={SPRING_SNAPPY}
      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={!mounted ? "placeholder" : isDark ? "sun" : "moon"}
          className="inline-flex h-[18px] w-[18px] items-center justify-center"
          initial={{ opacity: 0, rotate: -70, scale: 0.5 }}
          animate={{ opacity: 1, rotate: 0, scale: 1 }}
          exit={{ opacity: 0, rotate: 70, scale: 0.5 }}
          transition={{ duration: 0.3, ease: EASE_OUT }}
        >
          {!mounted ? null : isDark ? (
            <Sun size={18} aria-hidden="true" />
          ) : (
            <Moon size={18} aria-hidden="true" />
          )}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  )
}
