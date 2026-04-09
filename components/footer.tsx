"use client"

import Link from "next/link"
import { Facebook, Instagram, Youtube } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

const socialLinks = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
]

export function Footer() {
  const { language } = useLanguage()

  const footerLinks = {
    navigation: [
      { label: language === "th" ? "หน้าแรก" : "Home", href: "#home" },
      { label: language === "th" ? "เกี่ยวกับเรา" : "About", href: "#about" },
      { label: language === "th" ? "ห้องพัก" : "Rooms", href: "#rooms" },
      { label: language === "th" ? "สิ่งอำนวยความสะดวก" : "Amenities", href: "#amenities" },
    ],
    services: [
      { label: language === "th" ? "จองห้องพัก" : "Book Room", href: "#" },
      { label: language === "th" ? "โปรโมชั่น" : "Promotions", href: "#" },
      { label: language === "th" ? "สปาและนวด" : "Spa & Massage", href: "#" },
      { label: language === "th" ? "ห้องอาหาร" : "Restaurant", href: "#" },
    ],
    legal: [
      { label: language === "th" ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy", href: "#" },
      { label: language === "th" ? "เงื่อนไขการใช้งาน" : "Terms of Use", href: "#" },
      { label: language === "th" ? "นโยบายการยกเลิก" : "Cancellation Policy", href: "#" },
    ],
  }

  return (
    <footer className="bg-foreground text-card">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="font-serif text-2xl font-semibold">
              Seaview
            </Link>
            <p className="mt-4 text-card/70 text-sm leading-relaxed">
              {language === "th" 
                ? "ที่พักหรูริมทะเลหัวหิน สัมผัสความงดงามของท้องทะเลอ่าวไทยในบรรยากาศที่เงียบสงบและผ่อนคลาย" 
                : "Luxury beachfront resort in Hua Hin. Experience the beauty of the Gulf of Thailand in a peaceful and relaxing atmosphere."}
            </p>
            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              {socialLinks.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 rounded-full bg-card/10 flex items-center justify-center hover:bg-card/20 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold mb-4">{language === "th" ? "เมนู" : "Menu"}</h4>
            <ul className="space-y-3">
              {footerLinks.navigation.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-card/70 text-sm hover:text-card transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold mb-4">{language === "th" ? "บริการ" : "Services"}</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-card/70 text-sm hover:text-card transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">{language === "th" ? "ข้อมูลเพิ่มเติม" : "More Info"}</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-card/70 text-sm hover:text-card transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-card/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-card/60 text-sm">
            © 2026 Seaview Hua Hin. {language === "th" ? "สงวนลิขสิทธิ์" : "All rights reserved"}.
          </p>
          <p className="text-card/60 text-sm">
            {language === "th" ? "ออกแบบด้วยความใส่ใจ สำหรับแขกผู้มีเกียรติ" : "Designed with care for our honored guests"}
          </p>
        </div>
      </div>
    </footer>
  )
}
