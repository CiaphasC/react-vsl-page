'use client'

import { Check } from 'lucide-react'

interface Benefit {
  title: string
  description: string
}

const benefits: Benefit[] = [
  {
    title: 'Implementación Inmediata',
    description: 'Comienza a ver resultados desde el primer día, no esperes semanas.',
  },
  {
    title: 'Garantía de Dinero Atrás',
    description: 'Si no estás satisfecho, te devolvemos el 100% en 60 días.',
  },
  {
    title: 'Soporte 24/7',
    description: 'Equipo dedicado listo para ayudarte en cualquier momento.',
  },
  {
    title: 'Actualizaciones Gratis',
    description: 'Acceso de por vida a nuevas características y mejoras.',
  },
  {
    title: 'Comunidad Exclusiva',
    description: 'Conecta con miles de emprendedores exitosos en nuestra comunidad privada.',
  },
  {
    title: 'Formación Completa',
    description: 'Acceso a cursos, webinars y mentoría personalizada.',
  },
]

export default function Benefits() {
  return (
    <div className="w-full bg-background py-24">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-20">
          <h3 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">
            Qué incluye tu acceso
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto font-light">
            Todo lo que necesitas para tener éxito garantizado desde el día uno
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="flex gap-4 p-7 rounded-lg bg-white border border-accent/20 hover:border-accent/40 hover:shadow-md transition-all duration-300 group"
            >
              <div className="flex-shrink-0 pt-0.5">
                <div className="flex items-center justify-center h-10 w-10 rounded-full bg-accent group-hover:shadow-lg group-hover:shadow-accent/40 transition-all duration-300">
                  <Check className="h-5 w-5 text-primary font-bold" />
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-base group-hover:text-primary transition-colors">
                  {benefit.title}
                </h4>
                <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed font-light">
                  {benefit.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
