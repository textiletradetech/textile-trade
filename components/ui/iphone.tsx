"use client"

import { useId } from "react"
import { AnimatePresence, motion } from "motion/react"
import { EASE_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"

// Device geometry from Magic UI's iPhone mock, recoloured as a graphite handset.
const PHONE_WIDTH = 433
const PHONE_HEIGHT = 882
const SCREEN_X = 21.25
const SCREEN_Y = 19.25
const SCREEN_WIDTH = 389.5
const SCREEN_HEIGHT = 843.5
const SCREEN_RADIUS = 55.75

const LEFT_PCT = (SCREEN_X / PHONE_WIDTH) * 100
const TOP_PCT = (SCREEN_Y / PHONE_HEIGHT) * 100
const WIDTH_PCT = (SCREEN_WIDTH / PHONE_WIDTH) * 100
const HEIGHT_PCT = (SCREEN_HEIGHT / PHONE_HEIGHT) * 100
const RADIUS_H = (SCREEN_RADIUS / SCREEN_WIDTH) * 100
const RADIUS_V = (SCREEN_RADIUS / SCREEN_HEIGHT) * 100

export type Screen = { src: string; alt: string }

type IphoneProps = {
  screen: Screen
  className?: string
  priority?: boolean
}

export function Iphone({ screen, className, priority }: IphoneProps) {
  // Each handset needs its own mask id: a shared one breaks when the first copy is display:none.
  const maskId = `tt-punch-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`
  return (
    <div
      className={cn("relative w-full select-none", className)}
      style={{ aspectRatio: `${PHONE_WIDTH}/${PHONE_HEIGHT}` }}
    >
      <div
        className="absolute overflow-hidden bg-white"
        style={{
          left: `${LEFT_PCT}%`,
          top: `${TOP_PCT}%`,
          width: `${WIDTH_PCT}%`,
          height: `${HEIGHT_PCT}%`,
          borderRadius: `${RADIUS_H}% / ${RADIUS_V}%`,
        }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.img
            key={screen.src}
            src={screen.src}
            alt={screen.alt}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-x-0 top-[5.4%] bottom-0 block h-[94.6%] w-full object-cover object-top"
            initial={{ opacity: 0, scale: 1.04, filter: "blur(6px)" }}
            animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, scale: 0.98, filter: "blur(4px)" }}
            transition={{ duration: 0.8, ease: EASE_OUT }}
          />
        </AnimatePresence>
      </div>

      <svg
        viewBox={`0 0 ${PHONE_WIDTH} ${PHONE_HEIGHT}`}
        fill="none"
        aria-hidden
        className="pointer-events-none absolute inset-0 size-full drop-shadow-[0_40px_60px_rgb(9_16_24/0.28)]"
      >
        <g mask={`url(#${maskId})`}>
          <path
            d="M2 73C2 32.6832 34.6832 0 75 0H357C397.317 0 430 32.6832 430 73V809C430 849.317 397.317 882 357 882H75C34.6832 882 2 849.317 2 809V73Z"
            fill="#3a4450"
          />
          <path d="M0 171C0 170.448 0.447715 170 1 170H3V204H1C0.447715 204 0 203.552 0 203V171Z" fill="#3a4450" />
          <path d="M1 234C1 233.448 1.44772 233 2 233H3.5V300H2C1.44772 300 1 299.552 1 299V234Z" fill="#3a4450" />
          <path d="M1 319C1 318.448 1.44772 318 2 318H3.5V385H2C1.44772 385 1 384.552 1 384V319Z" fill="#3a4450" />
          <path d="M430 279H432C432.552 279 433 279.448 433 280V384C433 384.552 432.552 385 432 385H430V279Z" fill="#3a4450" />
          <path
            d="M6 74C6 35.3401 37.3401 4 76 4H356C394.66 4 426 35.3401 426 74V808C426 846.66 394.66 878 356 878H76C37.3401 878 6 846.66 6 808V74Z"
            fill="#0b1118"
          />
        </g>
        <path
          d="M154 48.5C154 38.2827 162.283 30 172.5 30H259.5C269.717 30 278 38.2827 278 48.5C278 58.7173 269.717 67 259.5 67H172.5C162.283 67 154 58.7173 154 48.5Z"
          fill="#05080c"
        />
        <defs>
          <mask id={maskId} maskUnits="userSpaceOnUse">
            <rect x="0" y="0" width={PHONE_WIDTH} height={PHONE_HEIGHT} fill="white" />
            <rect
              x={SCREEN_X}
              y={SCREEN_Y}
              width={SCREEN_WIDTH}
              height={SCREEN_HEIGHT}
              rx={SCREEN_RADIUS}
              ry={SCREEN_RADIUS}
              fill="black"
            />
          </mask>
        </defs>
      </svg>
    </div>
  )
}

export const APP_SCREENS = {
  feed: {
    src: "/app/feed.webp",
    alt: "Textile Trade home feed: a verified trader in Surat posting a shirt and trouser colour range",
  },
  products: {
    src: "/app/products.webp",
    alt: "Textile Trade product gallery filtered by category, showing yarn and zari listings",
  },
  network: {
    src: "/app/network.webp",
    alt: "Textile Trade My Network tab: People in your trade suggestions from Surat with Connect buttons",
  },
  chat: {
    src: "/app/chat.webp",
    alt: "Textile Trade chats with personal, group and broadcast filters",
  },
} satisfies Record<string, Screen>
