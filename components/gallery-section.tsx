"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function GallerySection() {
  const { t, language } = useLanguage()

  const images = [
    { src: "/images/hero-beach.jpg", alt: language === "th" ? "วิวทะเลหัวหิน" : "Hua Hin Sea View", span: "md:col-span-2 md:row-span-2" },
    { src: "/images/room-ocean.jpg", alt: language === "th" ? "ห้องพักวิวทะเล" : "Ocean View Room", span: "" },
    { src: "/images/pool.jpg", alt: language === "th" ? "สระว่ายน้ำ" : "Swimming Pool", span: "" },
    { src: "/images/dining.jpg", alt: language === "th" ? "ร้านอาหาร" : "Restaurant", span: "md:col-span-2" },
  ]

  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            {t("gallery.subtitle")}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground text-balance">
            {t("gallery.title")} {t("gallery.titleHighlight")}
          </h2>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`relative aspect-square rounded-lg overflow-hidden group cursor-pointer ${image.span}`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/20 transition-colors duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
