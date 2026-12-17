"use client"

import { ArrowUpRight } from "lucide-react"
import { motion } from "motion/react"
import { SPRING_SNAPPY } from "@/src/lib/motion"

type ActionLinkProps = {
  href: string
  children: React.ReactNode
  className?: string
  onClick?: () => void
}

export default function ActionLink({
  href,
  children,
  className = "",
  onClick,
}: ActionLinkProps) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      initial="rest"
      animate="rest"
      whileHover="hover"
      whileTap={{ scale: 0.97 }}
      className={`items-center justify-center gap-2 text-small font-medium transition-colors ${className}`}
    >
      <span>{children}</span>
      <motion.span
        className="inline-flex"
        variants={{
          rest: { x: 0, y: 0 },
          hover: { x: 3, y: -3 },
        }}
        transition={SPRING_SNAPPY}
      >
        <ArrowUpRight size={16} aria-hidden="true" />
      </motion.span>
    </motion.a>
  )
}
