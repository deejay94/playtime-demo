export interface Product {
  id: string
  name: string
  price: number
  description: string
  image: string
  category: string
  features: string[]
}

export const products: Product[] = [
  {
    id: "retro-roller-skates",
    name: "Retro Roller Skates",
    price: 189,
    description:
      "Classic quad skates with a modern twist. Featuring premium leather uppers, ABEC-7 bearings, and our signature playful colorway. Perfect for skating through the park or rolling around your living room.",
    image: "/colorful-retro-roller-skates-orange-wheels-on-crea.jpg",
    category: "Active Play",
    features: ["Premium leather uppers", "ABEC-7 bearings", "Adjustable toe stops", "Available in sizes 5-13"],
  },
  {
    id: "playground-basketball",
    name: "Playground Basketball",
    price: 49,
    description:
      "A premium outdoor basketball with our signature color-blocked design. Superior grip and bounce for serious players who don't take themselves too seriously.",
    image: "/colorful-basketball-orange-and-green-design-on-cre.jpg",
    category: "Active Play",
    features: ["Official size and weight", "All-weather composite", "Superior grip texture", "Includes pump"],
  },
  {
    id: "indoor-swing-chair",
    name: "Indoor Swing Chair",
    price: 349,
    description:
      "Bring the playground indoors with our macramé swing chair. Hand-woven from premium cotton rope with a solid oak seat. The ultimate reading nook or daydream station.",
    image: "/indoor-macrame-swing-chair-boho-style-on-cream-bac.jpg",
    category: "Spaces",
    features: ["Hand-woven cotton rope", "Solid oak seat", "Holds up to 300 lbs", "Hardware included"],
  },
  {
    id: "giant-floor-cushion",
    name: "Giant Floor Cushion",
    price: 129,
    description:
      "A massive, impossibly soft floor cushion for lounging, reading, gaming, or impromptu pillow forts. Machine washable cover in our signature burnt orange.",
    image: "/large-orange-floor-cushion-pillow-on-cream-backgro.jpg",
    category: "Spaces",
    features: ["54 inch diameter", "Memory foam fill", "Machine washable cover", "Multiple colors available"],
  },
  {
    id: "adult-building-blocks",
    name: "Architectural Blocks Set",
    price: 89,
    description:
      "Elegant wooden building blocks for grown-ups. 48 pieces of solid beech wood in geometric shapes. Build towers, cities, or abstract sculptures.",
    image: "/wooden-geometric-building-blocks-colorful-on-cream.jpg",
    category: "Creative Play",
    features: ["48 solid beech pieces", "Non-toxic finishes", "Storage bag included", "Multiple geometric shapes"],
  },
  {
    id: "rainbow-jump-rope",
    name: "Rainbow Jump Rope",
    price: 34,
    description:
      "A premium beaded jump rope that looks as good as it feels. Adjustable length, ergonomic wooden handles, and a satisfying click with every revolution.",
    image: "/colorful-beaded-jump-rope-wooden-handles-on-cream-.jpg",
    category: "Active Play",
    features: [
      "Adjustable length to 10ft",
      "Ergonomic wood handles",
      "Colorful beaded rope",
      "Great for all skill levels",
    ],
  },
  {
    id: "tabletop-foosball",
    name: "Tabletop Foosball",
    price: 159,
    description:
      "A beautifully crafted mini foosball table that actually plays well. Solid wood construction with hand-painted players. Perfect for desks, coffee tables, or anywhere fun needs to happen.",
    image: "/mini-tabletop-foosball-game-wooden-on-cream-backgr.jpg",
    category: "Games",
    features: ["20 x 12 inch playfield", "Solid wood construction", "Hand-painted players", "Includes 3 balls"],
  },
  {
    id: "glow-frisbee",
    name: "LED Night Frisbee",
    price: 29,
    description:
      "An ultra-durable flying disc with built-in LED lights for after-dark play. Multiple light modes and a battery that lasts for hours. Night catch will never be the same.",
    image: "/glowing-led-frisbee-disc-colorful-on-cream-backgro.jpg",
    category: "Active Play",
    features: ["6 LED light modes", "Rechargeable battery", "Tournament-grade flight", "Waterproof design"],
  },
]

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id)
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter((p) => p.category === category)
}
