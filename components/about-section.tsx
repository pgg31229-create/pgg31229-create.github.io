"use client"

import Image from "next/image"
import { useLanguage } from "@/lib/language-context"

export function AboutSection() {
  const { t, language } = useLanguage()

  const stats = [
    { number: "1", labelKey: language === "th" ? "นาทีถึงชายหาด" : "Min to Beach" },
    { number: "24", labelKey: language === "th" ? "ห้องพักวิวทะเล" : "Ocean View Rooms" },
    { number: "15+", labelKey: language === "th" ? "ปีแห่งการต้อนรับ" : "Years of Hospitality" },
  ]

  return (
    <section id="about" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            {t("about.subtitle")}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground text-balance">
            {t("about.title")} {t("about.titleHighlight")}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] rounded-lg overflow-hidden">
            <Image
              src="/images/pool.jpg"
              alt="สระว่ายน้ำวิวทะเล"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl md:text-3xl text-foreground">
              {language === "th" ? (
                <>
                  ความงามแห่งท้องทะเล
                  <br />
                  ผสานความหรูหราอย่างลงตัว
                </>
              ) : (
                <>
                  Beauty of the Sea
                  <br />
                  Blended with Elegance
                </>
              )}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {t("about.description")}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              {stats.map((stat) => (
                <div key={stat.labelKey}>
                  <p className="font-serif text-3xl md:text-4xl font-semibold text-foreground">
                    {stat.number}
                  </p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {stat.labelKey}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
