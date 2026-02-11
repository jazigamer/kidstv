"use client"

import { Play, Sparkles } from "lucide-react"
import type { Video } from "@/lib/videos-data"
import Image from "next/image"

interface FeaturedBannerProps {
  video: Video
  onPlay: (video: Video) => void
}

export function FeaturedBanner({ video, onPlay }: FeaturedBannerProps) {
  return (
    <div className="relative rounded-2xl overflow-hidden group cursor-pointer" onClick={() => onPlay(video)} role="button" tabIndex={0} onKeyDown={(e) => e.key === "Enter" && onPlay(video)}>
      {/* Background image */}
      <div className="relative aspect-[21/9] sm:aspect-[3/1] lg:aspect-[4/1]">
        <Image
          src={video.thumbnail || "/placeholder.svg"}
          alt={video.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-700"
          sizes="100vw"
          priority
          unoptimized
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/70 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-center px-6 lg:px-10">
        <div className="max-w-lg">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs font-bold uppercase tracking-widest text-accent">
              Destaque
            </span>
          </div>

          <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-foreground leading-tight mb-2 text-balance">
            {video.title}
          </h2>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
            {video.description}
          </p>

          <div
            className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-sm group-hover:bg-primary/90 transition-all group-hover:scale-105 shadow-lg shadow-primary/20"
          >
            <Play className="w-4 h-4" fill="currentColor" />
            Assistir Agora
          </div>
        </div>
      </div>
    </div>
  )
}
