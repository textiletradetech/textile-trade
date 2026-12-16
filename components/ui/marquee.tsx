import type { ComponentPropsWithoutRef } from "react"
import { cn } from "@/lib/utils"

// Magic UI's Marquee. The site uses it exactly once, for the textile hub names.
type MarqueeProps = ComponentPropsWithoutRef<"div"> & {
  reverse?: boolean
  pauseOnHover?: boolean
  repeat?: number
}

export function Marquee({ className, reverse, pauseOnHover, children, repeat = 3, ...props }: MarqueeProps) {
  return (
    <div
      {...props}
      className={cn("group flex gap-(--gap) overflow-hidden [--duration:40s] [--gap:1rem]", className)}
    >
      {Array.from({ length: repeat }, (_, i) => (
        <div
          key={i}
          aria-hidden={i > 0}
          className={cn(
            "flex shrink-0 animate-marquee flex-row justify-around gap-(--gap)",
            pauseOnHover && "group-hover:[animation-play-state:paused]",
            reverse && "[animation-direction:reverse]",
          )}
        >
          {children}
        </div>
      ))}
    </div>
  )
}
