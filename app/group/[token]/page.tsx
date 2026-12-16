"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { Globe, Users } from "@phosphor-icons/react"
import {
  DeeplinkActions,
  DeeplinkAvatar,
  DeeplinkError,
  DeeplinkShell,
  DeeplinkSkeleton,
} from "@/components/deeplink-shell"

export default function GroupInvitePage() {
  const params = useParams()
  const token = params?.token as string

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [group, setGroup] = useState<any>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !token) return

    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
    const isAndroid = /android/i.test(userAgent)
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream

    const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.textiletrade.in"
    const APP_STORE_URL = "https://apps.apple.com/in/app/textile-trade/id6764899520"

    if (isAndroid) {
      const intentUrl = `intent://group/${token}#Intent;scheme=textiletrade;package=com.textiletrade.in;S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};end`
      window.location.href = intentUrl
    } else if (isIOS) {
      window.location.href = `textiletrade://group/${token}`
      const startTime = Date.now()
      setTimeout(() => {
        if (!document.hidden && Date.now() - startTime < 3000) {
          window.location.href = APP_STORE_URL
        }
      }, 2000)
    }
  }, [token])

  useEffect(() => {
    if (!token) return

    const fetchDetails = async () => {
      try {
        const isLocal = typeof window !== "undefined" && (
          window.location.hostname === "localhost" ||
          window.location.hostname === "127.0.0.1" ||
          window.location.hostname.startsWith("192.168.")
        )
        const defaultApiUrl = isLocal
          ? "http://localhost:3001/api/v1"
          : "https://hkwhmirhp3.us-east-1.awsapprunner.com/api/v1"
        const baseUrl = process.env.NEXT_PUBLIC_API_URL || defaultApiUrl
        const res = await fetch(`${baseUrl}/groups/invite/validate?token=${token}`)
        const data = await res.json()

        if (res.ok && data.valid) {
          setGroup(data.group)
        } else {
          setError(data.error || "This group invite link is invalid or has expired.")
        }
      } catch (err) {
        console.error("Fetch group invite details failed:", err)
        setError("This group invite link is invalid or has expired.")
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [token])

  const handleOpenApp = () => {
    if (!token) return
    window.location.href = `textiletrade://group/${token}`
  }

  const handleDownloadApp = () => {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
    if (/android/i.test(userAgent)) {
      window.location.href = "https://play.google.com/store/apps/details?id=com.textiletrade.in"
    } else if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      window.location.href = "https://apps.apple.com/in/app/textile-trade/id6764899520"
    } else {
      window.location.href = "https://play.google.com/store/apps/details?id=com.textiletrade.in"
    }
  }

  return (
    <DeeplinkShell>
      {loading ? (
        <DeeplinkSkeleton label="Loading invite details" />
      ) : error ? (
        <DeeplinkError title="Invite unavailable" message={error} />
      ) : (
        <div className="flex flex-col items-center text-center">
          <DeeplinkAvatar src={group.avatar} alt={group.name} fallback={group.name.substring(0, 1).toUpperCase()} />
          <h1 className="mt-6 text-[26px] leading-tight font-light tracking-[-0.025em]">{group.name}</h1>
          <div className="mt-4 flex gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1.5 text-[12px] text-haze shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]">
              <Globe className="size-3.5 text-sky-soft" />
              Public group
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] px-3 py-1.5 text-[12px] text-haze shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]">
              <Users className="size-3.5 text-sky-soft" />
              {group.memberCount} members
            </span>
          </div>
          {group.description ? (
            <p className="mt-6 text-[15px] leading-relaxed text-haze">{group.description}</p>
          ) : (
            <p className="mt-6 text-[15px] text-haze/70 italic">No group description.</p>
          )}
          <DeeplinkActions onOpen={handleOpenApp} onDownload={handleDownloadApp} />
        </div>
      )}
    </DeeplinkShell>
  )
}
