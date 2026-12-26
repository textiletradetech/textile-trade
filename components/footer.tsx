"use client"

import Link from "next/link"
import { useRef } from "react"
import { motion, useTransform } from "motion/react"
import { useScrollProgress } from "@/components/motion/use-scroll-progress"
import { Wordmark } from "@/components/brand/logo-mark"
import { SocialLinks } from "@/components/social-links"
import {
  ADDRESS,
  APP_STORE_URL,
  LANGUAGES,
  LEGAL_NAME,
  PLAY_STORE_URL,
  SUPPORT_EMAIL,
  WHATSAPP_DISPLAY,
  WHATSAPP_URL,
} from "@/lib/site"

const COLUMNS = [
  {
    title: "Platform",
    links: [
      { href: "/#features", label: "Features" },
      { href: "/#sectors", label: "Sectors" },
      { href: "/#milestones", label: "Milestones" },
      { href: "/#hubs", label: "Textile map" },
      { href: "/#faq", label: "FAQ" },
    ],
  },
  {
    title: "Get the app",
    links: [
      { href: APP_STORE_URL, label: "iOS", external: true },
      { href: PLAY_STORE_URL, label: "Android", external: true },
      { href: "/contact", label: "Contact" },
      { href: WHATSAPP_URL, label: `WhatsApp ${WHATSAPP_DISPLAY}`, external: true },
      { href: `mailto:${SUPPORT_EMAIL}`, label: SUPPORT_EMAIL, external: true },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy-policy", label: "Privacy Policy" },
      { href: "/terms-of-service", label: "Terms of Service" },
      { href: "/refund-policy", label: "Refund Policy" },
      { href: "/deletion-policy", label: "Data Deletion" },
    ],
  },
]

export function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const scrollYProgress = useScrollProgress(ref, ["start end", "end end"])
  const fill = useTransform(scrollYProgress, [0.15, 0.95], ["inset(0 100% 0 0)", "inset(0 0% 0 0)"])

  return (
    <footer className="relative overflow-hidden border-t border-ink/10 bg-paper text-ink">
      <div className="mx-auto max-w-[1200px] px-6 pt-24 md:px-10 md:pt-32">
        <div className="grid gap-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex flex-col gap-5">
            <Wordmark />
            <p className="max-w-[30ch] text-[14px] leading-relaxed text-mist">
              India&apos;s B2B network for the whole textile supply chain. Free to join, 0% commission.
            </p>
            <div>
              <p className="text-[13px] font-medium text-ink-deep">Connect with us</p>
              <SocialLinks tone="paper" className="mt-3" />
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h3 className="text-[13px] font-medium text-ink-deep">{col.title}</h3>
              <ul className="mt-5 flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    {"external" in link && link.external ? (
                      <a
                        href={link.href}
                        target={link.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="text-[14px] text-mist transition-colors duration-300 hover:text-ink"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link href={link.href} className="text-[14px] text-mist transition-colors duration-300 hover:text-ink">
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-ink/10 pt-8 text-[13px] text-mist md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {LEGAL_NAME}
          </p>
          <p>{ADDRESS.join(", ")}</p>
          <p>{LANGUAGES.join(" / ")}</p>
        </div>
      </div>

      <div ref={ref} aria-hidden className="relative mx-auto mt-10 max-w-[1400px] px-4 select-none">
        <p
          className="text-center text-[10.2vw] leading-[0.8] font-medium tracking-[-0.06em] [word-spacing:0.32em] whitespace-nowrap text-transparent xl:text-[156px]"
          style={{ WebkitTextStroke: "1px rgb(44 170 217 / 0.22)" }}
        >
          TEXTILE TRADE
        </p>
        <motion.p
          style={{ clipPath: fill }}
          className="absolute inset-x-4 top-0 bg-gradient-to-b from-ink/80 to-ink/10 bg-clip-text text-center text-[10.2vw] leading-[0.8] font-medium tracking-[-0.06em] [word-spacing:0.32em] whitespace-nowrap text-transparent xl:text-[156px]"
        >
          TEXTILE TRADE
        </motion.p>
      </div>
    </footer>
  )
}
