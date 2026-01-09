import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CtaSection() {
  return (
    <section className="py-32 bg-[oklch(0.68_0.18_25)] relative overflow-hidden">
      {/* Decorative shapes */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-[oklch(0.63_0.18_25)]" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-[oklch(0.92_0.14_95)] rounded-full opacity-30" />
      <div className="absolute top-12 right-1/3 w-48 h-48 bg-[oklch(0.75_0.12_230)] rounded-3xl opacity-40 rotate-12" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-serif text-5xl sm:text-6xl text-white mb-8 text-balance italic leading-tight">
            Ready to Rediscover <span className="not-italic">Play?</span>
          </h2>
          <p className="text-xl text-white/85 mb-10 leading-relaxed max-w-xl mx-auto">
            Join thousands of grown-ups who've decided that life's too short to stop having fun. Your inner kid is
            waiting.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="rounded-full text-lg px-10 py-7 bg-white text-[oklch(0.68_0.18_25)] hover:bg-white/90 shadow-xl font-semibold"
            >
              <Link href="/products">Shop the Collection</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="rounded-full text-lg px-10 py-7 bg-transparent border-2 border-white text-white hover:bg-white/10"
            >
              <Link href="/products">Learn More</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
