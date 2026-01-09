"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { Play } from "lucide-react"
import ReactPlayer from 'react-player'

interface PlaySectionProps {
  title: string
  thumbnail: string
  subtitle: string
  description: string
  src: string // Vimeo URL
  imagePlaceholder: string
  backgroundColor: string
  textColor: string
  layout: "video-left" | "video-right"
}

export function PlaySection({
  title,
  subtitle,
  description,
  src,
  imagePlaceholder,
  backgroundColor,
  textColor,
  layout,
  thumbnail
}: PlaySectionProps) {
  const isVideoLeft = layout === "video-left"
  const [playing, setPlaying] = useState(false)
  const playerRef = useRef<any>(null)

  return (
    <section className={`${backgroundColor} py-16 md:py-24`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div
          className={`grid lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
            !isVideoLeft ? "lg:grid-flow-dense" : ""
          }`}
        >
          {/* Video/Media Column */}
          <div className={`space-y-6 ${!isVideoLeft ? "lg:col-start-2" : ""}`}>
            {/* Main Video */}
            <div className="relative aspect-video rounded-3xl overflow-hidden bg-foreground/10 group cursor-pointer">
            {!playing && (
    <img
      src={thumbnail}
      alt="Video thumbnail"
      className="w-full h-full object-cover"
    />
  )}
              <ReactPlayer
                ref={playerRef}
                src={src}
                playing={playing}
                controls
                width="100%"
                height="100%"
              />
              {!playing && (
                <div
                  className="absolute inset-0 flex items-center justify-center bg-foreground/20 group-hover:bg-foreground/30 transition-colors"
                  onClick={() => setPlaying(true)}
                >
                  <div className="w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 text-primary-foreground fill-current ml-1" />
                  </div>
                </div>
              )}
            </div>

            {/* Secondary Image */}
            <div className="relative aspect-[3/2] rounded-2xl overflow-hidden max-w-sm ml-auto">
              <Image
                src={imagePlaceholder || "/placeholder.svg"}
                alt={subtitle}
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content Column */}
          <div className={`${!isVideoLeft ? "lg:col-start-1 lg:row-start-1" : ""}`}>
            <span
              className={`${textColor}/60 font-medium tracking-wide uppercase text-sm mb-4 block`}
            >
              {subtitle}
            </span>
            <h2
              className={`font-serif italic text-5xl md:text-6xl lg:text-7xl ${textColor} mb-6`}
            >
              {title}
            </h2>
            <p
              className={`${textColor}/80 text-lg md:text-xl leading-relaxed max-w-md`}
            >
              {description}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
