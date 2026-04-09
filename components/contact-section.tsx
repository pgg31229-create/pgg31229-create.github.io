"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { MapPin, Phone, Mail, Clock } from "lucide-react"
import { useLanguage } from "@/lib/language-context"

export function ContactSection() {
  const { t, language } = useLanguage()

  const contactInfo = [
    {
      icon: MapPin,
      title: language === "th" ? "ที่ตั้ง" : "Address",
      content: language === "th" ? "123 ถนนเพชรเกษม, หัวหิน, ประจวบคีรีขันธ์ 77110" : "123 Phetkasem Road, Hua Hin, Prachuap Khiri Khan 77110",
    },
    {
      icon: Phone,
      title: language === "th" ? "โทรศัพท์" : "Phone",
      content: "032-123-456",
    },
    {
      icon: Mail,
      title: language === "th" ? "อีเมล" : "Email",
      content: "contact@seaview-huahin.com",
    },
    {
      icon: Clock,
      title: language === "th" ? "เวลาทำการ" : "Hours",
      content: language === "th" ? "ทุกวัน 08:00 - 22:00 น." : "Daily 08:00 - 22:00",
    },
  ]
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus("idle")

    try {
      // Simulate form submission - replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000))
      
      console.log("Form data:", formData)
      setSubmitStatus("success")
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        message: "",
      })

      // Reset success message after 3 seconds
      setTimeout(() => setSubmitStatus("idle"), 3000)
    } catch (error) {
      console.error("Form submission error:", error)
      setSubmitStatus("error")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <p className="text-accent text-sm uppercase tracking-[0.2em] mb-4">
            {t("contact.subtitle")}
          </p>
          <h2 className="font-serif text-3xl md:text-5xl font-semibold text-foreground text-balance">
            {t("contact.title")} {t("contact.titleHighlight")}
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              {language === "th" ? "ข้อมูลติดต่อ" : "Contact Information"}
            </h3>
            <div className="space-y-6">
              {contactInfo.map((info) => (
                <div key={info.title} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                    <info.icon className="w-5 h-5 text-accent" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{info.title}</p>
                    <p className="text-muted-foreground">{info.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map */}
            <div className="mt-8 aspect-video rounded-lg overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8066356289486!2d99.95286432346892!3d12.555694371445454!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31071bd05e90e6d5%3A0x3c02f6f1e6c5f3c0!2sHua%20Hin!5e0!3m2!1sen!2sth!4v1704067200000"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-foreground mb-6">
              {language === "th" ? "ส่งข้อความถึงเรา" : "Send Us a Message"}
            </h3>
            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    {t("contact.form.firstName")}
                  </label>
                  <Input
                    name="firstName"
                    placeholder={t("contact.form.firstNamePlaceholder")}
                    value={formData.firstName || ""}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-foreground mb-2 block">
                    {t("contact.form.lastName")}
                  </label>
                  <Input
                    name="lastName"
                    placeholder={t("contact.form.lastNamePlaceholder")}
                    value={formData.lastName || ""}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  {t("contact.form.email")}
                </label>
                <Input
                  name="email"
                  type="email"
                  placeholder="email@example.com"
                  value={formData.email || ""}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  {t("contact.form.phone")}
                </label>
                <Input
                  name="phone"
                  type="tel"
                  placeholder="0xx-xxx-xxxx"
                  value={formData.phone || ""}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-2 block">
                  {t("contact.form.message")}
                </label>
                <Textarea
                  name="message"
                  placeholder={t("contact.form.messagePlaceholder")}
                  rows={4}
                  value={formData.message || ""}
                  onChange={handleInputChange}
                  required
                />
              </div>
              {submitStatus === "success" && (
                <p className="text-green-600 text-sm">{t("contact.form.success")}</p>
              )}
              {submitStatus === "error" && (
                <p className="text-red-600 text-sm">{t("contact.form.error")}</p>
              )}
              <Button
                type="submit"
                className="w-full sm:w-auto cursor-pointer"
                disabled={isSubmitting}
              >
                {isSubmitting ? t("contact.form.submitting") : t("contact.form.submit")}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
