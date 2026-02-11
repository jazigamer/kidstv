"use client"

import { useState, useMemo, useCallback } from "react"
import { Header } from "@/components/kids-tv/header"
import { VideoCard } from "@/components/kids-tv/video-card"
import { VideoPlayer } from "@/components/kids-tv/video-player"
import { FeaturedBanner } from "@/components/kids-tv/featured-banner"
import { videosData } from "@/lib/videos-data"
import type { Video } from "@/lib/videos-data"
import { Film } from "lucide-react"

export default function KidsTVPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [playingVideo, setPlayingVideo] = useState<Video | null>(null)

  const filteredVideos = useMemo(() => {
    if (!searchQuery.trim()) return videosData

    const query = searchQuery.toLowerCase()
    return videosData.filter(
      (v) =>
        v.title.toLowerCase().includes(query) ||
        v.description.toLowerCase().includes(query)
    )
  }, [searchQuery])

  const featuredVideo = useMemo(
    () => (!searchQuery ? videosData[0] : null),
    [searchQuery]
  )

  const currentVideoIndex = useMemo(() => {
    if (!playingVideo) return -1
    return filteredVideos.findIndex((v) => v.id === playingVideo.id)
  }, [playingVideo, filteredVideos])

  const handleNext = useCallback(() => {
    if (currentVideoIndex < filteredVideos.length - 1) {
      setPlayingVideo(filteredVideos[currentVideoIndex + 1])
    }
  }, [currentVideoIndex, filteredVideos])

  const handlePrevious = useCallback(() => {
    if (currentVideoIndex > 0) {
      setPlayingVideo(filteredVideos[currentVideoIndex - 1])
    }
  }, [currentVideoIndex, filteredVideos])

  const gridVideos = useMemo(() => {
    if (!searchQuery && featuredVideo) {
      return filteredVideos.filter((v) => v.id !== featuredVideo.id)
    }
    return filteredVideos
  }, [filteredVideos, featuredVideo, searchQuery])

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        totalVideos={videosData.length}
      />

      <main className="flex-1 overflow-y-auto">
        {!searchQuery && featuredVideo && (
          <div className="pt-4 px-4 lg:px-6">
            <FeaturedBanner
              video={featuredVideo}
              onPlay={setPlayingVideo}
            />
          </div>
        )}

        <div className="px-4 lg:px-6 pt-6 pb-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-1 h-6 rounded-full bg-primary" />
              <h2 className="font-display text-lg lg:text-xl font-bold text-foreground">
                {searchQuery
                  ? `Resultados para "${searchQuery}"`
                  : "Todos os Videos"}
              </h2>
            </div>
            <span className="text-xs font-semibold text-muted-foreground bg-muted px-3 py-1 rounded-full">
              {filteredVideos.length}{" "}
              {filteredVideos.length === 1 ? "video" : "videos"}
            </span>
          </div>
        </div>

        {gridVideos.length > 0 ? (
          <div className="px-4 lg:px-6 pb-10 pt-2">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
              {gridVideos.map((video, index) => (
                <VideoCard
                  key={video.id}
                  video={video}
                  onPlay={setPlayingVideo}
                  index={index}
                />
              ))}
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 px-4">
            <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-4">
              <Film className="w-8 h-8 text-muted-foreground" />
            </div>
            <h3 className="font-display text-lg font-bold text-foreground mb-1">
              Nenhum video encontrado
            </h3>
            <p className="text-sm text-muted-foreground text-center max-w-xs">
              Tente buscar por outro termo
            </p>
          </div>
        )}
      </main>

      <VideoPlayer
        video={playingVideo}
        onClose={() => setPlayingVideo(null)}
        onNext={handleNext}
        onPrevious={handlePrevious}
        hasNext={currentVideoIndex < filteredVideos.length - 1}
        hasPrevious={currentVideoIndex > 0}
      />

      <style jsx global>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
