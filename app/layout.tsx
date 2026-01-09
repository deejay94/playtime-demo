import type React from "react"
import type { Metadata, Viewport } from "next"
import { DM_Sans, Instrument_Serif } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { CartProvider } from "@/lib/cart-context"
import { ScrollToTop } from "@/components/scroll-to-top"

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
})

const instrumentSerif = Instrument_Serif({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-instrument-serif",
})

export const metadata: Metadata = {
  title: "Playtime Co. | Play is for Everyone",
  description: "Playful spaces and products designed for adults who love to play. Bold, colorful, and joyful.",
    generator: 'v0.app'
}

export const viewport: Viewport = {
  themeColor: "#c96a35",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} ${instrumentSerif.variable} font-sans antialiased`}>
        <CartProvider>
          <ScrollToTop />
          {children}
        </CartProvider>
        <Analytics />
      </body>
    </html>
  )
}
