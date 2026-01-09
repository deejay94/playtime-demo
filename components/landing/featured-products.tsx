import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { products } from "@/lib/products"

export function FeaturedProducts() {
  const featured = products.slice(0, 4)

  return (
    <section className="py-32 bg-[oklch(0.45_0.12_195)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-16">
          <div>
            <span className="inline-block px-4 py-2 bg-white/20 text-white font-medium text-sm rounded-full mb-6">
              Featured Products
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl text-white text-balance italic">Play Essentials</h2>
          </div>
          <Button
            asChild
            variant="outline"
            className="rounded-full bg-transparent border-2 border-white text-white hover:bg-white hover:text-[oklch(0.45_0.12_195)]"
          >
            <Link href="/products">
              View All Products
              <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </Button>
        </div>

        {/* Products Grid - Asymmetric layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className={`group bg-white rounded-[2rem] overflow-hidden transition-all hover:shadow-2xl hover:scale-[1.02] ${
                index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
            >
              <div className={`relative overflow-hidden ${index === 0 ? "aspect-square" : "aspect-square"}`}>
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-[oklch(0.94_0.02_290)] text-muted-foreground text-sm rounded-full mb-2">
                  {product.category}
                </span>
                <h3
                  className={`font-serif italic text-foreground group-hover:text-[oklch(0.68_0.18_25)] transition-colors ${
                    index === 0 ? "text-2xl" : "text-lg"
                  }`}
                >
                  {product.name}
                </h3>
                <p className="text-[oklch(0.68_0.18_25)] font-bold mt-2 text-lg">${product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
