'use client';

import VideoPlayer from '@/components/vsl/video-player'
import CountdownTimer from '@/components/vsl/countdown-timer'
import CTAButton from '@/components/vsl/cta-button'
import Benefits from '@/components/vsl/benefits'
import Testimonials from '@/components/vsl/testimonials'
import { ParallaxSection } from '@/components/vsl/parallax-section'
import { useRef } from 'react'

export default function Home() {
  const statsRef = useRef([]);

  return (
    <main className="min-h-screen bg-background overflow-hidden">
      {/* Sticky Header */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full bg-background/90 backdrop-blur-2xl border-b border-primary/10 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-serif font-bold text-2xl text-primary tracking-tight">
            GrowthLab
          </div>
          <CountdownTimer minutes={15} />
        </div>
      </header>

      {/* Hero Section with Parallax */}
      <ParallaxSection speed={0.5} className="pt-24 pb-12 md:pb-20 px-4">
        <section className="py-12 md:py-20">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="font-serif text-6xl md:text-7xl font-bold text-foreground leading-tight text-balance">
                  Multiplica tus{' '}
                  <span className="text-accent block leading-tight">ingresos</span>{' '}
                  sin trabajar más
                </h1>
                <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl font-light">
                  Descubre cómo miles de emprendedores triplicaron sus ingresos en 90 días usando nuestro sistema probado con garantía de dinero atrás.
                </p>
              </div>

              <div className="flex flex-col gap-4 py-6">
                <div className="flex items-start gap-4 p-5 rounded-xl bg-white border border-accent/20 hover:border-accent/40 hover:shadow-md transition-all">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Resultados en 48 horas</p>
                    <p className="text-sm text-muted-foreground">O te devolvemos el 100% sin preguntas</p>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-5 rounded-xl bg-white border border-accent/20 hover:border-accent/40 hover:shadow-md transition-all">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 text-primary font-bold text-sm">
                    ✓
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Soporte premium 24/7</p>
                    <p className="text-sm text-muted-foreground">Equipo dedicado para tu éxito</p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <CTAButton text="Acceso Ahora" fullWidth={false} />
              </div>
            </div>

            {/* Right - Video */}
            <div>
              <VideoPlayer />
            </div>
          </div>
        </section>
      </ParallaxSection>

      {/* Social Proof / Stats */}
      <ParallaxSection speed={0.3} className="py-20 bg-background border-y border-primary/10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: '5000', label: 'Clientes Exitosos', suffix: '+' },
              { value: '50', label: 'Ingresos Generados', suffix: 'M+' },
              { value: '300', label: 'Promedio ROI', suffix: '%' },
              { value: '98', label: 'Tasa de Satisfacción', suffix: '%' },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="text-center group p-6 rounded-xl border border-accent/10 hover:border-accent/40 transition-all"
              >
                <p
                  className="text-4xl md:text-5xl font-bold text-primary mb-2 group-hover:scale-110 transition-transform duration-300"
                  data-number={stat.value}
                >
                  {stat.value}{stat.suffix}
                </p>
                <p className="text-sm text-muted-foreground font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </ParallaxSection>

      {/* Benefits */}
      <Benefits />

      {/* Testimonials */}
      <section className="py-16 px-4 bg-background">
        <Testimonials />
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-background/50">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h3 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-4">Preguntas Frecuentes</h3>
            <p className="text-lg text-muted-foreground">Despeja todas tus dudas</p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: '¿Cuánto tiempo tarda en ver resultados?',
                a: 'Nuestros clientes típicamente ven resultados dentro de 48 horas. Algunos ven cambios el mismo día. Garantizamos resultados o te devolvemos el dinero.',
              },
              {
                q: '¿Hay soporte incluido?',
                a: 'Sí, contarás con acceso a nuestro equipo de soporte 24/7. Además, tendrás una comunidad privada con expertos listos para ayudarte.',
              },
              {
                q: '¿Es para principiantes?',
                a: 'Absolutamente. Nuestro sistema está diseñado para principiantes y expertos por igual. Incluye capacitación desde cero.',
              },
              {
                q: '¿Existe garantía de dinero atrás?',
                a: 'Sí, ofrecemos una garantía de 60 días sin preguntas. Si no estás satisfecho, devolvemos el 100% de tu inversión.',
              },
            ].map((faq, idx) => (
              <details
                key={idx}
                className="group border border-accent/20 rounded-lg p-6 bg-white hover:border-accent/40 hover:shadow-md transition-all"
              >
                <summary className="flex items-center justify-between cursor-pointer font-semibold text-foreground text-base group-hover:text-primary transition-colors">
                  {faq.q}
                  <span className="transition-transform group-open:rotate-180 text-accent">▼</span>
                </summary>
                <p className="mt-4 text-muted-foreground leading-relaxed text-sm">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <ParallaxSection speed={0.4} className="py-24 px-4 bg-primary relative overflow-hidden">
        <div className="max-w-2xl mx-auto text-center space-y-10 relative z-10">
          <div className="space-y-6">
            <h2 className="font-serif text-5xl md:text-6xl font-bold text-white text-balance leading-tight">
              Tu oportunidad es{' '}
              <span className="text-accent">ahora</span>
            </h2>
            <p className="text-lg text-white/85 leading-relaxed">
              Únete a miles de emprendedores que ya están generando ingresos pasivos con nuestro sistema probado y garantizado.
            </p>
            <p className="text-accent font-semibold text-base tracking-wide">
              El precio se duplicará después de este período especial
            </p>
          </div>

          <div className="pt-4">
            <CTAButton
              text="Obtener Acceso Premium"
              subtext="Acceso inmediato • Garantía 60 días • Soporte premium incluido"
              fullWidth={true}
            />
          </div>

          <div className="pt-10 border-t border-white/20">
            <p className="text-xs text-white/60">
              © 2024 GrowthLab. Todos los derechos reservados. |{' '}
              <a href="#" className="text-white/80 hover:text-accent transition-colors">
                Privacidad
              </a>{' '}
              |{' '}
              <a href="#" className="text-white/80 hover:text-accent transition-colors">
                Términos
              </a>
            </p>
          </div>
        </div>
      </ParallaxSection>
    </main>
  )
}
