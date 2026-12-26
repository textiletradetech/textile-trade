import { SOCIALS } from "@/lib/site"
import { cn } from "@/lib/utils"

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <defs>
        <radialGradient id="ig-grad" cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285AEB" />
        </radialGradient>
      </defs>
      <rect x="2" y="2" width="20" height="20" rx="6" fill="url(#ig-grad)" />
      <rect x="6.5" y="6.5" width="11" height="11" rx="3.2" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="12" cy="12" r="2.7" fill="none" stroke="#fff" strokeWidth="1.7" />
      <circle cx="15.8" cy="8.2" r="0.9" fill="#fff" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#1877F2" />
      <path
        d="M15.1 12.6l.4-2.6h-2.5V8.3c0-.7.3-1.4 1.5-1.4h1.1V4.7s-1-.2-2-.2c-2.1 0-3.4 1.2-3.4 3.5v2H8v2.6h2.2V20h2.8v-7.4h2.1z"
        fill="#fff"
      />
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <path
        d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8z"
        fill="#FF0000"
      />
      <path d="M10 15V9l5.2 3-5.2 3z" fill="#fff" />
    </svg>
  )
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <path
        d="M7.6 9.5H5.2v8.8h2.4V9.5zM6.4 5.7a1.4 1.4 0 1 0 0 2.8 1.4 1.4 0 0 0 0-2.8zM18.8 13.1c0-2.5-1.3-3.8-3.3-3.8-1.5 0-2.2.8-2.6 1.4V9.5h-2.3v8.8H13v-4.7c0-1.2.2-2.4 1.7-2.4 1.5 0 1.5 1.4 1.5 2.5v4.6h2.4l.2-5.2z"
        fill="#fff"
      />
    </svg>
  )
}

const ICONS = {
  Instagram: InstagramIcon,
  Facebook: FacebookIcon,
  YouTube: YouTubeIcon,
  LinkedIn: LinkedInIcon,
}

export function SocialLinks({ tone = "paper", className }: { tone?: "paper" | "ink"; className?: string }) {
  const chip = cn(
    "flex size-11 items-center justify-center rounded-full transition-transform duration-300 hover:scale-105",
    tone === "ink" ? "bg-white shadow-sm" : "bg-white ring-1 ring-ink/10 shadow-sm",
  )

  return (
    <ul className={cn("flex gap-2.5", className)}>
      {SOCIALS.map(({ name, href }) => {
        const Icon = ICONS[name]
        return (
          <li key={name}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer" aria-label={name} className={chip}>
                <Icon />
              </a>
            ) : (
              // No profile URL yet: show the icon without a dead link.
              <span title={`${name}: coming soon`} aria-label={`${name}, coming soon`} className={chip}>
                <Icon />
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
