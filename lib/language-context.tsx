"use client"

import { createContext, useContext, useState, ReactNode } from "react"

type Language = "th" | "en"

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const translations = {
  th: {
    // Navigation
    "nav.home": "หน้าแรก",
    "nav.about": "เกี่ยวกับเรา",
    "nav.rooms": "ห้องพัก",
    "nav.amenities": "สิ่งอำนวยความสะดวก",
    "nav.contact": "ติดต่อเรา",
    "nav.book": "จองห้องพัก",

    // Hero
    "hero.subtitle": "หัวหิน, ประเทศไทย",
    "hero.title": "พักผ่อนริมทะเล",
    "hero.titleHighlight": "สุดหรูหรา",
    "hero.description": "สัมผัสประสบการณ์การพักผ่อนที่ไม่เหมือนใครกับวิวทะเลอันงดงาม บริการระดับพรีเมียม และความสะดวกสบายครบครัน",
    "hero.explore": "สำรวจห้องพัก",
    "hero.price": "ดูราคา",

    // About
    "about.subtitle": "เกี่ยวกับเรา",
    "about.title": "ที่พักติดทะเล",
    "about.titleHighlight": "หัวหิน",
    "about.description": "Seaview Hua Hin คือที่พักริมทะเลระดับพรีเมียมที่ผสมผสานความหรูหราสไตล์โมเดิร์นเข้ากับเสน่ห์ของชายหาดหัวหินอันเงียบสงบ ทุกห้องพักถูกออกแบบมาอย่างพิถีพิถันเพื่อให้ท่านได้สัมผัสกับวิวทะเลอันงดงามและบรรยากาศที่ผ่อนคลาย",
    "about.stat.rooms": "ห้องพัก",
    "about.stat.experience": "ปีประสบการณ์",
    "about.stat.rating": "คะแนนรีวิว",
    "about.stat.guests": "ผู้เข้าพัก",

    // Rooms
    "rooms.subtitle": "ห้องพักของเรา",
    "rooms.title": "เลือกห้องพัก",
    "rooms.titleHighlight": "ที่เหมาะกับคุณ",
    "rooms.perNight": "/ คืน",
    "rooms.details": "ดูรายละเอียด",
    "rooms.bookThis": "จองห้องพักนี้",
    "rooms.deluxe.name": "Deluxe Ocean View",
    "rooms.deluxe.description": "ห้องพักกว้างขวางพร้อมวิวทะเลส่วนตัว เหมาะสำหรับคู่รัก",
    "rooms.suite.name": "Premium Suite",
    "rooms.suite.description": "ห้องสวีทหรูหราพร้อมระเบียงส่วนตัวและอ่างจากุซซี่",
    "rooms.villa.name": "Beach Villa",
    "rooms.villa.description": "วิลล่าริมชายหาดพร้อมสระว่ายน้ำส่วนตัวและสวนเขียวขจี",
    "rooms.bed": "เตียง",
    "rooms.guests": "ผู้เข้าพัก",
    "rooms.size": "ขนาด",
    "rooms.view": "วิวทะเล",

    // Amenities
    "amenities.subtitle": "สิ่งอำนวยความสะดวก",
    "amenities.title": "บริการ",
    "amenities.titleHighlight": "ครบครัน",
    "amenities.pool": "สระว่ายน้ำ",
    "amenities.pool.desc": "สระว่ายน้ำอินฟินิตี้พร้อมวิวทะเล",
    "amenities.spa": "สปาและนวด",
    "amenities.spa.desc": "บริการสปาและนวดผ่อนคลาย",
    "amenities.restaurant": "ร้านอาหาร",
    "amenities.restaurant.desc": "อาหารไทยและนานาชาติชั้นเลิศ",
    "amenities.wifi": "WiFi ฟรี",
    "amenities.wifi.desc": "อินเทอร์เน็ตความเร็วสูงทั่วรีสอร์ท",
    "amenities.fitness": "ฟิตเนส",
    "amenities.fitness.desc": "ห้องออกกำลังกายทันสมัย",
    "amenities.beach": "ชายหาดส่วนตัว",
    "amenities.beach.desc": "ชายหาดสะอาดสำหรับแขกเท่านั้น",
    "amenities.parking": "ที่จอดรถ",
    "amenities.parking.desc": "ที่จอดรถฟรีสำหรับแขก",
    "amenities.service": "บริการ 24 ชม.",
    "amenities.service.desc": "พนักงานพร้อมดูแลตลอด 24 ชั่วโมง",

    // Gallery
    "gallery.subtitle": "แกลเลอรี่",
    "gallery.title": "ภาพ",
    "gallery.titleHighlight": "บรรยากาศ",

    // Contact
    "contact.subtitle": "ติดต่อเรา",
    "contact.title": "สอบถาม",
    "contact.titleHighlight": "ข้อมูลเพิ่มเติม",
    "contact.address": "ที่อยู่",
    "contact.addressValue": "123 ถนนเพชรเกษม หัวหิน\nประจวบคีรีขันธ์ 77110",
    "contact.phone": "โทรศัพท์",
    "contact.email": "อีเมล",
    "contact.hours": "เวลาทำการ",
    "contact.hoursValue": "ทุกวัน 08:00 - 22:00",
    "contact.form.firstName": "ชื่อ",
    "contact.form.firstNamePlaceholder": "ชื่อของท่าน",
    "contact.form.lastName": "นามสกุล",
    "contact.form.lastNamePlaceholder": "นามสกุลของท่าน",
    "contact.form.email": "อีเมล",
    "contact.form.phone": "เบอร์โทรศัพท์",
    "contact.form.message": "ข้อความ",
    "contact.form.messagePlaceholder": "สอบถามข้อมูลหรือแจ้งความต้องการ...",
    "contact.form.submit": "ส่งข้อความ",
    "contact.form.submitting": "กำลังส่ง...",
    "contact.form.success": "ส่งข้อความสำเร็จ ขอบคุณที่ติดต่อเรา!",
    "contact.form.error": "เกิดข้อผิดพลาด กรุณาลองใหม่",

    // Footer
    "footer.description": "ที่พักริมทะเลสุดหรูในหัวหิน พร้อมบริการระดับพรีเมียมและวิวทะเลอันงดงาม",
    "footer.quickLinks": "ลิงก์ด่วน",
    "footer.contact": "ติดต่อ",
    "footer.followUs": "ติดตามเรา",
    "footer.rights": "สงวนลิขสิทธิ์",
  },
  en: {
    // Navigation
    "nav.home": "Home",
    "nav.about": "About",
    "nav.rooms": "Rooms",
    "nav.amenities": "Amenities",
    "nav.contact": "Contact",
    "nav.book": "Book Now",

    // Hero
    "hero.subtitle": "Hua Hin, Thailand",
    "hero.title": "Beachfront Living",
    "hero.titleHighlight": "Luxury",
    "hero.description": "Experience an unforgettable retreat with stunning sea views, premium service, and complete comfort.",
    "hero.explore": "Explore Rooms",
    "hero.price": "View Prices",

    // About
    "about.subtitle": "About Us",
    "about.title": "Beachfront Resort",
    "about.titleHighlight": "Hua Hin",
    "about.description": "Seaview Hua Hin is a premium beachfront resort that combines modern luxury with the charm of the peaceful Hua Hin beach. Every room is meticulously designed for you to experience beautiful sea views and a relaxing atmosphere.",
    "about.stat.rooms": "Rooms",
    "about.stat.experience": "Years Experience",
    "about.stat.rating": "Rating",
    "about.stat.guests": "Guests",

    // Rooms
    "rooms.subtitle": "Our Rooms",
    "rooms.title": "Choose",
    "rooms.titleHighlight": "Your Perfect Room",
    "rooms.perNight": "/ night",
    "rooms.details": "View Details",
    "rooms.bookThis": "Book This Room",
    "rooms.deluxe.name": "Deluxe Ocean View",
    "rooms.deluxe.description": "Spacious room with private sea view, perfect for couples.",
    "rooms.suite.name": "Premium Suite",
    "rooms.suite.description": "Luxurious suite with private balcony and jacuzzi.",
    "rooms.villa.name": "Beach Villa",
    "rooms.villa.description": "Beachfront villa with private pool and lush garden.",
    "rooms.bed": "Bed",
    "rooms.guests": "Guests",
    "rooms.size": "Size",
    "rooms.view": "Sea View",

    // Amenities
    "amenities.subtitle": "Amenities",
    "amenities.title": "Complete",
    "amenities.titleHighlight": "Services",
    "amenities.pool": "Swimming Pool",
    "amenities.pool.desc": "Infinity pool with sea view",
    "amenities.spa": "Spa & Massage",
    "amenities.spa.desc": "Relaxing spa and massage services",
    "amenities.restaurant": "Restaurant",
    "amenities.restaurant.desc": "Thai and international cuisine",
    "amenities.wifi": "Free WiFi",
    "amenities.wifi.desc": "High-speed internet throughout the resort",
    "amenities.fitness": "Fitness Center",
    "amenities.fitness.desc": "Modern gym equipment",
    "amenities.beach": "Private Beach",
    "amenities.beach.desc": "Clean beach for guests only",
    "amenities.parking": "Parking",
    "amenities.parking.desc": "Free parking for guests",
    "amenities.service": "24hr Service",
    "amenities.service.desc": "Staff available around the clock",

    // Gallery
    "gallery.subtitle": "Gallery",
    "gallery.title": "Resort",
    "gallery.titleHighlight": "Atmosphere",

    // Contact
    "contact.subtitle": "Contact Us",
    "contact.title": "Get In",
    "contact.titleHighlight": "Touch",
    "contact.address": "Address",
    "contact.addressValue": "123 Phetkasem Road, Hua Hin\nPrachuap Khiri Khan 77110",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.hours": "Hours",
    "contact.hoursValue": "Daily 08:00 - 22:00",
    "contact.form.firstName": "First Name",
    "contact.form.firstNamePlaceholder": "Your first name",
    "contact.form.lastName": "Last Name",
    "contact.form.lastNamePlaceholder": "Your last name",
    "contact.form.email": "Email",
    "contact.form.phone": "Phone",
    "contact.form.message": "Message",
    "contact.form.messagePlaceholder": "Ask questions or let us know your needs...",
    "contact.form.submit": "Send Message",
    "contact.form.submitting": "Sending...",
    "contact.form.success": "Message sent successfully. Thank you for contacting us!",
    "contact.form.error": "An error occurred. Please try again.",

    // Footer
    "footer.description": "Luxury beachfront resort in Hua Hin with premium service and stunning sea views.",
    "footer.quickLinks": "Quick Links",
    "footer.contact": "Contact",
    "footer.followUs": "Follow Us",
    "footer.rights": "All rights reserved",
  },
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("th")

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.th] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return context
}
