"use client"

import { Handshake, Headset, LockKey, Percent } from "@phosphor-icons/react"
import { Reveal } from "@/components/motion/reveal"

const PILLARS = [
  {
    icon: Percent,
    title: "0% commission, guaranteed.",
    body: "No cut on sales, orders or connections. The platform is free to join and free to use.",
  },
  {
    icon: Handshake,
    title: "Nobody in the middle.",
    body: "Textile Trade never holds your payment or your goods, and never sits in on a negotiation.",
  },
  {
    icon: LockKey,
    title: "Your number stays yours.",
    body: "Contact details are shared only when both parties connect or choose to deal.",
  },
  {
    icon: Headset,
    title: "People behind the platform.",
    body: "Support on WhatsApp and email, with a person to escalate to when it matters.",
  },
]

// Spotlight border cards: the hairline brightens under the cursor.
export function Trust() {
  const onMove = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`)
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`)
  }

  return (
    <section aria-labelledby="trust-title" className="relative text-fog">
      <div className="mx-auto max-w-[1200px] px-6 pb-24 md:px-10 md:pb-40">
        <Reveal>
          <h2 id="trust-title" className="max-w-[15ch] display-lg">
            The rules we hold ourselves to.
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-3 md:mt-20 md:grid-cols-2">
          {PILLARS.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <article
                onPointerMove={onMove}
                className="group relative h-full overflow-hidden rounded-[28px] bg-white/[0.025] p-8 md:p-10"
              >
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgb(55 171 222 / 0.1), transparent 60%)",
                  }}
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[28px] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]"
                />
                <div
                  aria-hidden
                  className="pointer-events-none absolute inset-0 rounded-[28px] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    padding: 1,
                    background:
                      "radial-gradient(260px circle at var(--x, 50%) var(--y, 50%), rgb(55 171 222 / 0.7), transparent 70%)",
                    WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                  }}
                />
                <p.icon weight="light" className="relative size-8 text-sky-soft" />
                <h3 className="relative mt-10 text-[clamp(1.4rem,2vw,1.75rem)] font-light tracking-[-0.025em]">{p.title}</h3>
                <p className="relative mt-3 max-w-[40ch] text-[15px] leading-relaxed text-haze">{p.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
