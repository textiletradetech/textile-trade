import Link from "next/link"
import { Faq } from "@/components/faq"
import { Reveal } from "@/components/motion/reveal"
import { FAQS } from "@/lib/faqs"

export function HomeFaq() {
  return (
    <section id="faq" aria-labelledby="home-faq-title" className="relative text-graphite">
      <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-24 md:grid-cols-[1fr_1.6fr] md:gap-16 md:px-10 md:py-40">
        <Reveal>
          <h2 id="home-faq-title" className="max-w-[14ch] display-md">
            Questions we hear most.
          </h2>
          <Link
            href="/contact"
            className="mt-6 inline-block text-[15px] text-sky-strong underline-offset-4 outline-none hover:underline focus-visible:underline focus-visible:ring-2 focus-visible:ring-sky-strong"
          >
            More questions? Contact us
          </Link>
        </Reveal>
        <Reveal delay={0.08}>
          <Faq items={FAQS} />
        </Reveal>
      </div>
    </section>
  )
}
