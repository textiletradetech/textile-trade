"use client"

import { motion, useInView, useReducedMotion } from "motion/react"
import { useRef } from "react"
import { DownloadSimple, Handshake, UsersThree } from "@phosphor-icons/react"
import { Reveal } from "@/components/motion/reveal"
import { SmartDownloadButton } from "@/components/smart-download-button"
import { EASE_OUT } from "@/lib/motion"

const STAGES = [
  { icon: DownloadSimple, title: "Download", body: "Get the free app on Android or iOS and list your business in minutes." },
  { icon: UsersThree, title: "Leads", body: "Buyers find you by business type, category and cluster, and reach out in chat." },
  { icon: Handshake, title: "Deals", body: "Share your catalogue, agree price and terms in the conversation, and close the deal yourselves." },
]

export function Journey() {
  const ref = useRef<HTMLOListElement>(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })
  const reduce = useReducedMotion()

  return (
    <section id="journey" aria-labelledby="journey-title" className="relative scroll-mt-24 text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 md:py-40">
        <Reveal>
          <h2 id="journey-title" className="max-w-[18ch] display-lg">
            From downloads to leads to deals.
          </h2>
        </Reveal>

        <ol ref={ref} className="relative mt-16 grid gap-12 md:grid-cols-3 md:gap-10">
          <motion.span
            aria-hidden
            initial={false}
            animate={{ scaleX: inView || reduce ? 1 : 0 }}
            transition={{ duration: reduce ? 0 : 1.4, ease: EASE_OUT }}
            className="absolute top-6 right-[16.7%] left-[16.7%] hidden h-px origin-left bg-sky md:block"
          />
          {STAGES.map(({ icon: Icon, title, body }, i) => (
            <li key={title} className="relative flex flex-col items-start md:items-center md:text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-paper-raised shadow-[inset_0_0_0_1px_rgb(20_27_36/0.12)]">
                <Icon weight="light" className="size-6 text-sky-strong" />
              </span>
              <p className="mt-5 text-[13px] text-mist">0{i + 1}</p>
              <h3 className="mt-1 display-md">{title}</h3>
              <p className="mt-3 max-w-[32ch] text-[16px] leading-relaxed text-mist">{body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-16 flex md:justify-center">
          <SmartDownloadButton variant="graphite">Start listing your business</SmartDownloadButton>
        </div>
      </div>
    </section>
  )
}
