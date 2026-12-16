"use client"

import { useState } from "react"
import { ArrowUpRight } from "@phosphor-icons/react"
import { PillButton, type PillButtonProps } from "@/components/ui/pill-button"
import { StoreBadges } from "@/components/brand/store-badges"
import { getDeviceOS } from "@/lib/detectOS"
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/site"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"

export function SmartDownloadButton({
  children = "Download the app",
  onClick,
  icon = <ArrowUpRight weight="bold" className="size-4" />,
  ...props
}: PillButtonProps) {
  const [showModal, setShowModal] = useState(false)

  const handleDownload = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    if (onClick) {
      onClick(e)
    }

    try {
      const os = getDeviceOS()
      if (os === "android") {
        window.location.assign(PLAY_STORE_URL)
      } else if (os === "ios") {
        window.location.assign(APP_STORE_URL)
      } else {
        setShowModal(true)
      }
    } catch (err) {
      console.error("OS detection or redirect failed", err)
      setShowModal(true) // Fallback
    }
  }

  return (
    <>
      <PillButton onClick={handleDownload} icon={icon} {...props}>
        {children}
      </PillButton>
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <DialogContent className="max-w-[calc(100%-2rem)] gap-0 overflow-hidden rounded-[28px] border-0 bg-ink p-0 text-fog shadow-[0_40px_80px_-20px_rgb(0_0_0/0.6),inset_0_0_0_1px_rgb(255_255_255/0.08)] sm:max-w-[440px] [&>button]:text-haze">
          <div className="p-8 pb-0">
            <DialogHeader className="text-left">
              <DialogTitle className="text-2xl font-light tracking-[-0.03em]">Get Textile Trade</DialogTitle>
              <DialogDescription className="text-haze">
                Scan with your phone camera, or pick your store below.
              </DialogDescription>
            </DialogHeader>
          </div>
          <div className="flex items-center gap-6 p-8">
            <div className="shrink-0 rounded-2xl bg-fog p-3">
              <img src="/qr-download.svg" alt="QR code linking to textiletrade.in/download" className="size-28" />
            </div>
            <p className="text-sm leading-relaxed text-haze">
              One link for both stores. Your phone opens the right one automatically.
            </p>
          </div>
          <div className="border-t border-white/[0.08] p-8">
            <StoreBadges tone="ink" />
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
