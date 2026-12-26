export const PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.textiletrade.in"
export const APP_STORE_URL = "https://apps.apple.com/in/app/textile-trade/id6764899520"
export const DOWNLOAD_URL = "https://textiletrade.in/download"
export const SUPPORT_EMAIL = "textiletrade20@gmail.com"
export const WHATSAPP_DISPLAY = "+91 75674 69000"
export const WHATSAPP_URL = "https://wa.me/917567469000"

export const LEGAL_NAME = "Quick Witted Technologies Private Limited"
export const ADDRESS = ["Ambaji Market, Ring Road", "Surat, Gujarat 395002"] as const

export const LANGUAGES = ["English", "हिंदी", "ગુજરાતી"] as const

// shortcut: no official profiles found yet; fill in each href and the icon becomes a link.
export const SOCIALS: readonly { name: "Instagram" | "Facebook" | "YouTube" | "LinkedIn"; href: string }[] = [
  { name: "Instagram", href: "https://www.instagram.com/textiletradeofficial/" },
  { name: "Facebook", href: "https://www.facebook.com/textiletradeofficial/" },
  { name: "YouTube", href: "https://www.youtube.com/channel/UCvW2wbHhCUC7fvRpBRqZ61Q" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/textiletradeofficial/home/" },
]

// The four links of the supply chain, fibre to finished garment. Used by the sector cards and the map.
export type SectorKey = "yarn" | "fabric" | "processing" | "garments"
export const SECTORS: readonly { key: SectorKey; name: string }[] = [
  { key: "yarn", name: "Fibre and yarn" },
  { key: "fabric", name: "Weaving and knitting" },
  { key: "processing", name: "Processing and value addition" },
  { key: "garments", name: "Garments and home textiles" },
]

export type Cluster = {
  name: string
  lat: number
  lng: number
  specialty: string
  sectors: readonly SectorKey[]
  // Label placement nudge for hubs that sit close together on the map.
  labelSide?: "left" | "right"
}

// Specialties for Surat, Tiruppur, Bhilwara and Ludhiana come from the platform overview.
// The rest describe each hub's widely known trade and can be edited freely.
export const CLUSTERS: readonly Cluster[] = [
  { name: "Ludhiana", lat: 30.9, lng: 75.85, specialty: "Winter wear, hosiery and yarn", sectors: ["yarn", "garments"] },
  { name: "Delhi-NCR", lat: 28.61, lng: 77.21, specialty: "Garments and export houses", sectors: ["garments"] },
  { name: "Kanpur", lat: 26.45, lng: 80.33, specialty: "Hosiery and cotton goods", sectors: ["garments"] },
  { name: "Bhilwara", lat: 25.35, lng: 74.63, specialty: "Suiting fabrics and yarn", sectors: ["yarn", "fabric"] },
  { name: "Ahmedabad", lat: 23.02, lng: 72.57, specialty: "Cotton textiles and denim", sectors: ["fabric", "processing"] },
  { name: "Indore", lat: 22.72, lng: 75.86, specialty: "Readymade garments and cloth wholesale", sectors: ["garments"] },
  { name: "Kolkata", lat: 22.57, lng: 88.36, specialty: "Jute, hosiery and innerwear", sectors: ["yarn", "garments"] },
  { name: "Surat", lat: 21.17, lng: 72.83, specialty: "Sarees and synthetic fabrics", sectors: ["fabric", "processing"] },
  { name: "Mumbai", lat: 19.08, lng: 72.88, specialty: "Fabric wholesale and trading", sectors: ["fabric", "garments"] },
  { name: "Ichalkaranji", lat: 16.69, lng: 74.46, specialty: "Powerloom grey fabric", sectors: ["fabric"] },
  { name: "Erode", lat: 11.34, lng: 77.72, specialty: "Handloom, powerloom and dyeing", sectors: ["fabric", "processing"], labelSide: "right" },
  { name: "Tiruppur", lat: 11.11, lng: 77.34, specialty: "Knitwear and T-shirts", sectors: ["fabric", "garments"], labelSide: "left" },
]

// PM MITRA (Mega Integrated Textile Region and Apparel) parks: the seven sites the Ministry of
// Textiles approved in March 2023; no further sites announced as of Dec 2026. Status lines come
// from press and parliamentary replies (2024-2026); re-check before launch.
export const PM_MITRA_PARKS: readonly { name: string; state: string; lat: number; lng: number; status: string }[] = [
  { name: "Navsari", state: "Gujarat", lat: 20.95, lng: 72.92, status: "Foundation stone laid, February 2024" },
  { name: "Dhar", state: "Madhya Pradesh", lat: 22.6, lng: 75.3, status: "Foundation stone laid, September 2025" },
  { name: "Lucknow", state: "Uttar Pradesh", lat: 26.85, lng: 80.95, status: "Under development" },
  { name: "Amravati", state: "Maharashtra", lat: 20.93, lng: 77.75, status: "Foundation stone laid, September 2024" },
  { name: "Kalaburagi", state: "Karnataka", lat: 17.33, lng: 76.83, status: "In planning" },
  { name: "Warangal", state: "Telangana", lat: 17.98, lng: 79.6, status: "Inaugurated, May 2026" },
  { name: "Virudhunagar", state: "Tamil Nadu", lat: 9.58, lng: 77.96, status: "Under development" },
]
