'use client'

import { useState, useEffect, useRef } from 'react'
import { Clock } from 'lucide-react'

interface CountdownTimerProps {
  minutes?: number
}

export default function CountdownTimer({ minutes = 15 }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(minutes * 60)
  const containerRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  const mins = Math.floor(timeLeft / 60)
  const secs = timeLeft % 60

  return (
    <div
      ref={containerRef}
      className="inline-flex items-center gap-3 px-5 py-2.5 bg-primary/95 text-white rounded-lg shadow-md border border-accent/40 backdrop-blur-sm"
    >
      <Clock className="w-4 h-4 text-accent animate-spin" style={{ animationDuration: '3s' }} />
      <span className="font-medium text-xs tracking-wide uppercase">
        Válido por
      </span>
      <span
        ref={timerRef}
        className="font-bold text-base text-accent tabular-nums"
      >
        {mins}:{secs.toString().padStart(2, '0')}
      </span>
    </div>
  )
}
