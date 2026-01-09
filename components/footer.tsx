import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-[oklch(0.45_0.12_195)] text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-[oklch(0.68_0.18_25)] rounded-full flex items-center justify-center">
                <span className="text-white font-serif italic text-2xl">P</span>
              </div>
              <span className="font-serif italic text-3xl">Playtime Co.</span>
            </Link>
            <p className="text-white/75 max-w-md leading-relaxed text-lg">
              We believe play isn't just for kids. Our products and spaces are designed for everyone who refuses to lose
              their sense of wonder.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif italic text-xl mb-6">Shop</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-white/75 hover:text-white transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/75 hover:text-white transition-colors">
                  Active Play
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/75 hover:text-white transition-colors">
                  Spaces
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/75 hover:text-white transition-colors">
                  Creative Play
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-serif italic text-xl mb-6">Company</h4>
            <ul className="space-y-3">
              <li>
                <Link href="/products" className="text-white/75 hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/75 hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-white/75 hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/20 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">© 2026 Playtime Co. All rights reserved.</p>
          <p className="text-white/50 text-sm font-serif italic">Play is for everyone.</p>
        </div>
      </div>
    </footer>
  )
}
