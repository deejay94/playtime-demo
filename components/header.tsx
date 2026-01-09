"use client"

import Link from "next/link"
import { ShoppingBag, Menu, X } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function Header() {
  const { totalItems } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-11 h-11 bg-primary rounded-full flex items-center justify-center">
              <span className="text-primary-foreground font-serif italic text-xl">P</span>
            </div>
            <span className="font-serif italic text-2xl text-foreground hidden sm:block">Playtime Co.</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-foreground/70 hover:text-primary transition-colors font-medium">
              Home
            </Link>
            <Link href="/products" className="text-foreground/70 hover:text-primary transition-colors font-medium">
              Shop
            </Link>
            <Link href="/play-in-motion" className="text-foreground/70 hover:text-primary transition-colors font-medium">
              Play in Motion
            </Link>
          </nav>

          {/* Cart & Mobile Menu */}
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative group flex items-center gap-2">
              <div className="p-3 rounded-full bg-secondary text-secondary-foreground hover:bg-secondary/90 transition-colors">
                <ShoppingBag className="w-5 h-5" />
              </div>
              {/* Cart text visible only on larger screens */}
              <span className="hidden lg:block font-medium text-foreground/70 group-hover:text-primary transition-colors">
                Cart
              </span>
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 lg:right-auto lg:left-8 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-6 border-t border-border">
            <div className="flex flex-col gap-4">
              <Link
                href="/"
                className="text-foreground/70 hover:text-primary transition-colors font-medium text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/products"
                className="text-foreground/70 hover:text-primary transition-colors font-medium text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Shop
              </Link>
              <Link
                href="/play-in-motion"
                className="text-foreground/70 hover:text-primary transition-colors font-medium text-lg"
                onClick={() => setMobileMenuOpen(false)}
              >
                Play in Motion
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  )
}
