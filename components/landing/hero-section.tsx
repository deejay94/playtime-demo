import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[95vh] overflow-hidden">
      {/* Large color blocks - layered background */}
      <div className="absolute inset-0 bg-[oklch(0.98_0.01_90)]" />
      <div className="absolute top-0 right-0 w-2/3 h-full bg-[oklch(0.45_0.12_195)]" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[oklch(0.92_0.14_95)] rounded-[4rem]" />
      <div className="absolute top-20 right-1/4 w-64 h-64 bg-[oklch(0.68_0.18_25)] rounded-full" />
      <div className="absolute bottom-32 right-16 w-48 h-48 bg-[oklch(0.75_0.12_230)] rounded-3xl rotate-12" />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 min-h-[95vh] flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 items-center w-full py-24">
          {/* Left: Text content */}
          <div className="max-w-xl">
            <span className="inline-block px-4 py-2 bg-[oklch(0.92_0.14_95)] text-foreground font-medium text-sm rounded-full mb-6">
              Welcome to Playtime
            </span>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl text-foreground leading-[1.1] mb-6 text-balance italic">
              Play Has No <span className="text-[oklch(0.75_0.12_230)] not-italic">Age Limit</span>
            </h1>
            <p className="text-xl leading-relaxed mb-10 mt-11 max-w-lg">
              We design playful spaces and products for adults who refuse to lose their sense of wonder.
              Because joy shouldn't come with an expiration date.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-full text-lg px-8 py-6 bg-[oklch(0.68_0.18_25)] hover:bg-[oklch(0.63_0.18_25)] text-white shadow-lg"
              >
                <Link href="/products">
                  Shop Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="rounded-full text-lg px-8 py-6 border-2 border-foreground text-foreground hover:bg-foreground hover:text-background bg-transparent"
              >
                <Link href="/products">Our Story</Link>
              </Button>
            </div>
          </div>

          {/* Right: Featured image with decorative frame */}
          <div className="relative hidden lg:block">
            <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border-8 border-white shadow-2xl">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: `url('/smiling-climbing.png')`,
                }}
              />
            </div>
            {/* Floating accent shapes */}
            <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[oklch(0.78_0.1_310)] rounded-2xl -rotate-6" />
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-[oklch(0.92_0.14_95)] rounded-full" />
          </div>
        </div>
      </div>
    </section>
  )
}
