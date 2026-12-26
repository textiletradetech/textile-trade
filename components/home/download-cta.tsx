"use client"

import { useRef } from "react"
import { motion, useTransform } from "motion/react"
import { SilkWeave } from "@/components/webgl/silk-weave"
import { useScrollProgress } from "@/components/motion/use-scroll-progress"
import { KineticText, Reveal } from "@/components/motion/reveal"
import { StoreBadges } from "@/components/brand/store-badges"
import { Iphone, APP_SCREENS } from "@/components/ui/iphone"
import { WhatsappLogo } from "@phosphor-icons/react"
import { LogoMark } from "@/components/brand/logo-mark"
import { WHATSAPP_URL } from "@/lib/site"

export function DownloadCta() {
  const ref = useRef<HTMLElement>(null)
  const progress = useScrollProgress(ref, ["start end", "end start"])
  const phoneY = useTransform(progress, [0, 1], [120, -80])

  return (
    <section id="download" ref={ref} aria-labelledby="download-title" className="relative scroll-mt-0 overflow-hidden text-ink">
      <div className="relative mx-3 overflow-hidden rounded-[36px] border border-ink/15 md:mx-6">
        <SilkWeave calm={1} className="opacity-90" />
        <div className="relative mx-auto grid max-w-[1200px] items-center gap-16 px-6 py-24 md:grid-cols-[1.15fr_1fr] md:px-10 md:py-32">
          <div>
            <KineticText
              text="Start listing your business."
              className="max-w-[12ch] display-xl"
            />
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-[38ch] lede text-ink-deep">
                Free on Android and iOS. Set up your profile in minutes, upload your catalogue and verify your GSTIN in one step.
              </p>
              <StoreBadges tone="paper" className="mt-10" />
              {/* Both QRs are error-correction level H so the centre badge never breaks a scan.
                  qr-whatsapp.svg encodes `${WHATSAPP_URL}?text=Hi`; regenerate it if the number changes. */}
              <div className="mt-10 hidden max-w-[460px] grid-cols-2 md:grid">
                <div className="pr-8">
                  <p className="text-[13px] font-medium text-ink-deep">Download link</p>
                  <QrTile src="/qr-download.svg" alt="QR code linking to textiletrade.in/download">
                    <span className="flex size-7 items-center justify-center rounded-lg bg-ink text-fog">
                      <LogoMark className="h-3.5" title="Textile Trade app" />
                    </span>
                  </QrTile>
                  <p className="mt-3 max-w-[24ch] text-[13px] leading-relaxed text-mist">Opens the right store on your phone.</p>
                </div>
                <a
                  href={`${WHATSAPP_URL}?text=Hi`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-l border-ink/15 pl-8"
                >
                  <p className="text-[13px] font-medium text-ink-deep">Connect with us</p>
                  <QrTile src="/qr-whatsapp.svg" alt="QR code to chat with Textile Trade on WhatsApp">
                    <span className="flex size-7 items-center justify-center rounded-full bg-[#25D366] text-white">
                      <WhatsappLogo weight="fill" className="size-[18px]" />
                    </span>
                  </QrTile>
                  <p className="mt-3 max-w-[24ch] text-[13px] leading-relaxed text-mist transition-colors group-hover:text-ink-deep">
                    Opens a WhatsApp chat with us.
                  </p>
                </a>
              </div>
              <a
                href={`${WHATSAPP_URL}?text=Hi`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-block text-[15px] text-ink-deep underline decoration-ink/30 underline-offset-[5px] md:hidden"
              >
                Chat with us on WhatsApp
              </a>
            </Reveal>
          </div>

          <motion.div style={{ y: phoneY }} className="mx-auto w-full max-w-[300px] md:max-w-[340px]">
            <Iphone screen={APP_SCREENS.feed} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// A QR on a white tile with a small brand badge in the centre, so each code says where it goes.
function QrTile({ src, alt, children }: { src: string; alt: string; children: React.ReactNode }) {
  return (
    <div className="relative mt-3 w-fit rounded-2xl bg-white p-2.5 shadow-sm ring-1 ring-ink/10">
      <img src={src} alt={alt} className="size-28" />
      <div aria-hidden className="absolute inset-0 flex items-center justify-center">
        <span className="rounded-[10px] bg-white p-[3px]">{children}</span>
      </div>
    </div>
  )
}
