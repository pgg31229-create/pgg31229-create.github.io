"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function HeroSection() {
  const { t } = useLanguage()

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <section id="home" className="relative h-screen min-h-[600px] flex items-center justify-center">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-beach.jpg"
          alt="Seaview Hua Hin beachfront resort"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/30" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="text-card/90 text-sm md:text-base uppercase tracking-[0.3em] mb-4">
          {t("hero.subtitle")}
        </p>
        <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-semibold text-card leading-tight text-balance mb-6">
          {t("hero.title")}
          <br />
          {t("hero.titleHighlight")}
        </h1>
        <p className="text-card/90 text-base md:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          {t("hero.description")}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button 
            size="lg" 
            className="bg-card text-foreground hover:bg-card/90 cursor-pointer"
            onClick={() => scrollToSection("rooms")}
          >
            {t("hero.explore")}
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="cursor-pointer"
            style={{
              borderColor: '#ffffff',
              color: '#0a060c'
            }}
            onClick={() => scrollToSection("rooms")}
          >
            {t("hero.price")}
          </Button>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-card/80" />
      </div>
    </section>
  )
}
