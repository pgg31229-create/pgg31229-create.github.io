"use client"

import { 
  Waves, 
  UtensilsCrossed, 
  Dumbbell, 
  Car, 
  Wifi, 
  Coffee,
  Sparkles,
  Clock
} from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function AmenitiesSection() {
  const { t, language } = useLanguage()

  const amenities = [
    {
      icon: Waves,
      title: language === "th" ? "สระว่ายน้ำอินฟินิตี้" : "Infinity Pool",
      description: language === "th" ? "สระว่ายน้ำวิวทะเลเปิดให้บริการทุกวัน" : "Sea view pool open daily",
    },
    {
      icon: UtensilsCrossed,
      title: language === "th" ? "ร้านอาหาร" : "Restaurant",
      description: language === "th" ? "อาหารไทยและนานาชาติ พร้อมวิวทะเล" : "Thai and international cuisine with sea view",
    },
    {
      icon: Sparkles,
      title: language === "th" ? "สปาและนวดแผนไทย" : "Spa & Thai Massage",
      description: language === "th" ? "บริการสปาและนวดแผนไทยแท้" : "Authentic Thai spa and massage services",
    },
    {
      icon: Dumbbell,
      title: language === "th" ? "ฟิตเนส" : "Fitness Center",
      description: language === "th" ? "ห้องออกกำลังกายพร้อมอุปกรณ์ครบครัน" : "Fully equipped gym",
    },
    {
      icon: Car,
      title: language === "th" ? "ที่จอดรถฟรี" : "Free Parking",
      description: language === "th" ? "ที่จอดรถส่วนตัวสำหรับผู้เข้าพัก" : "Private parking for guests",
    },
    {
      icon: Wifi,
      title: language === "th" ? "WiFi ความเร็วสูง" : "High-Speed WiFi",
      description: language === "th" ? "อินเทอร์เน็ตไร้สายทั่วทั้งรีสอร์ท" : "Wireless internet throughout the resort",
    },
    {
      icon: Coffee,
      title: language === "th" ? "อาหารเช้าฟรี" : "Free Breakfast",
      description: language === "th" ? "บุฟเฟ่ต์อาหารเช้าหลากหลายเมนู" : "Buffet breakfast with variety of dishes",
    },
    {
      icon: Clock,
      title: language === "th" ? "รูมเซอร์วิส 24 ชม." : "24hr Room Service",
      description: language === "th" ? "บริการห้องพักตลอด 24 ชั่วโมง" : "Room service available around the clock",
    },
  ]

  return (
    <section id="amenities" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            {t("amenities.subtitle")}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground text-balance">
            {t("amenities.title")} {t("amenities.titleHighlight")}
          </h2>
        </div>

        {/* Amenities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {amenities.map((amenity) => (
            <div
              key={amenity.title}
              className="text-center p-6 rounded-lg bg-secondary hover:bg-muted transition-colors"
            >
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-accent/10 mb-4">
                <amenity.icon className="w-7 h-7 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {amenity.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {amenity.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
