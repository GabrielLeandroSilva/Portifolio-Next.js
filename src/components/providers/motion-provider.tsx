"use client"

import { MotionConfig } from "motion/react"
import { EASE_OUT } from "@/src/lib/motion"

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ duration: 0.7, ease: EASE_OUT }}
    >
      {children}
    </MotionConfig>
  )
}
