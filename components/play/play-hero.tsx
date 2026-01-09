import { Play } from "lucide-react"

export function PlayHero() {
  return (
    <section className="relative min-h-[70vh] flex items-center bg-primary overflow-hidden">
      {/* Background decorative shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-20 -right-20 w-80 h-80 bg-secondary/20 rounded-full" />
        <div className="absolute bottom-10 -left-10 w-60 h-60 bg-accent/30 rounded-full" />
        <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-secondary/10 rounded-full" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 md:py-32">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
              <Play className="w-5 h-5 text-secondary-foreground fill-current" />
            </div>
            <span className="text-primary-foreground/80 font-medium tracking-wide uppercase text-sm">
              Still Playing
            </span>
          </div>

          <h1 className="font-serif italic text-5xl md:text-7xl lg:text-8xl text-primary-foreground mb-6 text-balance">
            Play in Motion
          </h1>

          <p className="text-primary-foreground/80 text-xl md:text-2xl max-w-xl leading-relaxed">
          Movement heals. Joy grows. Play is for everyone, no matter age or skill, and it's a way to discover new experiences every day.
          </p>
        </div>
      </div>
    </section>
  )
}
