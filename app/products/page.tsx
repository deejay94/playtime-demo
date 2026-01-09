import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ProductsGrid } from "@/components/products/products-grid"
import { products } from "@/lib/products"

export default function ProductsPage() {
  // Get unique categories
  const categories = Array.from(new Set(products.map((p) => p.category)))

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="bg-secondary py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-primary font-medium mb-3 tracking-wide uppercase">Our Collection</p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-secondary-foreground mb-6 text-balance">
                Gear for Grown-Up Play
              </h1>
              <p className="text-lg text-secondary-foreground/80 leading-relaxed">
                Every product in our collection is designed to bring joy, movement, and creativity into your life.
                Because play isn't just for kids.
              </p>
            </div>
          </div>
        </section>

        {/* Products */}
        <section className="py-16 bg-background">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <ProductsGrid products={products} categories={categories} />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
