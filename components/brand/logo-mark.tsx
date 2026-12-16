"use client"

import { motion } from "motion/react"
import { EASE_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"

// The three blocks of the app icon's "T", traced from textile-trade-icon.png.
const BLOCKS = [
  "M40 0H323A40 40 0 0 1 363 40V102H0V40A40 40 0 0 1 40 0Z",
  "M0 164H106A36 36 0 0 1 142 200V379H44A44 44 0 0 1 0 335V164Z",
  "M258 164H363V335A44 44 0 0 1 319 379H222V200A36 36 0 0 1 258 164Z",
]

type LogoMarkProps = {
  className?: string
  // Assemble the blocks when the mark scrolls into view.
  assemble?: boolean
  title?: string
}

export function LogoMark({ className, assemble = false, title = "Textile Trade" }: LogoMarkProps) {
  return (
    <svg viewBox="0 0 363 379" className={cn("h-6 w-auto", className)} role="img" aria-label={title}>
      {BLOCKS.map((d, i) =>
        assemble ? (
          <motion.path
            key={i}
            d={d}
            fill="currentColor"
            initial={{ opacity: 0, y: i === 0 ? -40 : 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.1, delay: 0.15 * i, ease: EASE_OUT }}
          />
        ) : (
          <path key={i} d={d} fill="currentColor" />
        ),
      )}
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark className="h-[18px]" />
      <span className="text-[15px] font-medium tracking-[-0.01em]">Textile Trade</span>
    </span>
  )
}
