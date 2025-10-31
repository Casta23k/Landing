"use client"

import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { ContactForm } from "@/components/contact-form"

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <>
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="font-bold text-xl text-primary">DevConsulta</div>
          <div className="hidden md:flex gap-8 text-sm">
            <a href="#services" className="text-foreground hover:text-primary transition">
              Servicios
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition">
              Acerca de
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition">
              Contacto
            </a>
            <Link href="/privacy" className="text-foreground hover:text-primary transition">
              Privacidad
            </Link>
          </div>
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-border px-6 py-4 flex flex-col gap-4">
            <a href="#services" className="text-foreground hover:text-primary transition">
              Servicios
            </a>
            <a href="#about" className="text-foreground hover:text-primary transition">
              Acerca de
            </a>
            <a href="#contact" className="text-foreground hover:text-primary transition">
              Contacto
            </a>
            <Link href="/privacy" className="text-foreground hover:text-primary transition">
              Privacidad
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="max-w-5xl mx-auto px-6 py-20 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">
              Transforme su visión tecnológica en realidad
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Soy especialista en desarrollo de software y consultoría tecnológica. Ayudo a empresas y emprendedores a
              diseñar, implementar y optimizar soluciones digitales que generan valor real.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#contact"
                className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-medium hover:bg-primary/90 transition text-center"
              >
                Comenzar
              </a>
              <a
                href="#services"
                className="border border-primary text-primary px-8 py-3 rounded-lg font-medium hover:bg-primary/5 transition text-center"
              >
                Explorar servicios
              </a>
            </div>
          </div>

          {/* Imagen lateral */}
          <div className="hidden md:flex">
            <div className="bg-gradient-to-br from-primary/30 to-accent/20 rounded-3xl p-1 shadow-2xl">
              <div className="bg-background rounded-3xl overflow-hidden">
                <div className="relative w-[360px] h-[360px] md:w-[420px] md:h-[420px]">
                  <Image
                    src="/perfil.jpg"
                    alt="Soluciones tecnológicas profesionales"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="bg-secondary/30 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12 text-center">Servicios</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Consultoría tecnológica",
                description:
                  "Revisión de tu stack, diagnósticos técnicos y hoja de ruta para modernizar sin detener el negocio.",
                icon: "analytics",
              },
              {
                title: "Desarrollo de software",
                description:
                  "Aplicaciones web modernas, APIs seguras, y soluciones escalables con tecnologías líderes.",
                icon: "developer_mode",
              },
              {
                title: "Soporte y optimización",
                description:
                  "Mejora de rendimiento, monitoreo continuo y acompañamiento técnico especializado.",
                icon: "shield_person",
              },
            ].map((service, i) => (
              <div
                key={i}
                className="bg-card rounded-xl p-8 border border-border hover:border-primary/50 transition group"
              >
                <span
                  className="material-symbols-outlined text-5xl text-primary mb-6 inline-block
                             rounded-full bg-primary/5 p-4 group-hover:bg-primary/10 transition"
                >
                  {service.icon}
                </span>
                <h3 className="text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm md:text-base">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="max-w-5xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Sobre mí</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Con más de 8 años de experiencia en desarrollo de software, he ayudado a empresas a resolver desafíos
              tecnológicos complejos, combinando conocimiento técnico con una visión estratégica del negocio.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Mi enfoque se basa en arquitecturas modernas, escalabilidad y buenas prácticas. Creo que la tecnología
              debe ser una aliada del crecimiento, no una barrera.
            </p>
            <div className="flex gap-4 flex-wrap">
              {["Next.js", "React", "Node.js", "TypeScript", "PostgreSQL", "AWS"].map((tech) => (
                <span
                  key={tech}
                  className="bg-accent/20 text-accent px-4 py-2 rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden md:flex">
            <div className="bg-gradient-to-br from-primary/20 to-accent/15 rounded-2xl p-8">
              <div className="flex flex-col items-center justify-center min-h-80 gap-4">
                <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg">
                  <Image
                    src="/perfil.jpg"
                    alt="Jorge Antonio Castañón Uitz"
                    width={128}
                    height={128}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-foreground text-center">
                  Jorge Antonio Castañón Uitz
                </h3>
                <p className="text-muted-foreground text-sm">Consultor de Software Especializado</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="bg-primary/5 py-20">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center">
            Contácteme
          </h2>
          <p className="text-muted-foreground text-center mb-12">
            ¿Tiene un proyecto en mente? Me gustaría escucharlo y ayudarle a hacerlo realidad.
          </p>
          <ContactForm />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-12">
        <div className="max-w-5xl mx-auto px-6 text-center text-muted-foreground">
          <p className="mb-4">© 2025 DevConsulta. Todos los derechos reservados.</p>
          <div className="flex justify-center gap-6 mb-6">
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition"
            >
              GitHub
            </a>
            <a href="mailto:contacto@devconsulta.com" className="hover:text-primary transition">
              Email
            </a>
          </div>
          <Link href="/privacy" className="text-sm hover:text-primary transition">
            Aviso de Privacidad
          </Link>
        </div>
      </footer>
    </>
  )
}
