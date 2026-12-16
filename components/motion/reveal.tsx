"use client"

import { motion, type HTMLMotionProps } from "motion/react"
import { EASE_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"

type RevealProps = HTMLMotionProps<"div"> & {
  delay?: number
  y?: number
  amount?: number
}

// Heavy fade-up with a blur that resolves as the element settles. Runs once.
export function Reveal({ delay = 0, y = 32, amount = 0.3, className, children, ...props }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount }}
      transition={{ duration: 0.9, delay, ease: EASE_OUT }}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  )
}

type KineticTextProps = {
  text: string
  // Words to set in the heavier weight, matched exactly.
  emphasis?: string[]
  className?: string
  delay?: number
  as?: "h1" | "h2" | "p"
  // Animate on mount (hero) instead of on scroll into view.
  onMount?: boolean
}

// Word-by-word rise from a mask with a soft blur, in the style of Componentry's Kinetic Text Reveal.
export function KineticText({ text, emphasis = [], className, delay = 0, as = "h2", onMount }: KineticTextProps) {
  const Tag = motion[as]
  const words = text.split(" ")
  const trigger = onMount
    ? { initial: "hidden", animate: "shown" }
    : { initial: "hidden", whileInView: "shown", viewport: { once: true, amount: 0.5 } }

  return (
    <Tag
      className={cn("text-balance", className)}
      {...trigger}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.07, delayChildren: delay } } }}
    >
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span key={i} aria-hidden className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className={cn("inline-block", emphasis.includes(word.replace(/[.,]/g, "")) && "font-medium")}
            variants={{
              hidden: { y: "105%", opacity: 0, filter: "blur(6px)" },
              shown: { y: 0, opacity: 1, filter: "blur(0px)", transition: { duration: 1.1, ease: EASE_OUT } },
            }}
          >
            {word}
            {i < words.length - 1 && " "}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
