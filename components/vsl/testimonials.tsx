'use client'

import { Star, Quote } from 'lucide-react'

interface Testimonial {
  name: string
  role: string
  content: string
  rating: number
  initials: string
}

const testimonials: Testimonial[] = [
  {
    name: 'María García',
    role: 'Emprendedora Digital',
    content:
      'Este producto cambió mi vida. Aumenté mis ventas un 300% en los primeros 3 meses. ¡Altamente recomendado!',
    rating: 5,
    initials: 'MG',
  },
  {
    name: 'Carlos López',
    role: 'Especialista en Marketing',
    content: 'Herramienta increíble. La mejor inversión que he hecho para mi negocio. ROI garantizado.',
    rating: 5,
    initials: 'CL',
  },
  {
    name: 'Ana Martínez',
    role: 'Consultora Empresarial',
    content:
      'Implementé esto en mi empresa y los resultados fueron inmediatos. Mis clientes lo aman. 10 de 10.',
    rating: 5,
    initials: 'AM',
  },
]

export default function Testimonials() {
  return (
    <div className="w-full max-w-6xl mx-auto py-24 px-4">
      <div className="text-center mb-20">
        <h3 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
          Lo que dicen nuestros clientes
        </h3>
        <p className="text-lg text-muted-foreground font-light">Más de 5,000+ emprendedores satisfechos transformando sus negocios</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="relative bg-white border border-accent/25 rounded-lg p-8 shadow-md hover:shadow-lg hover:border-accent/40 transition-all duration-300 group"
          >
            {/* Quote icon */}
            <Quote className="w-6 h-6 text-accent/30 mb-4" />

            {/* Stars */}
            <div className="flex gap-1.5 mb-6">
              {Array.from({ length: testimonial.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="w-4 h-4 fill-accent text-accent"
                />
              ))}
            </div>

            {/* Quote */}
            <p className="text-foreground font-light mb-6 leading-relaxed text-sm">
              "{testimonial.content}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3 pt-6 border-t border-accent/15">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white font-bold text-xs">
                {testimonial.initials}
              </div>
              <div>
                <p className="font-semibold text-foreground text-sm">{testimonial.name}</p>
                <p className="text-muted-foreground text-xs font-light">{testimonial.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
