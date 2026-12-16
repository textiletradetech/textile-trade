import { FacebookLogo, InstagramLogo, LinkedinLogo, YoutubeLogo } from "@phosphor-icons/react/dist/ssr"
import { SOCIALS } from "@/lib/site"
import { cn } from "@/lib/utils"

const ICONS = { Instagram: InstagramLogo, Facebook: FacebookLogo, YouTube: YoutubeLogo, LinkedIn: LinkedinLogo }

export function SocialLinks({ tone = "paper", className }: { tone?: "paper" | "ink"; className?: string }) {
  const chip = cn(
    "flex size-11 items-center justify-center rounded-full transition-colors duration-300",
    tone === "ink" ? "bg-white/[0.08] text-fog hover:bg-white/[0.16]" : "bg-ink/[0.07] text-ink hover:bg-ink hover:text-fog",
  )

  return (
    <ul className={cn("flex gap-2", className)}>
      {SOCIALS.map(({ name, href }) => {
        const Icon = ICONS[name]
        return (
          <li key={name}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={chip}>
                <Icon weight="regular" className="size-5" />
              </a>
            ) : (
              // No profile URL yet: show the icon without a dead link.
              <span title={`${name}: coming soon`} aria-label={`${name}, coming soon`} className={cn(chip, "opacity-50")}>
                <Icon weight="regular" className="size-5" />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
