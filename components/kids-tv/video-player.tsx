"use client"

import { X, SkipForward, SkipBack } from "lucide-react"
import type { Video } from "@/lib/videos-data"
import { useEffect, useCallback } from "react"

interface VideoPlayerProps {
  video: Video | null
  onClose: () => void
  onNext?: () => void
  onPrevious?: () => void
  hasNext?: boolean
  hasPrevious?: boolean
}

export function VideoPlayer({
  video,
  onClose,
  onNext,
  onPrevious,
  hasNext,
  hasPrevious,
}: VideoPlayerProps) {
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose()
      if (e.key === "ArrowRight" && hasNext && onNext) onNext()
      if (e.key === "ArrowLeft" && hasPrevious && onPrevious) onPrevious()
    },
    [onClose, onNext, onPrevious, hasNext, hasPrevious]
  )

  useEffect(() => {
    if (video) {
      document.body.style.overflow = "hidden"
      document.addEventListener("keydown", handleKeyDown)
    }
    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", handleKeyDown)
    }
  }, [video, handleKeyDown])

  if (!video) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-xl flex flex-col"
      role="dialog"
      aria-modal="true"
      aria-label={`Reproduzindo ${video.title}`}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 lg:px-6 border-b border-border bg-card/50">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          {hasPrevious && (
            <button
              type="button"
              onClick={onPrevious}
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover:bg-muted/80 transition-colors shrink-0"
              aria-label="Video anterior"
            >
              <SkipBack className="w-4 h-4 text-foreground" />
            </button>
          )}
          <h2 className="font-display text-sm lg:text-base font-bold text-foreground truncate">
            {video.title}
          </h2>
          {hasNext && (
            <button
              type="button"
              onClick={onNext}
              className="flex items-center justify-center w-9 h-9 rounded-lg bg-muted hover:bg-muted/80 transition-colors shrink-0"
              aria-label="Proximo video"
            >
              <SkipForward className="w-4 h-4 text-foreground" />
            </button>
          )}
        </div>

        <button
          type="button"
          onClick={onClose}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-destructive text-destructive-foreground hover:bg-destructive/90 transition-colors text-sm font-bold shrink-0 ml-3"
        >
          <X className="w-4 h-4" />
          <span className="hidden sm:inline">Fechar</span>
        </button>
      </div>

      {/* Player */}
      <div className="flex-1 flex items-center justify-center p-4 lg:p-8">
        <div className="w-full max-w-5xl aspect-video rounded-2xl overflow-hidden bg-card shadow-2xl shadow-background/50">
          <iframe
            src={`https://www.youtube.com/embed/${video.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&iv_load_policy=3`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            allowFullScreen
            className="w-full h-full"
          />
        </div>
      </div>
    </div>
  )
}
