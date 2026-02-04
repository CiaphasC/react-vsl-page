'use client'

import { ArrowRight } from 'lucide-react'
import { useRef } from 'react'

interface CTAButtonProps {
  text?: string
  subtext?: string
  onClick?: () => void
  disabled?: boolean
  fullWidth?: boolean
}

export default function CTAButton({
  text = 'Acceder Ahora',
  subtext = 'Acceso inmediato después de pagar',
  onClick,
  disabled = false,
  fullWidth = false,
}: CTAButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex flex-col items-center gap-2 px-8 py-4 rounded-xl font-bold transition-all ${
        fullWidth ? 'w-full justify-center' : ''
      } bg-accent text-primary shadow-lg hover:shadow-2xl border border-accent/90 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group`}
    >
      {/* Shimmer effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-full group-hover:translate-x-0 transition-transform duration-500 pointer-events-none" />
      
      <span className="flex items-center justify-center gap-2 text-lg relative z-10">
        {text}
        <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
      </span>
      {subtext && (
        <span className="text-xs font-medium opacity-90 relative z-10">
          {subtext}
        </span>
      )}
    </button>
  )
}
