import type { Metadata, Viewport } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Providers } from "@/components/motion/providers"
import { Z } from "@/lib/z"
import "./globals.css"

const geist = Geist({ subsets: ["latin"], variable: "--font-geist", display: "swap" })
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" })

const description =
  "India's B2B network for the textile trade. Find GST-verified manufacturers, wholesalers, traders, retailers and brokers, then chat and deal directly. 0% commission."

export const metadata: Metadata = {
  metadataBase: new URL("https://textiletrade.in"),
  title: {
    default: "Textile Trade | India's 0% commission textile B2B network",
    template: "%s | Textile Trade",
  },
  description,
  generator: "Textile Trade",
  keywords: [
    "textile B2B",
    "textile trade India",
    "fabric wholesale",
    "yarn suppliers",
    "Surat textile market",
    "GST verified suppliers",
    "textile manufacturers",
    "0% commission",
  ],
  icons: {
    icon: "/images/textile-trade-icon.png",
    apple: "/images/textile-trade-icon.png",
  },
  openGraph: {
    title: "Textile Trade | India's textile trade, woven into one network",
    description,
    type: "website",
    url: "https://textiletrade.in",
    siteName: "Textile Trade",
  },
  twitter: {
    card: "summary_large_image",
    title: "Textile Trade | India's textile trade, woven into one network",
    description,
  },
}

export const viewport: Viewport = {
  themeColor: "#0b111c",
  colorScheme: "light dark",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${geist.variable} ${geistMono.variable}`}>
      <body className="font-sans antialiased">
        <Providers>{children}</Providers>
        <div aria-hidden className="grain" style={{ zIndex: Z.grain }} />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  )
}
