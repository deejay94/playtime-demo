import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { HeroSection } from "@/components/landing/hero-section"
import { PhilosophySection } from "@/components/landing/philosophy-section"
import { FeaturedProducts } from "@/components/landing/featured-products"
import { CategoryShowcase } from "@/components/landing/category-showcase"
import { CtaSection } from "@/components/landing/cta-section"

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <PhilosophySection />
        <FeaturedProducts />
        <CategoryShowcase />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
