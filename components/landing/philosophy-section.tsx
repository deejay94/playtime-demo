export function PhilosophySection() {
  const values = [
    {
      title: "Play is Essential",
      description: "It's not a luxury—it's how we learn, connect, and recharge. Adults need recess too.",
      color: "bg-[oklch(0.68_0.18_25)]",
      textColor: "text-white",
    },
    {
      title: "Bold by Design",
      description: "We create products and spaces with personality. No beige allowed. Color is non-negotiable.",
      color: "bg-[oklch(0.45_0.12_195)]",
      textColor: "text-white",
    },
    {
      title: "Built to Last",
      description:
        "Built for play, made to last. Every piece is designed with care, using quality materials that can handle real joy and stick around for years.",
      color: "bg-[oklch(0.92_0.14_95)]",
      textColor: "text-foreground",
    },
  ]

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Decorative background shape */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-[oklch(0.78_0.1_310)]/20" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header - asymmetric layout */}
        <div className="grid lg:grid-cols-2 gap-12 mb-20">
          <div>
            <span className="inline-block px-4 py-2 bg-[oklch(0.75_0.12_230)] text-foreground font-medium text-sm rounded-full mb-6">
              Our Philosophy
            </span>
            <h2 className="font-serif text-5xl sm:text-6xl text-foreground text-balance italic leading-tight">
              Why We <span className="text-[oklch(0.45_0.12_195)] not-italic">Exist</span>
            </h2>
          </div>
          <div className="flex items-end">
            <p className="text-xl text-muted-foreground leading-relaxed max-w-md">
              Somewhere along the way, we were told to "grow up" and stop playing. We think that's the worst advice
              anyone ever gave.
            </p>
          </div>
        </div>

        {/* Values - Large stacked color blocks */}
        <div className="grid md:grid-cols-3 gap-6">
          {values.map((value, index) => (
            <div
              key={index}
              className={`${value.color} ${value.textColor} p-10 rounded-[2rem] transition-transform hover:scale-[1.02]`}
            >
              <span className="inline-block text-6xl font-serif italic opacity-50 mb-4">0{index + 1}</span>
              <h3 className="font-serif text-3xl italic mb-4">{value.title}</h3>
              <p className="leading-relaxed opacity-90">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
