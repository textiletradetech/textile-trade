"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useScroll, useTransform } from "motion/react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/motion/reveal"
import { Z } from "@/lib/z"
import { cn } from "@/lib/utils"

type Heading = { id: string; text: string }

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/^\d+\.\s*/, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

// Shared shell for the policy pages. The policy text itself is passed through untouched;
// headings get ids at runtime so the table of contents can link to them.
export function LegalLayout({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  const articleRef = useRef<HTMLDivElement>(null)
  const [headings, setHeadings] = useState<Heading[]>([])
  const [active, setActive] = useState<string>("")
  const { scrollYProgress } = useScroll()
  const progress = useTransform(scrollYProgress, (v) => v)

  useEffect(() => {
    const els = Array.from(articleRef.current?.querySelectorAll("h2") ?? [])
    const list = els.map((el) => {
      const id = el.id || slug(el.textContent ?? "")
      el.id = id
      return { id, text: (el.textContent ?? "").replace(/^\d+\.\s*/, "") }
    })
    setHeadings(list)

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (visible[0]) setActive(visible[0].target.id)
      },
      { rootMargin: "-20% 0px -70% 0px" },
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <motion.div
        aria-hidden
        style={{ scaleX: progress, zIndex: Z.nav + 1 }}
        className="fixed inset-x-0 top-0 h-[2px] origin-left bg-sky"
      />
      <Header tone="paper" />
      <main className="bg-paper text-graphite">
        <div className="mx-auto max-w-[1200px] px-6 pt-36 pb-16 md:px-10 md:pt-44 md:pb-24">
          <Reveal>
            <h1 className="max-w-[16ch] display-lg">{title}</h1>
            <p className="mt-5 text-[14px] text-mist">{updated}</p>
          </Reveal>
        </div>

        <div className="mx-auto grid max-w-[1200px] gap-12 px-6 pb-32 md:px-10 lg:grid-cols-[240px_1fr] lg:gap-20">
          <aside className="hidden lg:block">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="text-[13px] font-medium">On this page</p>
              <ul className="mt-4 flex flex-col gap-1 border-l border-graphite/10">
                {headings.map((h) => (
                  <li key={h.id}>
                    <a
                      href={`#${h.id}`}
                      className={cn(
                        "-ml-px block border-l py-1.5 pl-4 text-[13px] leading-snug transition-colors duration-300",
                        active === h.id ? "border-sky text-graphite" : "border-transparent text-mist hover:text-graphite",
                      )}
                    >
                      {h.text}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <div ref={articleRef} className="legal max-w-[70ch]">
            {children}
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
