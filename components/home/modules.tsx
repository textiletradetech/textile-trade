"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useInView } from "motion/react"
import { ChatsCircle, House, ShoppingBag, UsersThree } from "@phosphor-icons/react"
import { Iphone, APP_SCREENS, type Screen } from "@/components/ui/iphone"
import { Reveal } from "@/components/motion/reveal"
import { EASE_UI } from "@/lib/motion"
import { useSnapPoints } from "@/components/motion/snap"
import { cn } from "@/lib/utils"

const MODULES: { tab: string; icon: typeof House; title: string; body: string; screen: Screen; points?: string[] }[] = [
  {
    tab: "Home",
    icon: House,
    title: "Updates from your trade.",
    body: "New products, surplus stock and introductions from verified businesses, filtered by category so the feed stays relevant. Post your own from the + button.",
    screen: APP_SCREENS.feed,
  },
  {
    tab: "Products",
    icon: ShoppingBag,
    title: "The whole supply chain, one gallery.",
    body: "From fibre and yarn to fabric, processing and finished garments, every link of the textile supply chain lists its products here. Upload your catalogue once and share it in any chat or group.",
    screen: APP_SCREENS.products,
  },
  {
    tab: "My Network",
    icon: UsersThree,
    title: "Your network is your net worth.",
    body: "Suggestions for you and the latest product designs from businesses in your trade. Connect to build your network, and see who in your market is already active.",
    screen: APP_SCREENS.network,
  },
  {
    tab: "Chat",
    icon: ChatsCircle,
    title: "Deal while you chat.",
    body: "Personal, group and broadcast chats with images, PDFs and voice notes. Share your catalogue, talk price and terms, and close the deal in the same conversation.",
    points: ["Easy-to-use chat", "Catalogue sharing", "Clear communication"],
    screen: APP_SCREENS.chat,
  },
]

// Snap to the heading, then centre each tab's block in the viewport.
const featureSnaps = (el: HTMLElement, vh: number) => {
  const top = el.getBoundingClientRect().top
  return [
    0,
    ...Array.from(el.querySelectorAll<HTMLElement>("[data-snap-block]")).map(
      (b) => b.getBoundingClientRect().top - top + (b.offsetHeight - vh) / 2,
    ),
  ]
}

export function Modules() {
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLElement>(null)
  useSnapPoints(ref, featureSnaps)

  return (
    <section ref={ref} id="features" aria-labelledby="features-title" className="relative scroll-mt-24 text-graphite">
      <div className="mx-auto max-w-[1200px] px-6 pt-20 md:px-10 md:pt-28">
        <Reveal>
          <h2 id="features-title" className="max-w-[18ch] display-lg">
            Four tabs. The whole trade in your pocket.
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto grid max-w-[1200px] px-6 md:grid-cols-[1fr_minmax(0,420px)] md:gap-16 md:px-10 lg:gap-24">
        <div>
          {MODULES.map((m, i) => (
            <Block key={m.tab} module={m} index={i} active={active === i} onActive={setActive} />
          ))}
        </div>

        <div className="relative hidden md:block">
          <div className="sticky top-0 flex h-[100dvh] items-center justify-center">
            <div className="relative w-full max-w-[340px]">
              <Iphone screen={MODULES[active].screen} />
              <div aria-hidden className="mt-8 flex justify-center gap-1.5">
                {MODULES.map((m, i) => (
                  <span
                    key={m.tab}
                    className={cn(
                      "h-1.5 rounded-full transition-all duration-700 ease-ui",
                      i === active ? "w-8 bg-ink" : "w-1.5 bg-ink/20",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Block({
  module: m,
  index,
  active,
  onActive,
}: {
  module: (typeof MODULES)[number]
  index: number
  active: boolean
  onActive: (i: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { amount: 0.6 })

  useEffect(() => {
    if (inView) onActive(index)
  }, [inView, index, onActive])

  const Icon = m.icon

  return (
    <div ref={ref} data-snap-block className="flex min-h-[auto] flex-col justify-center py-16 md:min-h-[95vh] md:py-0">
      <div className="mb-10 md:hidden">
        <div className="mx-auto w-full max-w-[300px]">
          <Iphone screen={m.screen} />
        </div>
      </div>
      <motion.div
        animate={{ opacity: active ? 1 : 0.28 }}
        transition={{ duration: 0.6, ease: EASE_UI }}
        className="max-md:!opacity-100"
      >
        <div className="flex items-center gap-3 text-mist">
          <span className="flex size-10 items-center justify-center rounded-full bg-graphite/[0.05]">
            <Icon weight="light" className="size-5 text-graphite" />
          </span>
          <span className="text-[14px]">{m.tab}</span>
        </div>
        <h3 className="mt-6 max-w-[16ch] display-md">{m.title}</h3>
        <p className="mt-5 max-w-[44ch] lede text-mist">{m.body}</p>
        {m.points && (
          <ul className="mt-6 flex flex-wrap gap-2">
            {m.points.map((p) => (
              <li key={p} className="rounded-full bg-graphite/[0.05] px-3.5 py-1.5 text-[13px]">
                {p}
              </li>
            ))}
          </ul>
        )}
      </motion.div>
    </div>
  )
}
