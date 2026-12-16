// Source: Textile Trade Complete Platform Overview, section 3.
// Keep in sync with the app's registration taxonomy.

export const categories = {
  "Embroidery Units & Value Addition Units": ["Embroidery Unit", "Other Value Addition Units"],
  Fabrics: [
    "Digital prints",
    "Embroidery",
    "Grey Fabrics (raw)",
    "Printed fabrics",
    "Sustainable fabrics",
    "Value addition",
  ],
  "Home Textile & Furnishing": ["Bath wear", "Bedding", "Furnishing & decor"],
  "Laces & Accessories": ["Buttons", "Laces", "Pins", "Swarovski & stones"],
  "Men's Wear": [
    "Blazer & suits",
    "Dhoti",
    "Inner wear",
    "Jeans",
    "Kurta",
    "Night wear",
    "Pyjama",
    "Sherwani",
    "Shirting & suiting",
    "Shirts",
    "T-shirts",
    "Trousers",
    "Winter wear",
  ],
  "Processing House": ["Digital Printing Mill", "Dyeing Mill", "Printing Mill"],
  "Spinning & Knitting": ["Circular Knitting", "Warp Knitting"],
  "Technical Textile": [
    "Agrotech",
    "Buildtech",
    "Clothtech",
    "Geotech",
    "Hometech",
    "Indutech",
    "Medtech",
    "Mobiltech",
    "Oekotech",
    "Packtech",
    "Protech",
    "Sporttech",
  ],
  Weaving: ["Airjet Looms", "Fatka Looms", "Hand Looms", "Rapier Looms", "Waterjet Looms", "Woven"],
  "Women's Wear": [
    "Blazer & suits",
    "Dupatta",
    "Inner wear",
    "Kurti",
    "Leggings",
    "Lehenga",
    "Night wear",
    "Salwar suit",
    "Saree",
    "Shirts",
    "Shorts",
    "Skirts",
    "T-shirts",
    "Tops",
    "Trousers",
    "Winter wear",
  ],
  "Yarns, Threads & Zari": ["Natural yarn", "Sustainable Yarn", "Synthetic/Man-made yarn", "Zari"],
} as const satisfies Record<string, readonly string[]>

export type Category = keyof typeof categories

export type BusinessType = {
  name: string
  short: string
  segment: string
  categories: readonly Category[]
}

export const businessTypes: readonly BusinessType[] = [
  {
    name: "Agents, Aadhat & Brokers",
    short: "Agent",
    segment: "Commission agents, yarn and fabric brokers, and aadhats bridging mills with wholesale buyers.",
    categories: [
      "Fabrics",
      "Home Textile & Furnishing",
      "Laces & Accessories",
      "Men's Wear",
      "Women's Wear",
      "Yarns, Threads & Zari",
    ],
  },
  {
    name: "Manufacturers (Plant & Machinery)",
    short: "Manufacturer",
    segment: "Processing houses, weaving units, spinning mills, value addition and industrial plants.",
    categories: [
      "Embroidery Units & Value Addition Units",
      "Home Textile & Furnishing",
      "Laces & Accessories",
      "Men's Wear",
      "Processing House",
      "Spinning & Knitting",
      "Technical Textile",
      "Weaving",
      "Women's Wear",
      "Yarns, Threads & Zari",
    ],
  },
  {
    name: "Retailers",
    short: "Retailer",
    segment: "Showrooms, retail cloth stores, boutiques and multi-brand apparel outlets.",
    categories: ["Home Textile & Furnishing", "Men's Wear", "Women's Wear"],
  },
  {
    name: "Traders",
    short: "Trader",
    segment: "Fabric and apparel traders, stockists and regional merchants buying and selling.",
    categories: [
      "Fabrics",
      "Home Textile & Furnishing",
      "Laces & Accessories",
      "Men's Wear",
      "Women's Wear",
      "Yarns, Threads & Zari",
    ],
  },
  {
    name: "Wholesalers",
    short: "Wholesaler",
    segment: "Bulk stockists, distributors and semi-wholesalers supplying retail markets.",
    categories: ["Fabrics", "Home Textile & Furnishing", "Men's Wear", "Women's Wear"],
  },
]

export const categoryCount = Object.keys(categories).length
export const subcategoryCount = Object.values(categories).reduce((n, list) => n + list.length, 0)
