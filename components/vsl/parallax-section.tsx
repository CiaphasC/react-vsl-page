import React from "react"
interface ParallaxSectionProps {
  children: React.ReactNode
  speed?: number
  className?: string
}

export function ParallaxSection({
  children,
  speed = 0.5,
  className = '',
}: ParallaxSectionProps) {
  return (
    <div className={`relative w-full overflow-hidden ${className}`}>
      {children}
    </div>
  )
}
