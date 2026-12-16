"use client"

import { useState, useEffect } from "react"
import { useParams } from "next/navigation"
import { MapPin, Tag, User } from "@phosphor-icons/react"
import {
  DeeplinkActions,
  DeeplinkAvatar,
  DeeplinkDetail,
  DeeplinkError,
  DeeplinkShell,
  DeeplinkSkeleton,
} from "@/components/deeplink-shell"

export default function BusinessProfilePage() {
  const params = useParams()
  const id = params?.id as string

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [business, setBusiness] = useState<any>(null)

  useEffect(() => {
    if (typeof window === "undefined" || !id) return

    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera
    const isAndroid = /android/i.test(userAgent)
    const isIOS = /iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream

    const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.textiletrade.in"
    const APP_STORE_URL = "https://apps.apple.com/in/app/textile-trade/id6764899520"

    if (isAndroid) {
      const intentUrl = `intent://business/${id}#Intent;scheme=textiletrade;package=com.textiletrade.in;S.browser_fallback_url=${encodeURIComponent(PLAY_STORE_URL)};end`
      window.location.href = intentUrl
    } else if (isIOS) {
      window.location.href = `textiletrade://business/${id}`
      const startTime = Date.now()
      setTimeout(() => {
        if (!document.hidden && Date.now() - startTime < 3000) {
          window.location.href = APP_STORE_URL
        }
      }, 2000)
    }
  }, [id])

  useEffect(() => {
    if (!id) return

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
        const res = await fetch(`${baseUrl}/business/${id}`)
        const data = await res.json()

        if (res.ok && data.business) {
          setBusiness(data.business)
        } else {
          setError(data.error || "This business profile link is invalid or has expired.")
        }
      } catch (err) {
        console.error("Fetch business details failed:", err)
        setError("This business profile link is invalid or has expired.")
      } finally {
        setLoading(false)
      }
    }

    fetchDetails()
  }, [id])

  const handleOpenApp = () => {
    if (!id) return
    window.location.href = `textiletrade://business/${id}`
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
        <DeeplinkSkeleton label="Loading business details" />
      ) : error ? (
        <DeeplinkError title="Profile unavailable" message={error} />
      ) : (
        <div className="flex flex-col items-center text-center">
          <DeeplinkAvatar
            src={business.owner?.avatar}
            alt={business.business_name}
            fallback={(business.business_name || "B").substring(0, 1).toUpperCase()}
          />
          <h1 className="mt-6 text-[26px] leading-tight font-light tracking-[-0.025em]">{business.business_name}</h1>
          {business.owner?.full_name && (
            <p className="mt-2 flex items-center gap-1.5 text-[14px] text-haze">
              <User className="size-4 text-sky-soft" />
              Owned by {business.owner.full_name}
            </p>
          )}
          {(business.business_type || business.owner?.location) && (
            <div className="mt-8 flex w-full flex-col gap-2.5 text-left">
              {business.business_type && (
                <DeeplinkDetail icon={<Tag className="size-4" />}>{business.business_type}</DeeplinkDetail>
              )}
              {business.owner?.location && (
                <DeeplinkDetail icon={<MapPin className="size-4" />}>{business.owner.location}</DeeplinkDetail>
              )}
            </div>
          )}
          <DeeplinkActions onOpen={handleOpenApp} onDownload={handleDownloadApp} />
        </div>
      )}
    </DeeplinkShell>
  )
}
