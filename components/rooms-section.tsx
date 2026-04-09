"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Bed, Users, Maximize, Waves } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useLanguage } from "@/lib/language-context"

export function RoomsSection() {
  const { t, language } = useLanguage()

  const rooms = [
    {
      name: "Deluxe Ocean View",
      description: language === "th" ? "ห้องพักวิวทะเลพร้อมระเบียงส่วนตัว เหมาะสำหรับคู่รัก" : "Ocean view room with private balcony, perfect for couples",
      price: "4,500",
      image: "/images/room-ocean.jpg",
      features: [
        { icon: Bed, text: language === "th" ? "เตียงคิงไซส์" : "King Bed" },
        { icon: Users, text: language === "th" ? "2 ท่าน" : "2 Guests" },
        { icon: Maximize, text: "45 sqm" },
        { icon: Waves, text: language === "th" ? "วิวทะเล" : "Sea View" },
      ],
    },
    {
      name: "Premium Suite",
      description: language === "th" ? "ห้องสวีทหรูพร้อมอ่างจากุซซี่และวิวทะเลแบบพาโนรามา" : "Luxurious suite with jacuzzi and panoramic sea view",
      price: "8,500",
      image: "/images/pool.jpg",
      features: [
        { icon: Bed, text: language === "th" ? "เตียงคิงไซส์" : "King Bed" },
        { icon: Users, text: language === "th" ? "2-4 ท่าน" : "2-4 Guests" },
        { icon: Maximize, text: "75 sqm" },
        { icon: Waves, text: language === "th" ? "วิวทะเล 180°" : "180° Sea View" },
      ],
    },
    {
      name: "Family Villa",
      description: language === "th" ? "วิลล่าส่วนตัวพร้อมสระว่ายน้ำส่วนตัว สำหรับครอบครัว" : "Private villa with private pool for families",
      price: "15,000",
      image: "/images/dining.jpg",
      features: [
        { icon: Bed, text: language === "th" ? "2 ห้องนอน" : "2 Bedrooms" },
        { icon: Users, text: language === "th" ? "4-6 ท่าน" : "4-6 Guests" },
        { icon: Maximize, text: "120 sqm" },
        { icon: Waves, text: language === "th" ? "สระส่วนตัว" : "Private Pool" },
      ],
    },
  ]

  return (
    <section id="rooms" className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            {t("rooms.subtitle")}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground text-balance">
            {t("rooms.title")} {t("rooms.titleHighlight")}
          </h2>
        </div>

        {/* Rooms Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.name}
              className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              {/* Image */}
              <div className="relative aspect-[4/3]">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="font-serif text-xl font-semibold text-foreground mb-2">
                  {room.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {room.description}
                </p>

                {/* Features */}
                <div className="grid grid-cols-2 gap-2 mb-6">
                  {room.features.map((feature) => (
                    <div
                      key={feature.text}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <feature.icon className="w-4 h-4 text-accent" />
                      <span>{feature.text}</span>
                    </div>
                  ))}
                </div>

                {/* Price & CTA */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <span className="font-serif text-2xl font-semibold text-foreground">
                      ฿{room.price}
                    </span>
                    <span className="text-muted-foreground text-sm"> {t("rooms.perNight")}</span>
                  </div>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button variant="outline" size="sm" className="cursor-pointer">
                        {t("rooms.details")}
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-lg">
                      <DialogHeader>
                        <DialogTitle className="font-serif text-2xl">{room.name}</DialogTitle>
                        <DialogDescription>{room.description}</DialogDescription>
                      </DialogHeader>
                      <div className="relative aspect-video rounded-lg overflow-hidden">
                        <Image
                          src={room.image}
                          alt={room.name}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="space-y-4">
                        <div className="grid grid-cols-2 gap-3">
                          {room.features.map((feature) => (
                            <div
                              key={feature.text}
                              className="flex items-center gap-2 text-sm text-muted-foreground"
                            >
                              <feature.icon className="w-4 h-4 text-accent" />
                              <span>{feature.text}</span>
                            </div>
                          ))}
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <div>
                            <span className="font-serif text-2xl font-semibold text-foreground">
                              ฿{room.price}
                            </span>
                            <span className="text-muted-foreground text-sm"> {t("rooms.perNight")}</span>
                          </div>
                          <Button 
                            className="cursor-pointer"
                            onClick={() => {
                              const element = document.getElementById("contact")
                              if (element) {
                                element.scrollIntoView({ behavior: "smooth" })
                              }
                            }}
                          >
                            {t("rooms.bookThis")}
                          </Button>
                        </div>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
