"use client"

import { motion } from "motion/react"
import { ArrowLeft, DeviceMobile, DownloadSimple, WarningCircle } from "@phosphor-icons/react"
import { LogoMark } from "@/components/brand/logo-mark"
import { LEGAL_NAME } from "@/lib/site"
import { EASE_OUT } from "@/lib/motion"

// Shared frame for shared-link landing pages (/business/[id], /group/[token]).
export function DeeplinkShell({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="flex min-h-[100dvh] flex-col items-center justify-between bg-ink-deep px-6 text-fog"
      style={{
        backgroundImage:
          "radial-gradient(90% 60% at 50% 0%, rgb(55 171 222 / 0.12), transparent 60%), radial-gradient(60% 40% at 50% 100%, rgb(55 171 222 / 0.05), transparent 70%)",
      }}
    >
      <header className="flex w-full max-w-md items-center justify-between py-6">
        <a
          href="https://textiletrade.in"
          className="inline-flex items-center gap-2 text-[14px] text-haze transition-colors duration-300 hover:text-fog"
        >
          <ArrowLeft className="size-4" />
          textiletrade.in
        </a>
        <LogoMark className="h-4 text-fog/80" />
      </header>

      <main className="flex w-full flex-1 items-center justify-center py-10">
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.9, ease: EASE_OUT }}
          className="w-full max-w-md bezel-ink"
        >
          <div className="bg-ink p-8 bezel-core-ink">{children}</div>
        </motion.div>
      </main>

      <footer className="w-full max-w-md py-6 text-center text-[12px] text-haze/70">
        &copy; {new Date().getFullYear()} {LEGAL_NAME}
      </footer>
    </div>
  )
}

export function DeeplinkSkeleton({ label }: { label: string }) {
  return (
    <div role="status" aria-label={label} className="flex flex-col items-center">
      <div className="size-24 animate-pulse rounded-full bg-white/[0.06]" />
      <div className="mt-6 h-6 w-48 animate-pulse rounded-full bg-white/[0.06]" />
      <div className="mt-3 h-4 w-32 animate-pulse rounded-full bg-white/[0.04]" />
      <div className="mt-8 flex w-full flex-col gap-2.5">
        <div className="h-10 animate-pulse rounded-2xl bg-white/[0.04]" />
        <div className="h-10 animate-pulse rounded-2xl bg-white/[0.04]" />
      </div>
      <div className="mt-8 h-[52px] w-full animate-pulse rounded-full bg-white/[0.06]" />
    </div>
  )
}

export function DeeplinkError({ title, message }: { title: string; message: string }) {
  return (
    <div className="text-center">
      <span className="inline-flex size-16 items-center justify-center rounded-full bg-white/[0.05] text-haze">
        <WarningCircle weight="light" className="size-8" />
      </span>
      <h1 className="mt-6 text-[24px] font-light tracking-[-0.02em]">{title}</h1>
      <p className="mt-3 text-[15px] leading-relaxed text-haze">{message}</p>
      <a
        href="https://textiletrade.in"
        className="mt-8 flex h-[52px] w-full items-center justify-center rounded-full bg-white/[0.06] text-[15px] font-medium shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] transition-colors duration-300 hover:bg-white/[0.1]"
      >
        Go to Textile Trade
      </a>
    </div>
  )
}

export function DeeplinkAvatar({ src, alt, fallback }: { src?: string; alt: string; fallback: string }) {
  return src ? (
    <img src={src} alt={alt} className="size-24 rounded-full object-cover ring-1 ring-white/10" />
  ) : (
    <span className="flex size-24 items-center justify-center rounded-full bg-sky/15 text-[32px] font-light text-sky-soft ring-1 ring-sky/30">
      {fallback}
    </span>
  )
}

export function DeeplinkDetail({ icon, children }: { icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-2xl bg-white/[0.04] px-4 py-3 text-[14px] text-haze shadow-[inset_0_0_0_1px_rgb(255_255_255/0.06)]">
      <span className="text-sky-soft">{icon}</span>
      <span>{children}</span>
    </div>
  )
}

export function DeeplinkActions({ onOpen, onDownload }: { onOpen: () => void; onDownload: () => void }) {
  return (
    <div className="mt-8 flex w-full flex-col gap-3">
      <button
        type="button"
        onClick={onOpen}
        className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-sky text-[15px] font-medium text-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.35)] transition-[background-color,transform] duration-500 ease-ui hover:bg-sky-soft active:scale-[0.98]"
      >
        <DeviceMobile weight="bold" className="size-5" />
        Open in app
      </button>
      <button
        type="button"
        onClick={onDownload}
        className="flex h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-white/[0.06] text-[15px] font-medium text-fog shadow-[inset_0_0_0_1px_rgb(255_255_255/0.14)] transition-[background-color,transform] duration-500 ease-ui hover:bg-white/[0.1] active:scale-[0.98]"
      >
        <DownloadSimple weight="bold" className="size-5" />
        Download the app
      </button>
    </div>
  )
}
