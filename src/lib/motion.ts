import type { Transition } from "motion/react"

/** Expo-out: fast arrival, long settle. Used for entrances and reveals. */
export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

/** Short accelerating curve used only for exits (reverse of the entrance). */
export const EASE_IN: [number, number, number, number] = [0.7, 0, 0.84, 0]

/** Gentle ease for moving indicators. */
export const EASE_IN_OUT: [number, number, number, number] = [0.65, 0, 0.35, 1]

/** Soft spring without overshoot: indicators, small panels, taps. */
export const SPRING_SOFT: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
  mass: 0.7,
}

/** Slightly livelier spring for hover micro-interactions. */
export const SPRING_SNAPPY: Transition = {
  type: "spring",
  stiffness: 500,
  damping: 32,
  mass: 0.5,
}
