"use client"

import { Play, Clock } from "lucide-react"
import type { Video } from "@/lib/videos-data"
import Image from "next/image"

interface VideoCardProps {
  video: Video
  onPlay: (video: Video) => void
  index: number
}

export function VideoCard({ video, onPlay, index }: VideoCardProps) {
  return (
    <button
      type="button"
      onClick={() => onPlay(video)}
      className="group relative bg-card rounded-2xl overflow-hidden border-2 border-transparent hover:border-primary/50 focus-visible:border-primary focus-visible:outline-none transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/5 text-left w-full"
      style={{
        animationDelay: `${Math.min(index, 20) * 40}ms`,
        animation: "fadeInUp 0.4s ease forwards",
        opacity: 0,
      }}
    >
      {/* Thumbnail */}
      <div className="relative aspect-video overflow-hidden bg-muted">
        <Image
          src={video.thumbnail || "/placeholder.svg"}
          alt={video.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          unoptimized
        />

        {/* Play overlay */}
        <div className="absolute inset-0 bg-background/0 group-hover:bg-background/40 transition-colors duration-300 flex items-center justify-center">
          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100 shadow-lg shadow-primary/30">
            <Play className="w-6 h-6 text-primary-foreground ml-0.5" fill="currentColor" />
          </div>
        </div>

        {/* Duration badge */}
        <div className="absolute bottom-2 right-2 flex items-center gap-1 bg-background/90 backdrop-blur-sm text-foreground px-2 py-1 rounded-md">
          <Clock className="w-3 h-3 text-muted-foreground" />
          <span className="text-xs font-bold">{video.duration}</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3.5">
        <h3 className="text-sm font-bold text-foreground line-clamp-2 leading-snug group-hover:text-primary transition-colors">
          {video.title}
        </h3>
        <p className="text-xs text-muted-foreground mt-1.5 line-clamp-1">
          {video.description}
        </p>
      </div>
    </button>
  )
}
