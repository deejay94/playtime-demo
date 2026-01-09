import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { PlayHero } from "@/components/play/play-hero"
import { PlaySection } from "@/components/play/play-section"

export const metadata = {
  title: "Play in Motion | Playtime Co.",
  description: "See how the founder lives and plays. Because play doesn't expire.",
}

export default function PlayInMotionPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PlayHero />

        <PlaySection
          title="On Wheels"
          thumbnail="skating-thumb.jpg"
          subtitle="Skating"
          description="There's nothing like the freedom of rolling. The wind, the rhythm, the feeling of flight without leaving the ground."
          src="/videos/skating.mp4"
          imagePlaceholder="/colorful-roller-skates-close-up-orange-wheels.jpg"
          backgroundColor="bg-primary"
          textColor="text-primary-foreground"
          layout="video-left"
        />

        <PlaySection
          title="Jump In"
          thumbnail="jump-thumb.jpg"
          subtitle="Double Dutch"
          description="Two ropes, infinite possibilities. Double dutch is meditation in motion — timing, rhythm, and pure joy colliding."
          src="/videos/double-dutch.mp4"
          imagePlaceholder="/colorful-jump-ropes-coiled-on-ground.jpg"
          backgroundColor="bg-secondary"
          textColor="text-secondary-foreground"
          layout="video-right"
        />

        <PlaySection
          title="Discover"
          thumbnail="trapeze-thumb.jpg"
          subtitle="Local Finds"
          description="There's something special in noticing what’s around you. Every class, every event reminds us that curiosity matters more than skill."
          src="/videos/trapeze.mp4"
          imagePlaceholder="/city.jpg"
          backgroundColor="bg-accent"
          textColor="text-accent-foreground"
          layout="video-left"
        />

        <PlaySection
          title="Climb"
          thumbnail="climb-thumb.jpg"
          subtitle="Movement"
          description="Sometimes play means stepping out of your comfort zone — reaching for new heights, testing yourself, and discovering what you're capable of."
          src="/videos/climbing.mp4"
          imagePlaceholder="/climbing-gear.png"
          backgroundColor="bg-muted"
          textColor="text-foreground"
          layout="video-right"
        />

        {/* Manifesto Section */}
        <section className="py-24 md:py-32 bg-secondary">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="font-serif italic text-4xl md:text-6xl lg:text-7xl text-secondary-foreground mb-8 text-balance">
              Play doesn&apos;t expire.
            </h2>
            <p className="text-secondary-foreground/80 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
            Play isn't just for kids. Movement, joy, and freedom are for everyone — no matter your age, there’s always space to explore, try new things, and have fun.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
