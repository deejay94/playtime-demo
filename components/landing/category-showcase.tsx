import Link from "next/link"
import { ArrowRight } from "lucide-react"

export function CategoryShowcase() {
  const categories = [
    {
      name: "Active Play",
      description: "Get moving with gear designed for fun",
      image: "/colorful-roller-skates-and-sports-equipment-on-ora.jpg",
      color: "bg-[oklch(0.68_0.18_25)]",
    },
    {
      name: "Spaces",
      description: "Transform your home into a playground",
      image: "/indoor-swing-and-floor-cushions-cozy-playroom-gree.jpg",
      color: "bg-[oklch(0.75_0.12_230)]",
    },
    {
      name: "Creative Play",
      description: "Build, create, and imagine",
      image: "/wooden-building-blocks-and-creative-toys-colorful-.jpg",
      color: "bg-[oklch(0.92_0.14_95)]",
    },
  ]

  return (
    <section className="py-32 bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block px-4 py-2 bg-[oklch(0.78_0.1_310)] text-foreground font-medium text-sm rounded-full mb-6">
            Categories
          </span>
          <h2 className="font-serif text-5xl sm:text-6xl text-foreground text-balance italic">
            Find Your Kind of <span className="text-[oklch(0.68_0.18_25)] not-italic">Play</span>
          </h2>
        </div>

        {/* Category Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <Link
              key={category.name}
              href="/products"
              className="group relative aspect-[4/5] rounded-[2.5rem] overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url('${category.image}')` }}
              >
                <div
                  className={`absolute inset-0 ${category.color} ${
                    index === 2 ? "opacity-70" : "opacity-75"
                  } group-hover:opacity-85 transition-opacity`}
                />
              </div>
              <div
                className={`relative h-full p-8 flex flex-col justify-end ${index === 2 ? "text-foreground" : "text-white"}`}
              >
                <h3 className="font-serif text-4xl italic mb-2">{category.name}</h3>
                <p className={`mb-4 ${index === 2 ? "text-foreground/80" : "text-white/80"}`}>{category.description}</p>
                <div className="flex items-center gap-2 font-medium group-hover:gap-4 transition-all">
                  <span>Explore</span>
                  <ArrowRight className="w-5 h-5" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
