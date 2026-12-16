import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site"
import { cn } from "@/lib/utils"

const APPLE =
  "M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"
const PLAY =
  "M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.8 8.99l-2.302 2.302-8.634-8.634z"

type Tone = "ink" | "paper"

function Badge({ href, path, over, name, tone }: { href: string; path: string; over: string; name: string; tone: Tone }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group inline-flex h-[52px] items-center gap-3 rounded-full pr-6 pl-5 transition-[background-color,transform] duration-500 ease-ui active:scale-[0.98]",
        tone === "ink"
          ? "bg-white/[0.06] text-fog shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] hover:bg-white/[0.1]"
          : "bg-ink text-fog hover:bg-ink-deep",
      )}
    >
      <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="currentColor" aria-hidden>
        <path d={path} />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="text-[10px] tracking-[0.04em] opacity-70">{over}</span>
        <span className="mt-1 text-[15px] font-medium tracking-[-0.01em]">{name}</span>
      </span>
    </a>
  )
}

export function StoreBadges({ tone = "ink", className }: { tone?: Tone; className?: string }) {
  return (
    <div className={cn("flex flex-wrap gap-3", className)}>
      <Badge href={APP_STORE_URL} path={APPLE} over="Download on the" name="App Store" tone={tone} />
      <Badge href={PLAY_STORE_URL} path={PLAY} over="Get it on" name="Google Play" tone={tone} />
    </div>
  )
}
