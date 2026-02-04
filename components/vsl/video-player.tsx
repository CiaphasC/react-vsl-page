'use client'

import { useState, useRef } from 'react'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

export default function VideoPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted
      setIsMuted(!isMuted)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-4xl mx-auto">
      <div className="video-container relative bg-black rounded-2xl overflow-hidden shadow-xl border border-accent/40">
        {/* Video placeholder */}
        <div className="aspect-video bg-primary flex items-center justify-center relative">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            poster="https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=1200&h=675&fit=crop"
          >
            <source
              src="https://commondatastorage.googleapis.com/gtv-videos-library/sample/sintel.mp4"
              type="video/mp4"
            />
          </video>

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent pointer-events-none" />
        </div>

        {/* Play button overlay */}
        <button
          onClick={togglePlay}
          className="absolute inset-0 flex items-center justify-center transition-all duration-300 group cursor-pointer"
          aria-label={isPlaying ? 'Pausar video' : 'Reproducir video'}
        >
          <div className="rounded-full bg-accent/95 hover:bg-accent p-6 transition-all hover:scale-125 group-hover:shadow-2xl group-hover:shadow-accent/60 border border-accent/80">
            {isPlaying ? (
              <Pause className="w-8 h-8 text-primary fill-primary" />
            ) : (
              <Play className="w-8 h-8 text-primary fill-primary ml-0.5" />
            )}
          </div>
        </button>

        {/* Controls footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary via-primary/80 to-transparent p-6 flex items-center justify-between">
          <button
            onClick={togglePlay}
            className="flex items-center gap-2 px-5 py-2.5 bg-accent text-primary rounded-lg hover:bg-accent/95 transition-all font-semibold text-sm shadow-lg hover:shadow-xl"
          >
            {isPlaying ? (
              <>
                <Pause className="w-4 h-4" /> Pausar
              </>
            ) : (
              <>
                <Play className="w-4 h-4" /> Reproducir
              </>
            )}
          </button>

          <button
            onClick={toggleMute}
            className="flex items-center justify-center w-11 h-11 rounded-full bg-accent/20 hover:bg-accent/30 text-white transition-all hover:scale-110 border border-accent/40"
            aria-label={isMuted ? 'Habilitar sonido' : 'Silenciar'}
          >
            {isMuted ? (
              <VolumeX className="w-5 h-5" />
            ) : (
              <Volume2 className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
