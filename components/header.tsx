"use client"

import Link from "next/link"
import { useEffect, useState } from "react"
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react"
import { useLenis } from "lenis/react"
import { Wordmark } from "@/components/brand/logo-mark"
import { SmartDownloadButton } from "@/components/smart-download-button"
import { useTone, type Tone } from "@/components/motion/tone"
import { EASE_OUT, EASE_UI } from "@/lib/motion"
import { Z } from "@/lib/z"
import { cn } from "@/lib/utils"

const NAV = [
  { href: "/#features", label: "Features" },
  { href: "/#sectors", label: "Sectors" },
  { href: "/#hubs", label: "Textile map" },
  { href: "/#faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
]

export function Header({ tone: fallback = "paper" }: { tone?: Tone }) {
  const tone = useTone(fallback)
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [hovered, setHovered] = useState<string | null>(null)
  const { scrollY } = useScroll()
  const lenis = useLenis()

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0
    const next = y > prev && y > 160
    setHidden((h) => (h === next ? h : next))
  })

  useEffect(() => {
    if (open) lenis?.stop()
    else lenis?.start()
    document.documentElement.style.overflow = open ? "hidden" : ""
  }, [open, lenis])

  const ink = tone === "ink"

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-3 flex justify-center px-3 md:top-5"
        style={{ zIndex: Z.nav }}
        initial={{ y: -24, opacity: 0 }}
        animate={{ y: hidden && !open ? -96 : 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_UI }}
      >
        <nav
          aria-label="Primary"
          className={cn(
            "flex h-14 w-full max-w-[1080px] items-center justify-between rounded-full pr-2 pl-5 backdrop-blur-xl backdrop-saturate-150 transition-[background-color,color,box-shadow] duration-700 ease-ui",
            ink
              ? "bg-ink/55 text-fog shadow-[inset_0_0_0_1px_rgb(255_255_255/0.09),inset_0_1px_0_rgb(255_255_255/0.06)]"
              : "bg-paper/70 text-graphite shadow-[inset_0_0_0_1px_rgb(20_27_36/0.08),0_8px_24px_-12px_rgb(20_27_36/0.12)]",
          )}
        >
          <Link href="/" aria-label="Textile Trade home" className="shrink-0">
            <Wordmark />
          </Link>

          <ul className="hidden items-center md:flex" onMouseLeave={() => setHovered(null)}>
            {NAV.map((item) => (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  onMouseEnter={() => setHovered(item.href)}
                  className={cn(
                    "relative block rounded-full px-4 py-2 text-[14px] transition-colors duration-300",
                    ink ? "text-haze hover:text-fog" : "text-mist hover:text-graphite",
                  )}
                >
                  {hovered === item.href && (
                    <motion.span
                      layoutId="nav-hover"
                      className={cn("absolute inset-0 rounded-full", ink ? "bg-white/[0.07]" : "bg-graphite/[0.05]")}
                      transition={{ duration: 0.4, ease: EASE_UI }}
                    />
                  )}
                  <span className="relative">{item.label}</span>
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <SmartDownloadButton variant={ink ? "sky" : "graphite"} className="hidden sm:inline-flex" />
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className={cn(
                "relative flex size-11 items-center justify-center rounded-full md:hidden",
                ink ? "bg-white/[0.07]" : "bg-graphite/[0.05]",
              )}
            >
              <span
                className={cn(
                  "absolute h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-500 ease-ui",
                  open ? "rotate-45" : "-translate-y-[4px]",
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.5px] w-[18px] rounded-full bg-current transition-transform duration-500 ease-ui",
                  open ? "-rotate-45" : "translate-y-[4px]",
                )}
              />
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 flex flex-col justify-between bg-ink/90 px-6 pt-28 pb-10 text-fog backdrop-blur-2xl md:hidden"
            style={{ zIndex: Z.nav - 1 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.3 } }}
            transition={{ duration: 0.4, ease: EASE_UI }}
          >
            <ul className="flex flex-col gap-2">
              {NAV.map((item, i) => (
                <li key={item.href} className="overflow-hidden">
                  <motion.div
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.8, delay: 0.08 + i * 0.06, ease: EASE_OUT }}
                  >
                    <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 display-md">
                      {item.label}
                    </Link>
                  </motion.div>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: EASE_OUT }}
            >
              <SmartDownloadButton size="lg" className="w-full" />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
