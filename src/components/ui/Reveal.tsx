"use client"

import { motion } from "motion/react"
import { EASE_OUT } from "@/src/lib/motion"

type RevealProps = {
  children: React.ReactNode
  delay?: number
  y?: number
  className?: string
  once?: boolean
}

export default function Reveal({
  children,
  delay = 0,
  y = 20,
  className = "",
  once = true,
}: RevealProps) {
  return (
    <motion.div
      data-motion
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, margin: "0px 0px -4% 0px" }}
      transition={{ duration: 0.5, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  )
}
