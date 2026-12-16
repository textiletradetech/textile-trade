import type { Transition, Variants } from "motion/react"

// One easing family for the whole site. Entries decelerate hard, UI changes settle.
export const EASE_OUT = [0.16, 1, 0.3, 1] as const
export const EASE_UI = [0.32, 0.72, 0, 1] as const

export const entry: Transition = { duration: 0.9, ease: EASE_OUT }
export const ui: Transition = { duration: 0.5, ease: EASE_UI }
export const spring: Transition = { type: "spring", stiffness: 100, damping: 20 }

export const rise: Variants = {
  hidden: { opacity: 0, y: 32, filter: "blur(8px)" },
  shown: { opacity: 1, y: 0, filter: "blur(0px)", transition: entry },
}

export const stagger = (gap = 0.06, delay = 0): Variants => ({
  hidden: {},
  shown: { transition: { staggerChildren: gap, delayChildren: delay } },
})
