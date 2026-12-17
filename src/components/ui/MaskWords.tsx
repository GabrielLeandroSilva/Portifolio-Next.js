"use client"

import { motion, type Variants } from "motion/react"
import { Fragment } from "react"
import { EASE_OUT } from "@/src/lib/motion"

type MaskWordsProps = {
  text: string
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div"
  className?: string
  delay?: number
  stagger?: number
  once?: boolean
}

const wordVariants: Variants = {
  hidden: { y: "115%" },
  visible: {
    y: "0%",
    transition: { duration: 0.5, ease: EASE_OUT },
  },
}

export default function MaskWords({
  text,
  as = "span",
  className = "",
  delay = 0,
  stagger = 0.05,
  once = true,
}: MaskWordsProps) {
  const Tag = motion[as] as typeof motion.div
  const words = text.split(" ")

  return (
    <Tag
      data-motion
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "0px 0px -6% 0px" }}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren: delay },
        },
      }}
    >
      {words.map((word, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="-mb-[0.08em] inline-block overflow-hidden align-top pb-[0.08em]">
            <motion.span
              data-motion
              className="inline-block will-change-transform"
              variants={wordVariants}
            >
              {word}
            </motion.span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  )
}
